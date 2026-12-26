from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.medicine_batch import MedicineBatch
from app.schemas.medicine_schema import MedicineBatchCreate
from app.schemas.medicine_schema import MedicineStatusUpdate
router = APIRouter(
    prefix="/api/medicines",
    tags=["Medicine Management"]
)


@router.post("/register")
def register_medicine(
    medicine: MedicineBatchCreate,
    db: Session = Depends(get_db)
):

    existing_batch = db.query(MedicineBatch).filter(
        MedicineBatch.batch_code == medicine.batch_code
    ).first()

    if existing_batch:
        raise HTTPException(
            status_code=400,
            detail="Batch code already exists"
        )

    new_batch = MedicineBatch(**medicine.model_dump())

    db.add(new_batch)
    db.commit()
    db.refresh(new_batch)

    return {
        "message": "Medicine batch registered successfully",
        "batch_id": new_batch.id,
        "batch_code": new_batch.batch_code
    }
@router.get("/")
def get_all_medicines(db: Session = Depends(get_db)):

    medicines = db.query(MedicineBatch).all()

    return {
        "total_batches": len(medicines),
        "medicines": medicines
    }
@router.get("/{batch_id}")
def get_medicine_by_id(
    batch_id: int,
    db: Session = Depends(get_db)
):

    medicine = db.query(MedicineBatch).filter(
        MedicineBatch.id == batch_id
    ).first()

    if not medicine:
        raise HTTPException(
            status_code=404,
            detail="Medicine batch not found"
        )

    return medicine
@router.patch("/{batch_id}/status")
def update_medicine_status(
    batch_id: int,
    status_data: MedicineStatusUpdate,
    db: Session = Depends(get_db)
):

    medicine = db.query(MedicineBatch).filter(
        MedicineBatch.id == batch_id
    ).first()

    if not medicine:
        raise HTTPException(
            status_code=404,
            detail="Medicine batch not found"
        )

    medicine.status = status_data.status

    db.commit()
    db.refresh(medicine)

    return {
        "message": "Medicine batch status updated successfully",
        "batch_id": medicine.id,
        "medicine_name": medicine.medicine_name,
        "new_status": medicine.status
    }