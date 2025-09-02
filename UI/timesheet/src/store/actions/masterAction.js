import { createAsyncThunk } from "@reduxjs/toolkit";
import { toolsList, projectsList } from "../../services";

/** USED TO GET TOOLS LIST */
export const toolsListAction = createAsyncThunk("toolsList", async params => {
  const response = await toolsList(params);
  return response.data;
});

/** USED TO GET PROJECTS LIST */
export const projectsListAction = createAsyncThunk("projectsList", async params => {
  const response = await projectsList(params);
  return response.data;
});