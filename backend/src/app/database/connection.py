# PostgreSQL engine/connection setup. We will write this together.


from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase

from src.app.config import settings


# Create the PostgreSQL database engine.
engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,
)


# Base class for all database models.
class Base(DeclarativeBase):
    pass


# Create all registered database tables.
def create_tables():
    # Import models here to register their table definitions.
    from src.app.models import Chat, Message

    Base.metadata.create_all(bind=engine)

