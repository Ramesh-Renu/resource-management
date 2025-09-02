// services/branchService.js
import Environment from "../config";

export const fetchBranchData = async (paramValues) => {
  const response = await fetch(Environment.apiBaseUrl + "get-work-hours-by-key", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      root_name: "tool",
      root_value: paramValues.rootValue || "",
      year: paramValues.yearValue,
      grp_key: paramValues.grpKey || "branch",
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
    throw new Error("Failed to fetch branch data");
  }

  return await response.json();
};
