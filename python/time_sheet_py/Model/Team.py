from typing import List
from Model.TeamMember import TeamMember


class Team:
    name: str
    members: List[TeamMember]

    def to_dict(self):
        return {
            "name":self.name,
            "members":[ member.to_dict() for member in self.members ]
        }

    def __init__(self, name: str, members: List[TeamMember]) -> None:
        self.name = name
        self.members = members
