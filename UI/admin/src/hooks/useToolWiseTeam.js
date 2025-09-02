import { useGlobalContext } from "store/context/GlobalProvider";
import { getGroupingAllData } from "services";

const useToolWiseTeam = () => {
const { toolWiseTeamState, dispatch } = useGlobalContext();
   const getToolandTeam = async (params) => {
    const data = await getGroupingAllData(params);
    dispatch({ type: "TOOL_WISE_TEAM_SUCCESS", payload: data });
  };

  return [toolWiseTeamState, getToolandTeam];
};

export default useToolWiseTeam;
