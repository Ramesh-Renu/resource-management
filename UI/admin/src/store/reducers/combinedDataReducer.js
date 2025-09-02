// reducers/combinedDataReducer.js

export const initialCombinedDataState = {
  loading: false,
  error: null,
  datas: null,
  totalHours: null,
};

export const combinedDataReducer = (state = initialCombinedDataState, action) => {
  switch (action.type) {
    case "COMBINED_DATA_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "COMBINED_DATA_FULFILLED":
      const data = action.payload;     
      let totalhours = null;

      if (Array.isArray(data) && data.length > 0) {
        const setHours = data[0].months || [];
        const thours = setHours.map(h => h.hours_spent || 0);

        if (thours.length > 0) {
          totalhours = thours.reduce((t, num) => t + num, 0);
        }
      }

      return {
        ...state,
        loading: false,
        datas: data,
        totalHours: totalhours,
        error: null,
      };

    case "COMBINED_DATA_REJECTED":
      return {
        ...state,
        loading: false,
        error: action.payload || "Something went wrong",
      };

    default:
      return state;
  }
};
