
export const initialMemberTaskState = {
  loading: false,
  error: null,
  datas: [],
};

export const memberTaskReducer = (state = initialMemberTaskState, action) => {
  switch (action.type) {
    case "MEMBER_TASK_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "MEMBER_TASK_SUCCESS":
      const formattedData = [];
      (action.payload.data || []).forEach((mn) => {
        (mn.months || []).forEach((mon) => {
          formattedData.push({
            root_value: mn.root_value,
            month: mon.name,
            hours: mon.hours_spent,
          });
        });
      });

      return {
        ...state,
        loading: false,
        datas: formattedData,
      };

    case "MEMBER_TASK_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload || "Failed to fetch member task data",
      };

    default:
      return state;
  }
};


