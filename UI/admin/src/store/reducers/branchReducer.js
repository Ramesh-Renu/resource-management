// reducers/branchReducer.js

export const initialBranchState = {
  loading: false,
  error: null,
  datas: [],
};

export const branchReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_BRANCH_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
      };
    case "FETCH_BRANCH_SUCCESS":      
      return {
        ...state,
        loading: false,
        datas: action.payload.data,
      };
    case "FETCH_BRANCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
