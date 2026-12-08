# Database session management. We will write this together.

from sqlalchemy.orm import sessionmaker

from src.app.database.connection import engine


# Create a database session factory.
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


# Provide a database session to API endpoints.
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()
