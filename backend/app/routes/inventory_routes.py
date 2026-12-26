from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.medicine_batch import MedicineBatch
from app.models.batch_movement import BatchMovement

router = APIRouter(
    prefix="/api/inventory",
    tags=["Inventory Management"]
)


@router.get("/{batch_id}")
def get_location_inventory(
    batch_id: int,
    db: Session = Depends(get_db)
):

    # Find medicine batch
    medicine = (
        db.query(MedicineBatch)
        .filter(MedicineBatch.id == batch_id)
        .first()
    )

    if not medicine:
        raise HTTPException(
            status_code=404,
            detail="Medicine batch not found"
        )

    # Fetch movement history
    movements = (
        db.query(BatchMovement)
        .filter(BatchMovement.batch_id == batch_id)
        .order_by(
            BatchMovement.moved_at.asc(),
            BatchMovement.id.asc()
        )
        .all()
    )

    # Calculate stock at each location
    if movements:
        first_location = movements[0].from_location.strip().lower()
    else:
        first_location = "unassigned"

    stock = {first_location: medicine.quantity}

    for movement in movements:

        source = movement.from_location.strip().lower()
        destination = movement.to_location.strip().lower()

        stock.setdefault(source, 0)
        stock.setdefault(destination, 0)

        stock[source] -= movement.quantity
        stock[destination] += movement.quantity

    # Prepare response
    locations = []

    for location, quantity in stock.items():

        locations.append({
            "location": location,
            "available_quantity": quantity
        })

    return {
        "batch_id": medicine.id,
        "batch_code": medicine.batch_code,
        "medicine_name": medicine.medicine_name,
        "total_quantity": medicine.quantity,
        "locations": locations
    }