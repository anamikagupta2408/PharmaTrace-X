from datetime import date
from typing import Literal

from pydantic import BaseModel, Field


class MedicineBatchCreate(BaseModel):

    batch_code: str = Field(..., min_length=3)
    medicine_name: str
    manufacturer: str
    manufacturing_date: date
    expiry_date: date
    quantity: int = Field(..., gt=0)
    status: Literal["Active", "Expired", "Recalled", "Quarantined"] = "Active"


class MedicineStatusUpdate(BaseModel):

    status: Literal["Active", "Expired", "Recalled", "Quarantined"]