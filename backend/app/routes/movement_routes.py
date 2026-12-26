from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.medicine_batch import MedicineBatch
from app.models.batch_movement import BatchMovement
from app.schemas.movement_schema import (
    BatchMovementCreate,
    BatchMovementResponse
)

router = APIRouter(
    prefix="/api/movements",
    tags=["Supply Chain Tracking"]
)


# API 1: Record a medicine movement
@router.post("/")
# API 1: Record a medicine movement
@router.post("/")
def record_movement(
    movement: BatchMovementCreate,
    db: Session = Depends(get_db)
):

    # Check whether the medicine batch exists
    medicine = db.query(MedicineBatch).filter(
        MedicineBatch.id == movement.batch_id
    ).first()

    if not medicine:
        raise HTTPException(
            status_code=404,
            detail="Medicine batch not found"
        )

    # Prevent movement of unsafe batches
    if medicine.status != "Active":
        raise HTTPException(
            status_code=400,
            detail=f"Cannot move a batch with status: {medicine.status}"
        )

    # Validate movement sequence
    last_movement = (
        db.query(BatchMovement)
        .filter(BatchMovement.batch_id == movement.batch_id)
        .order_by(
            BatchMovement.moved_at.desc(),
            BatchMovement.id.desc()
        )
        .first()
    )

    if last_movement:
        if last_movement.to_location.strip().lower() != movement.from_location.strip().lower():
            raise HTTPException(
                status_code=400,
                detail=f"Invalid movement. This batch is currently recorded at {last_movement.to_location}."
            )
        # Calculate available stock at each location
    movement_history = (
        db.query(BatchMovement)
        .filter(BatchMovement.batch_id == movement.batch_id)
        .order_by(
            BatchMovement.moved_at.asc(),
            BatchMovement.id.asc()
        )
        .all()
    )

    # Initially, the full batch quantity is at the first source location
    if movement_history:
        first_location = movement_history[0].from_location.strip().lower()
    else:
        first_location = movement.from_location.strip().lower()

    stock_by_location = {
        first_location: medicine.quantity
    }

    # Calculate stock changes from previous movements
    for record in movement_history:
        source = record.from_location.strip().lower()
        destination = record.to_location.strip().lower()

        stock_by_location.setdefault(source, 0)
        stock_by_location.setdefault(destination, 0)

        stock_by_location[source] -= record.quantity
        stock_by_location[destination] += record.quantity

    # Check available stock at the requested source location
    source_location = movement.from_location.strip().lower()

    available_stock = stock_by_location.get(source_location, 0)

    if movement.quantity > available_stock:
        raise HTTPException(
            status_code=400,
            detail=f"Insufficient stock. Available quantity at this location: {available_stock}"
        )
    # Create movement record
    new_movement = BatchMovement(**movement.model_dump())

    db.add(new_movement)
    db.commit()
    db.refresh(new_movement)

    return {
        "message": "Medicine movement recorded successfully",
        "movement_id": new_movement.id,
        "batch_id": new_movement.batch_id,
        "from_location": new_movement.from_location,
        "to_location": new_movement.to_location
    }


# API 2: Get complete movement history
@router.get(
    "/{batch_id}",
    response_model=list[BatchMovementResponse]
)
def get_movement_history(
    batch_id: int,
    db: Session = Depends(get_db)
):

    # Check whether the batch exists
    medicine = db.query(MedicineBatch).filter(
        MedicineBatch.id == batch_id
    ).first()

    if not medicine:
        raise HTTPException(
            status_code=404,
            detail="Medicine batch not found"
        )

    # Fetch movement history
    movements = db.query(BatchMovement).filter(
        BatchMovement.batch_id == batch_id
    ).order_by(
        BatchMovement.moved_at.asc()
    ).all()

    return movements