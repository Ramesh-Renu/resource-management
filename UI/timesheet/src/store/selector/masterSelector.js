import { createSelector } from "reselect";

/** ADD Tools */
export const toolsSelector = createSelector(
    [
      state => state.master.tools.data,
      state => state.master.tools.loading,
      state => state.master.tools.error
    ],
    (data, loading, error) => ({
      data,
      loading,
      error
    })
);

/** ADD PROJECTS */
export const projectsSelector = createSelector(
  [
    state => state.master.projects.data,
    state => state.master.projects.loading,
    state => state.master.projects.error
  ],
  (data, loading, error) => ({
    data,
    loading,
    error
  })
);
