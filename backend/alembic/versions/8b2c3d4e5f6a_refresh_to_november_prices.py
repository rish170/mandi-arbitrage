"""refresh to november prices

Revision ID: 8b2c3d4e5f6a
Revises: 7a1b2c3d4e5f
Create Date: 2026-11-30 00:40:00.000000

"""
from typing import Sequence, Union
from datetime import date
from alembic import op
import sqlalchemy as sa

revision: str = '8b2c3d4e5f6a'
down_revision: Union[str, None] = '7a1b2c3d4e5f'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
    bind = op.get_bind()
    dialect = bind.dialect.name

    # Check max arrival date in prices table
    res = bind.execute(sa.text("SELECT MAX(arrival_date) FROM prices")).scalar()
    if res:
        if isinstance(res, str):
            max_d = date.fromisoformat(res)
        else:
            max_d = res

        target_date = date(2026, 11, 29)
        if max_d < target_date:
            diff_days = (target_date - max_d).days
            if dialect == 'postgresql':
                bind.execute(sa.text(f"UPDATE prices SET arrival_date = arrival_date + INTERVAL '{diff_days} days'"))
            elif dialect == 'sqlite':
                bind.execute(sa.text(f"UPDATE prices SET arrival_date = date(arrival_date, '+{diff_days} days')"))
            else:
                bind.execute(sa.text(f"UPDATE prices SET arrival_date = date(arrival_date, '+{diff_days} days')"))

def downgrade() -> None:
    pass
