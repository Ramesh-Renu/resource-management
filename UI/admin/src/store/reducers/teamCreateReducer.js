export const initialTeamCreateState = {
  branchClickTeam: {
    loading: false,
    error: null,
    datas: [],
  },
  toolClickBranch: {
    loading: false,
    error: null,
    datas: [],
    allBranch: [],
  },
};

export const teamCreateReducer = (state = initialTeamCreateState, action) => {
  switch (action.type) {
    // Team Create Actions
    case "TEAM_CREATE_PENDING":
      return {
        ...state,
        branchClickTeam: {
          ...state.branchClickTeam,
          loading: true,
          error: null,
        },
      };
    case "TEAM_CREATE_SUCCESS":
      return {
        ...state,
        branchClickTeam: {
          ...state.branchClickTeam,
          loading: false,
          datas: action.payload.data,
        },
      };
    case "TEAM_CREATE_ERROR":
      return {
        ...state,
        branchClickTeam: {
          ...state.branchClickTeam,
          loading: false,
          error: action.payload,
        },
      };

    // Branch Create Actions
    case "BRANCH_CREATE_PENDING":
      return {
        ...state,
        toolClickBranch: {
          ...state.toolClickBranch,
          loading: true,
          error: null,
        },
      };
    case "BRANCH_CREATE_SUCCESS": {
      const updatedAllBranch = state.toolClickBranch.allBranch.some(
        (teamObj) => teamObj.name === action.name
      )
        ? state.toolClickBranch.allBranch.map((teamObj) =>
            teamObj.name === action.name
              ? { ...teamObj, datas: action.payload.data }
              : teamObj
          )
        : [
            ...state.toolClickBranch.allBranch,
            { name: action.name, datas: action.payload.data },
          ];

      return {
        ...state,
        toolClickBranch: {
          ...state.toolClickBranch,
          allBranch: updatedAllBranch,
          loading: false,
          datas: action.payload.data,
        },
      };
    }

    case "BRANCH_CREATE_ERROR":
      return {
        ...state,
        toolClickBranch: {
          ...state.toolClickBranch,
          loading: false,
          error: action.payload,
        },
      };

    default:
      return state;
  }
};
