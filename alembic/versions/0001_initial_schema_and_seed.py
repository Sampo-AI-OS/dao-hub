"""initial_schema_and_seed

Revision ID: 0001
Revises: 
Create Date: 2026-04-01
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = '0001'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Tables are created via Base.metadata.create_all() in main.py lifespan.
    # We only insert seed data here so the DB is immediately usable.
    user_table = sa.table(
        "user",
        sa.column("username", sa.String),
        sa.column("email", sa.String),
        sa.column("hashed_password", sa.String),
        sa.column("is_active", sa.Boolean),
        sa.column("role", sa.String),
    )
    constitution_table = sa.table(
        "constitution",
        sa.column("name", sa.String),
        sa.column("rules", sa.Text),
    )
    token_table = sa.table(
        "token",
        sa.column("name", sa.String),
        sa.column("symbol", sa.String),
        sa.column("total_supply", sa.Numeric),
        sa.column("holder_count", sa.Integer),
    )

    # Seed admin user (password: changeme — change before production!)
    # Hash generated with: passlib.context.CryptContext(['bcrypt']).hash('changeme')
    op.bulk_insert(user_table, [
        {
            "username": "admin",
            "email": "admin@dao.local",
            "hashed_password": "$2b$12$eImiTXuWVxfM37uY4JANjOe5XwMn0T4j6pFUiIx9b4a8OOhEIqpUi",
            "is_active": True,
            "role": "admin",
        }
    ])

    op.bulk_insert(constitution_table, [
        {
            "name": "DAO Constitution v1.0",
            "rules": '{"version": "1.0", "quorum": 3, "vote_duration_days": 7}',
        }
    ])

    op.bulk_insert(token_table, [
        {
            "name": "DAO Governance Token",
            "symbol": "DGT",
            "total_supply": "1000000000.00000000",
            "holder_count": 0,
        }
    ])


def downgrade() -> None:
    op.execute("DELETE FROM token WHERE symbol = 'DGT'")
    op.execute("DELETE FROM constitution WHERE name = 'DAO Constitution v1.0'")
    op.execute("DELETE FROM \"user\" WHERE username = 'admin'")
