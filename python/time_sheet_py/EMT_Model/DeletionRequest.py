from datetime import datetime

from pydantic import BaseModel


class DeletionRequest(BaseModel):
    work_id: str
    date: str
