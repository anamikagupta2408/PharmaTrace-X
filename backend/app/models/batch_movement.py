from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database.connection import Base


class BatchMovement(Base):

    __tablename__ = "batch_movements"

    id = Column(Integer, primary_key=True, index=True)

    batch_id = Column(
        Integer,
        ForeignKey("medicine_batches.id"),
        nullable=False,
        index=True
    )

    from_location = Column(String(200), nullable=False)

    to_location = Column(String(200), nullable=False)

    sender_organization = Column(String(150), nullable=False)

    receiver_organization = Column(String(150), nullable=False)

    quantity = Column(Integer, nullable=False)

    movement_status = Column(String(50), default="Completed")

    moved_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )