import { useGlobalContext } from "store/context/GlobalProvider";
import { getGroupingAllData } from "services";
import { useEffect } from "react";
/**
 *
 * @returns {[{
 *  branchWiseTeamDatas: [],
 *  branchCount:[],
 *  loading: boolean,
 *  error: object,
 * }]}
 */

const useBranchWiseTeam = () => {
  const { branchesList, branchWiseTeamState, dispatch } = useGlobalContext();

  const getBranchesData = async (params) => {
    const data = await getGroupingAllData(params);
    dispatch({ type: "BRANCH_WISE_TEAM_SUCCESS", payload: data });
  };
  const yearValue = new Date().getFullYear() - 1;

  useEffect(() => {
    let listParam = [];
    if (branchesList?.datas?.length > 0) {
      const teamWiseChart = branchesList?.datas?.map((n) => n.root_value);
      teamWiseChart.forEach((tname) => {
        let teamParam = {
          requested_key: tname,
          root_name: "tool",
          root_value: "",
          grp_key: "team",
          year: yearValue,
          parent: {
            root_name: "member",
            root_value: "",
            parent: {
              root_name: "team",
              root_value: "",
              parent: {
                root_name: "branch",
                root_value: tname,
              },
            },
          },
        };
        listParam.push(teamParam);
      });
    }
    getBranchesData(listParam);
  }, [branchesList.datas]);
  return [branchWiseTeamState];
};

export default useBranchWiseTeam;
