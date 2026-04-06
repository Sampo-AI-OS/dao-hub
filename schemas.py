# schemas.py
from __future__ import annotations
from datetime import datetime
from decimal import Decimal
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, EmailStr

from models import (
    ConditionOperator, ExecutionStatus, MetricDimension, ProposalStatus,
    UserRole, VestingAction, VoteChoice,
)


# ── Shared base ───────────────────────────────────────────────────────────────
class _OrmBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)


# ── Auth ──────────────────────────────────────────────────────────────────────
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    role: UserRole = UserRole.observer


class UserOut(_OrmBase):
    id: int
    username: str
    email: str
    role: UserRole
    is_active: bool
    created_at: datetime


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


# ── Constitution ──────────────────────────────────────────────────────────────
class ConstitutionCreate(BaseModel):
    name: str
    rules: Optional[str] = None


class ConstitutionOut(_OrmBase):
    id: int
    name: str
    created_at: datetime


# ── Ecosystem metrics ─────────────────────────────────────────────────────────
class EcosystemMetricCreate(BaseModel):
    dimension: MetricDimension
    value: Decimal
    chain: Optional[str] = None
    protocol: Optional[str] = None
    constitution_id: Optional[int] = None


class EcosystemMetricOut(_OrmBase):
    id: int
    dimension: MetricDimension
    value: Decimal
    chain: Optional[str]
    protocol: Optional[str]
    timestamp: datetime
    constitution_id: Optional[int]


# ── Token ─────────────────────────────────────────────────────────────────────
class TokenCreate(BaseModel):
    name: str
    symbol: str
    total_supply: Decimal
    holder_count: int = 0


class TokenOut(_OrmBase):
    id: int
    name: str
    symbol: str
    total_supply: Decimal
    holder_count: int
    created_at: datetime


class TokenVestingBalanceOut(_OrmBase):
    id: int
    token_id: int
    holder_address: str
    balance: Decimal
    last_updated: datetime


# ── Vesting ───────────────────────────────────────────────────────────────────
class VestingConditionCreate(BaseModel):
    token_id: int
    condition_dim: MetricDimension
    condition_operator: ConditionOperator
    condition_value: Decimal
    action: VestingAction
    one_time_release: Optional[Decimal] = None


class VestingConditionOut(_OrmBase):
    id: int
    token_id: int
    condition_dim: MetricDimension
    condition_operator: ConditionOperator
    condition_value: Decimal
    action: VestingAction
    one_time_release: Optional[Decimal]
    is_active: bool


class VestingExecutionOut(_OrmBase):
    id: int
    token_id: int
    condition_id: int
    amount: Decimal
    executed_at: datetime
    status: ExecutionStatus


# ── Proposals ─────────────────────────────────────────────────────────────────
class ProposalCreate(BaseModel):
    title: str
    description: Optional[str] = None
    constitution_id: Optional[int] = None
    quorum_threshold: int = 3
    voting_deadline: datetime


class ProposalOut(_OrmBase):
    id: int
    title: str
    description: Optional[str]
    constitution_id: Optional[int]
    proposer_id: int
    quorum_threshold: int
    status: ProposalStatus
    voting_deadline: datetime
    created_at: datetime
    votes_for: int = 0
    votes_against: int = 0
    votes_abstain: int = 0


class VoteCreate(BaseModel):
    choice: VoteChoice


class VoteOut(_OrmBase):
    id: int
    proposal_id: int
    voter_id: int
    choice: VoteChoice
    cast_at: datetime


# ── Audit log ─────────────────────────────────────────────────────────────────
class GovernanceEventOut(_OrmBase):
    id: int
    entity_type: str
    entity_id: Optional[int]
    action: str
    actor_id: Optional[int]
    payload: Optional[str]
    timestamp: datetime


# ── Webhooks ──────────────────────────────────────────────────────────────────
class WebhookConfigCreate(BaseModel):
    url: str
    secret: str          # plain secret provided once; stored hashed
    events: List[str]


class WebhookConfigOut(_OrmBase):
    id: int
    url: str
    events: str          # stored as JSON string
    is_active: bool
    created_at: datetime
