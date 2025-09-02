from typing import Optional,Any
from pydantic import BaseModel


class TSModel(BaseModel):
    _id: Any
    branch: Any
    teams: Any
