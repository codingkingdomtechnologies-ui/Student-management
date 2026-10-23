from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.location import City, Country, State
from app.schemas.auth import LocationOption

router = APIRouter()


@router.get("/countries", response_model=list[LocationOption])
def get_countries(db: Session = Depends(get_db)):
    return db.query(Country).order_by(Country.name).all()


@router.get("/states", response_model=list[LocationOption])
def get_states(country_id: int = Query(gt=0), db: Session = Depends(get_db)):
    if not db.get(Country, country_id):
        raise HTTPException(status_code=404, detail="Country not found.")
    return db.query(State).filter(State.country_id == country_id).order_by(State.name).all()


@router.get("/cities", response_model=list[LocationOption])
def get_cities(state_id: int = Query(gt=0), db: Session = Depends(get_db)):
    if not db.get(State, state_id):
        raise HTTPException(status_code=404, detail="State not found.")
    return db.query(City).filter(City.state_id == state_id).order_by(City.name).all()
