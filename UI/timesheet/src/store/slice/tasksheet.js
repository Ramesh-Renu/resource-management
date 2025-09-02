import { createSlice } from "@reduxjs/toolkit";

import { getTaskListAction, saveTaskAction, deleteTaskAction, getTaskListByDateAction } from "../actions/timesheetAction";

const initialState = {
  task: {
    data: [],
    weekData: [],
    loading: false,
    error: null,
    message: "",
    status: null,
    addTask: {
      data: [],
      loading: false,
      error: null,
    }
  },
};

const timesheetSlice = createSlice({
  name: "timesheet",
  initialState,
  reducers: {},
  extraReducers: (builder) => {

    /** GET TASK LIST */
    builder.addCase(getTaskListAction.pending, (state, action) => {
      state.task.loading = true;
    });
    builder.addCase(getTaskListAction.fulfilled, (state, action) => {
        const data = action.payload;
        state.task.weekData = data;
        state.task.loading = false;
    });
    builder.addCase(getTaskListAction.rejected, (state, action) => {
      state.fetchError = action.error;
      state.task.loading = false;
    });

    /** SAVE TASK **/
    builder.addCase(saveTaskAction.pending, (state, action) => {
      state.task.addTask.loading = true;
    });
    builder.addCase(saveTaskAction.fulfilled, (state, action) => {
      state.task.addTask.data = action.payload;
      state.task.addTask.loading = false;
    });
    builder.addCase(saveTaskAction.rejected, (state, action) => {
      state.fetchError = action.error;
      state.task.addTask.loading = false;
    });

    /** DELETE TASK */
    builder.addCase(deleteTaskAction.pending, (state, action) => {
      state.task.loading = true;
    });
    builder.addCase(deleteTaskAction.fulfilled, (state, action) => {

      if (action.payload.status === 200) {
        // const index = state.task.data.findIndex(
        //   (item) => item.work_id === action.meta.arg.work_id
        // );

        // // Remove the board from the state based on its index
        // if (index !== -1) {
        //   state.task.data.splice(index, 1);
        // }
      }
      state.task.loading = false;
      state.task.message = "";
    });
    builder.addCase(deleteTaskAction.rejected, (state, action) => {
      state.fetchError = action.error;
      state.task.error = action.error;
      state.task.loading = false;
    });

    /** GET TASK LIST BY DATE */
    builder.addCase(getTaskListByDateAction.pending, (state, action) => {
      state.task.loading = true;
    });
    builder.addCase(getTaskListByDateAction.fulfilled, (state, action) => {
      const data = action.payload;
      state.task.data = data;
      state.task.loading = false;
    });
    builder.addCase(getTaskListByDateAction.rejected, (state, action) => {
      state.fetchError = action.error;
      state.task.error = action.error;
      state.task.loading = false;
    });

  },
});

export default timesheetSlice;
