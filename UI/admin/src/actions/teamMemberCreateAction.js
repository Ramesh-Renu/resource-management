// services/teamMemberService.js
import Environment from "../config";

export const fetchTeamMemberData = async (paramValues) => {
  const response = await fetch(Environment.apiBaseUrl + "get-work-hours-by-key", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      root_name: "tool",
      root_value: paramValues.rootValue || "",
      grp_key: paramValues.grpKey || "member",
      year: paramValues.yearValue,
      parent: {
        root_name: "member",
        root_value: paramValues.memberRootValue || "",
        parent: {
          root_name: "team",
          root_value: paramValues.teamRootValue || "",
          parent: {
            root_name: "branch",
            root_value: paramValues.branchRootValue || "",
          },
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch team member data");
  }

  return response.json();
};
