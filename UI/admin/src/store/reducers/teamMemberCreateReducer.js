export const initialTeamMemberCreateState = {
  loading: false,
  year: null,
  error: null,
  allTeam: [],
  datas: [],
};

export const teamMemberCreateReducer = (
  state = initialTeamMemberCreateState,
  action
) => {
  switch (action.type) {
    case "TEAM_MEMBER_CREATE_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "TEAM_MEMBER_CREATE_SUCCESS":
      const nameList = action.payload.data;
      // console.log("nameList", action);

      const empNameList = nameList.map((element) => {
        let empName = element.root_value ? element.root_value : " ";
        if (empName.includes("@")) {
          const myArray = empName.split("@");
          empName = myArray[0].replaceAll(".", " ").replace(/\w\S*/g, (txt) => {
            return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
          });
        }
        return {
          ...element,
          empName,
        };
      });
      // Update existing team entry or add new one
      const updatedAllTeam = state.allTeam.some(
        (teamObj) => teamObj.team === action.team
      )
        ? state.allTeam.map((teamObj) =>
            teamObj.team === action.team
              ? { ...teamObj, members: empNameList }
              : teamObj
          )
        : [...state.allTeam, { team: action.team, members: empNameList }];
      return {
        ...state,
        loading: false,
        year: action.year,
        allTeam: updatedAllTeam,
        datas: empNameList,
      };

    case "TEAM_MEMBER_CREATE_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};
