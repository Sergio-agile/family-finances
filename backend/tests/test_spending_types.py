from sqlalchemy import select

from app.models import SpendingType
from app.seed import SAVINGS_SPENDING_TYPE, seed


def test_lists_spending_types_in_creation_order(client, session):
    session.add_all([SpendingType(name="Lujos"), SpendingType(name="Gasto hormiga")])
    session.flush()

    response = client.get("/api/spending-types")

    assert response.status_code == 200
    assert [t["name"] for t in response.json()] == ["Lujos", "Gasto hormiga"]


def test_says_which_spending_type_is_savings(client, session):
    session.add_all([SpendingType(name="Lujos"), SpendingType(name="Ahorro", is_savings=True)])
    session.flush()

    response = client.get("/api/spending-types")

    assert [(t["name"], t["is_savings"]) for t in response.json()] == [
        ("Lujos", False),
        ("Ahorro", True),
    ]


def test_seed_marks_only_the_savings_type(session):
    seed(session)

    savings = session.scalars(select(SpendingType.name).where(SpendingType.is_savings)).all()
    assert savings == [SAVINGS_SPENDING_TYPE]
