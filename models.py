# models.py
from datetime import datetime, timezone
from sqlalchemy import (
    Column, Integer, String, Numeric, DateTime, Boolean,
    ForeignKey, Text, Enum as SAEnum
)
from sqlalchemy.orm import relationship
import enum

from database import Base


def _now():
    return datetime.now(timezone.utc)


# ── Enums ─────────────────────────────────────────────────────────────────────

class UserRole(str, enum.Enum):
    admin = "admin"
    governor = "governor"
    observer = "observer"


class MetricDimension(str, enum.Enum):
    TVL = "TVL"
    Staking = "Staking"
    Liquidity = "Liquidity"
    ActiveUsers = "ActiveUsers"
    ProtocolHealth = "ProtocolHealth"
    SecurityScore = "SecurityScore"
    Compliance = "Compliance"
    Tokenomics = "Tokenomics"
    NetworkUsage = "NetworkUsage"
    EmissionRate = "EmissionRate"


class ConditionOperator(str, enum.Enum):
    gt = ">"
    lt = "<"
    gte = ">="
    lte = "<="
    eq = "=="
    neq = "!="


class VestingAction(str, enum.Enum):
    release = "release"
    lock = "lock"
    partially_release = "partially_release"


class ExecutionStatus(str, enum.Enum):
    pending = "pending"
    executed = "executed"
    failed = "failed"


class ProposalStatus(str, enum.Enum):
    open = "open"
    passed = "passed"
    rejected = "rejected"
    expired = "expired"


class VoteChoice(str, enum.Enum):
    for_ = "for"
    against = "against"
    abstain = "abstain"


# ── Models ────────────────────────────────────────────────────────────────────

class User(Base):
    __tablename__ = "user"
    id = Column(Integer, primary_key=True)
    username = Column(String(50), unique=True, nullable=False, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True)
    role = Column(SAEnum(UserRole), default=UserRole.observer, nullable=False)
    created_at = Column(DateTime(timezone=True), default=_now)

    proposals = relationship("Proposal", back_populates="proposer")
    votes = relationship("Vote", back_populates="voter")


class Constitution(Base):
    __tablename__ = "constitution"
    id = Column(Integer, primary_key=True)
    name = Column(String(100), index=True, nullable=False)
    rules = Column(Text)
    created_at = Column(DateTime(timezone=True), default=_now)

    ecosystems = relationship("EcosystemMetric", back_populates="constitution")
    proposals = relationship("Proposal", back_populates="constitution")


class NodeCategory(str, enum.Enum):
    governance    = "governance"
    identity      = "identity"
    audit         = "audit"
    finance       = "finance"
    esg           = "esg"
    energy        = "energy"
    ai_consensus  = "ai_consensus"
    supply_chain  = "supply_chain"
    data_oracle   = "data_oracle"


class NodeStatus(str, enum.Enum):
    online   = "online"
    offline  = "offline"
    degraded = "degraded"
    pending  = "pending"


class EcosystemNode(Base):
    """Registry of all satellite services connected to the DAO governance hub."""
    __tablename__ = "ecosystem_node"
    id            = Column(Integer, primary_key=True)
    name          = Column(String(100), nullable=False, index=True)
    project_id    = Column(String(50), nullable=True)          # e.g. opp_eb9c10fda1
    category      = Column(SAEnum(NodeCategory), nullable=False)
    status        = Column(SAEnum(NodeStatus), default=NodeStatus.pending)
    description   = Column(Text, nullable=True)
    endpoint_url  = Column(String(500), nullable=True)         # REST base URL
    health_path   = Column(String(200), default="/health")
    api_key_hint  = Column(String(100), nullable=True)         # last 4 chars only
    last_seen     = Column(DateTime(timezone=True), nullable=True)
    registered_at = Column(DateTime(timezone=True), default=_now)
    is_active     = Column(Boolean, default=True)

    metrics = relationship("EcosystemNodeMetric", back_populates="node",
                           cascade="all, delete-orphan")


class EcosystemNodeMetric(Base):
    """Time-series health / data snapshots pushed by satellite nodes."""
    __tablename__ = "ecosystem_node_metric"
    id        = Column(Integer, primary_key=True)
    node_id   = Column(Integer, ForeignKey("ecosystem_node.id"), nullable=False)
    key       = Column(String(100), nullable=False)   # e.g. "tvl", "risk_score"
    value     = Column(Numeric(precision=30, scale=8), nullable=False)
    unit      = Column(String(50), nullable=True)
    recorded_at = Column(DateTime(timezone=True), default=_now, index=True)

    node = relationship("EcosystemNode", back_populates="metrics")


