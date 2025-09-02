
export const initialToolListState = {
  loading: false,
  error: null,
  datas: null,
  toolCount: null,
};

export const toolListReducer = (state = initialToolListState, action) => {
  switch (action.type) {
    case "TOOL_LIST_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "TOOL_LIST_SUCCESS":
      return {
        ...state,
        loading: false,
        datas: action?.payload?.data || [],
        toolCount: action?.payload?.data.length,
      };

    case "TOOL_LIST_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

