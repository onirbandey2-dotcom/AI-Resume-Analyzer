"""Alembic script template."""

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'initial'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    """Upgrade database."""
    pass


def downgrade() -> None:
    """Downgrade database."""
    pass
