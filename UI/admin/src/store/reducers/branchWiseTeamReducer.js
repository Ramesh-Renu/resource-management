// reducers/branchWiseTeamReducer.js

export const initialBranchWiseTeamState = {
  loading: false,
  error: null,
  branchCount: 0,
  branchWiseTeamDatas: [],
};

export const branchWiseTeamReducer = (state = initialBranchWiseTeamState, action) => {
  switch (action.type) {
    case "BRANCH_WISE_TEAM_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "BRANCH_WISE_TEAM_SUCCESS":
      return {
        ...state,
        loading: false,
        branchWiseTeamDatas: action.payload,
        branchCount: Array.isArray(action.payload) ? action.payload.length : 0,
        error: null,
      };

    case "BRANCH_WISE_TEAM_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload || "Something went wrong",
      };

    default:
      return state;
  }
};
