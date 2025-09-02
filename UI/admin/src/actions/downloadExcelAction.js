// services/downloadService.js
import Environment from "../config";

export const downloadExcelFile = async (paramData) => {
  const url = `${Environment.apiDownloadUrl}${paramData.team}&start_date=${paramData.start_date}&end_date=${paramData.end_date}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to download Excel file");
  }

  return response.blob(); // Excel file typically comes as a binary blob
};