class EcosystemMetric(Base):
    __tablename__ = "ecosystem_metric"
    id = Column(Integer, primary_key=True)
    constitution_id = Column(Integer, ForeignKey("constitution.id"), nullable=True)
    dimension = Column(SAEnum(MetricDimension), nullable=False)
    chain = Column(String(100), nullable=True)
    protocol = Column(String(100), nullable=True)
    value = Column(Numeric(precision=30, scale=8), nullable=False)
    timestamp = Column(DateTime(timezone=True), default=_now, index=True)
    is_active = Column(Boolean, default=True)

    constitution = relationship("Constitution", back_populates="ecosystems")


class Token(Base):
    __tablename__ = "token"
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    symbol = Column(String(20), unique=True, nullable=False)
    total_supply = Column(Numeric(precision=30, scale=8), nullable=False)
    holder_count = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), default=_now)

    vesting_conditions = relationship("VestingCondition", back_populates="token")
    vesting_executions = relationship("VestingExecution", back_populates="token")
    vesting_balances = relationship("TokenVestingBalance", back_populates="token")


class TokenVestingBalance(Base):
    __tablename__ = "token_vesting_balance"
    id = Column(Integer, primary_key=True)
    token_id = Column(Integer, ForeignKey("token.id"), nullable=False)
    holder_address = Column(String(255), nullable=False)
    balance = Column(Numeric(precision=30, scale=8), nullable=False, default=0)
    last_updated = Column(DateTime(timezone=True), default=_now, onupdate=_now)

    token = relationship("Token", back_populates="vesting_balances")


class VestingCondition(Base):
    __tablename__ = "vesting_condition"
    id = Column(Integer, primary_key=True)
    token_id = Column(Integer, ForeignKey("token.id"), nullable=False)
    condition_dim = Column(SAEnum(MetricDimension), nullable=False)
    condition_operator = Column(SAEnum(ConditionOperator), nullable=False)
    condition_value = Column(Numeric(precision=30, scale=8), nullable=False)
    action = Column(SAEnum(VestingAction), nullable=False)
    one_time_release = Column(Numeric(precision=30, scale=8), nullable=True)
    is_active = Column(Boolean, default=True)

    token = relationship("Token", back_populates="vesting_conditions")
    executions = relationship("VestingExecution", back_populates="condition")


class VestingExecution(Base):
    __tablename__ = "vesting_execution"
    id = Column(Integer, primary_key=True)
    token_id = Column(Integer, ForeignKey("token.id"), nullable=False)
    condition_id = Column(Integer, ForeignKey("vesting_condition.id"), nullable=False)
    executed_at = Column(DateTime(timezone=True), default=_now, index=True)
    amount = Column(Numeric(precision=30, scale=8), nullable=False)
    status = Column(SAEnum(ExecutionStatus), default=ExecutionStatus.pending, nullable=False)

    token = relationship("Token", back_populates="vesting_executions")
    condition = relationship("VestingCondition", back_populates="executions")


class Proposal(Base):
    __tablename__ = "proposal"
    id = Column(Integer, primary_key=True)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    constitution_id = Column(Integer, ForeignKey("constitution.id"), nullable=True)
    proposer_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    quorum_threshold = Column(Integer, default=3)   # minimum votes to be valid
    status = Column(SAEnum(ProposalStatus), default=ProposalStatus.open, nullable=False)
    voting_deadline = Column(DateTime(timezone=True), nullable=False)
    created_at = Column(DateTime(timezone=True), default=_now)

    constitution = relationship("Constitution", back_populates="proposals")
    proposer = relationship("User", back_populates="proposals")
    votes = relationship("Vote", back_populates="proposal")


class Vote(Base):
    __tablename__ = "vote"
    id = Column(Integer, primary_key=True)
    proposal_id = Column(Integer, ForeignKey("proposal.id"), nullable=False)
    voter_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    choice = Column(SAEnum(VoteChoice), nullable=False)
    cast_at = Column(DateTime(timezone=True), default=_now)

    proposal = relationship("Proposal", back_populates="votes")
    voter = relationship("User", back_populates="votes")


class GovernanceEvent(Base):
    """Immutable audit log — rows are never updated or deleted."""
    __tablename__ = "governance_event"
    id = Column(Integer, primary_key=True)
    entity_type = Column(String(100), nullable=False)   # e.g. "VestingExecution"
    entity_id = Column(Integer, nullable=True)
    action = Column(String(100), nullable=False)        # e.g. "vesting_triggered"
    actor_id = Column(Integer, ForeignKey("user.id"), nullable=True)
    payload = Column(Text, nullable=True)               # JSON-serialised details
    timestamp = Column(DateTime(timezone=True), default=_now, index=True)


class WebhookConfig(Base):
    __tablename__ = "webhook_config"
    id = Column(Integer, primary_key=True)
    url = Column(String(500), nullable=False)
    secret_hash = Column(String(255), nullable=False)   # bcrypt hash of shared secret
    events = Column(Text, nullable=False)               # JSON list of event names
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), default=_now)
