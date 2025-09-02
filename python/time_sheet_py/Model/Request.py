from typing import Optional
from pydantic import BaseModel


class Root(BaseModel):
    root_name: str
    root_value: str
    grp_key: Optional['str']
    year: Optional['int']
    parent: Optional['Root']
    requested_key: Optional['str']
