
export const initialEmpHeadCountState = {
  loading: false,
  error: null,
  nameList: null,
  headCount: null,
};


export const empHeadCountReducer = (state = initialEmpHeadCountState, action) => {
  switch (action.type) {
    case "EMP_HEAD_COUNT_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "EMP_HEAD_COUNT_SUCCESS":
      const data = action.payload || [];

      const nameList = data.map((element) => {
        let empName = element.root_value ? element.root_value : " ";
        if (empName.includes("@")) {
          const myArray = empName.split("@");
          empName = myArray[0]
            .replaceAll(".", " ")
            .replace(/\w\S*/g, (txt) => {
              return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
            });
        }
        return empName;
      });

      return {
        ...state,
        loading: false,
        nameList,
        headCount: data.length,
      };

    case "EMP_HEAD_COUNT_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload || "Failed to fetch employee head count",
      };

    default:
      return state;
  }
};

