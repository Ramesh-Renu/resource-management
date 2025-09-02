// services/branchService.js
import Environment from "../config";

export const fetchBranchWiseTeamData = async (paramValues) => {
  const response = await fetch(Environment.apiBaseUrl + "get-work-hours-by-all", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(paramValues),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch branch-wise team data");
  }

  return response.json();
};
