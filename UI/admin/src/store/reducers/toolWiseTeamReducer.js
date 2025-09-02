
export const initialToolWiseState = {
  loading: false,
  error: null,
  toolCount: [],
  toolWiseTeamDatas: [],
};

export const toolWiseTeamReducer = (state = initialToolWiseState, action) => {
  switch (action.type) {
    case "TOOL_WISE_TEAM_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "TOOL_WISE_TEAM_SUCCESS":
      return {
        ...state,
        loading: false,
        toolWiseTeamDatas: action.payload,
        toolCount: action.payload.length,
      };

    case "TOOL_WISE_TEAM_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

