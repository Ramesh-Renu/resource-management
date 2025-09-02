import { createSlice } from "@reduxjs/toolkit";

import { projectsListAction, toolsListAction } from "../actions/masterAction";

const initialState = {
  tools: {
    data: [],
    loading: false,
    error: null,
  },
  projects: {
    data: [],
    loading: false,
    error: null,
  },
};

const masterSlice = createSlice({
  name: "master",
  initialState,
  reducers: {},
  extraReducers: (builder) => {

    /** GET TASK LIST */
    builder.addCase(toolsListAction.pending, (state, action) => {
      state.tools.loading = true;
    });
    builder.addCase(toolsListAction.fulfilled, (state, action) => {
        const data = action.payload;
        state.tools.data = data;
        state.tools.loading = false;
    });
    builder.addCase(toolsListAction.rejected, (state, action) => {
      state.fetchError = action.error;
      state.tools.loading = false;
    });

    /** GET PROJECTS LIST */
    builder.addCase(projectsListAction.pending, (state, action) => {
      state.projects.loading = true;
    });
    builder.addCase(projectsListAction.fulfilled, (state, action) => {
        const data = action.payload;
        state.projects.data = data;
        state.projects.loading = false;
    });
    builder.addCase(projectsListAction.rejected, (state, action) => {
      state.fetchError = action.error;
      state.projects.loading = false;
    });


  },
});

export default masterSlice;
