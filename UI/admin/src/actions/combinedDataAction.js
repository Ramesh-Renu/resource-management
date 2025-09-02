// services/combinedService.js
import Environment from "../config";

export const fetchCombinedData = async (paramValue) => {
  const response = await fetch(Environment.apiBaseUrl + "get-work-hours-by-key", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      root_name: paramValue.rootName || "tool",
      root_value: "",
      grp_key: "",
      year: paramValue.yearValue,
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
    throw new Error("Failed to fetch combined data");
  }

  return response.json();
};
