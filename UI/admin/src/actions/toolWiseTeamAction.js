// services/toolWiseTeamService.js
import Environment from "../config";

export const fetchToolWiseTeam = async (paramValues) => {
  const response = await fetch(Environment.apiBaseUrl + "get-work-hours-by-all", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(paramValues),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch tool-wise team data");
  }

  return response.json();
};
