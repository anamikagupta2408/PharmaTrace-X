from sqlalchemy import Column, Integer, String, Date, DateTime
from sqlalchemy.sql import func

from app.database.connection import Base


class MedicineBatch(Base):

    __tablename__ = "medicine_batches"

    id = Column(Integer, primary_key=True, index=True)

    batch_code = Column(String(100), unique=True, nullable=False, index=True)

    medicine_name = Column(String(150), nullable=False)

    manufacturer = Column(String(150), nullable=False)

    manufacturing_date = Column(Date, nullable=False)

    expiry_date = Column(Date, nullable=False)

    quantity = Column(Integer, nullable=False)

    status = Column(String(50), default="Active")

    created_at = Column(DateTime(timezone=True), server_default=func.now())