import { useGlobalContext } from "store/context/GlobalProvider";
import { getIndividualGroupingAllData } from "services";

/**
 *
 * @returns {[{
 *  datas: [],
 *  loading: boolean,
 *  error: object,
 * }, {
 *  getTeamMemberDatas: () => void
 * }]}
 */

const useTeamMemberData = () => {
  const { teamMemberCreateState, dispatch } = useGlobalContext();
  const getTeamMemberDatas = async (params) => {
    const getParams = {
      root_name: "tool",
      root_value: params.rootValue || "",
      grp_key: params.grpKey || "member",
      year: params.yearValue,
      parent: {
        root_name: "member",
        root_value: params.memberRootValue || "",
        parent: {
          root_name: "team",
          root_value: params.teamRootValue || "",
          parent: {
            root_name: "branch",
            root_value: params.branchRootValue || "",
          },
        },
      },
    };
    const data = await getIndividualGroupingAllData(getParams);
    dispatch({ type: "TEAM_MEMBER_CREATE_PENDING"});
    dispatch({ type: "TEAM_MEMBER_CREATE_SUCCESS", payload: data, team: params.teamRootValue, year: params.yearValue, branch: params.branchRootValue});
  };

  return [teamMemberCreateState, getTeamMemberDatas];
};

export default useTeamMemberData;
