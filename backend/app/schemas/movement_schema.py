from datetime import datetime
from pydantic import BaseModel, Field


class BatchMovementCreate(BaseModel):

    batch_id: int = Field(..., gt=0)

    from_location: str = Field(..., min_length=2)

    to_location: str = Field(..., min_length=2)

    sender_organization: str = Field(..., min_length=2)

    receiver_organization: str = Field(..., min_length=2)

    quantity: int = Field(..., gt=0)


class BatchMovementResponse(BaseModel):

    id: int

    batch_id: int

    from_location: str

    to_location: str

    sender_organization: str

    receiver_organization: str

    quantity: int

    movement_status: str

    moved_at: datetime

    class Config:
        from_attributes = True