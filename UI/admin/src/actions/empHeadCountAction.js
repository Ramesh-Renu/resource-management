// services/employeeService.js
import Environment from "../config";

export const fetchEmpHeadCount = async (paramValues) => {
  const response = await fetch(Environment.apiBaseUrl + "get-work-hours-by-key", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      root_name: paramValues.rootName || "tool",
      root_value: "",
      grp_key: "member",
      year: paramValues.yearValue,
      parent: {
        root_name: "member",
        root_value: "",
        parent: {
          root_name: "team",
          root_value: "",
          parent: {
            root_name: "branch",
            root_value: "",
          },
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch employee head count data");
  }

  return response.json();
};
