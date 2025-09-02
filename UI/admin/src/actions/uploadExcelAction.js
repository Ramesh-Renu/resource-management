// services/uploadExcelService.js
import Environment from "../config";

export const uploadExcelFile = async (formData) => {
  const response = await fetch(Environment.apiUploadUrl, {
    method: "POST",
    body: formData, // no need to set content-type for FormData
  });

  if (!response.ok) {
    throw new Error("Failed to upload Excel file");
  }

  return response.json();
};
