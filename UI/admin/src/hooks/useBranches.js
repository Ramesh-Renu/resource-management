import { useGlobalContext } from "store/context/GlobalProvider";
import { getIndividualGroupingAllData  } from "services";
/**
 *
 * @returns {[{
 *  datas: [],
 *  loading: boolean,
 *  error: object,
 * }, {
 *  getBranchesData: () => void
 * }]}
 */

const useBranches = () => {
  const { branchesList, dispatch } = useGlobalContext();
  const getBranchesData = async (getParams) => {
    const params = {
      root_name: "tool",
      root_value: getParams.rootValue || "",
      year: getParams.yearValue,
      grp_key: getParams.grpKey || "branch",
      parent: {
        root_name: "member",
        root_value: getParams.memberRootValue || "",
        parent: {
          root_name: "team",
          root_value: getParams.teamRootValue || "",
          parent: {
            root_name: "branch",
            root_value: getParams.branchRootValue || "",
          },
        },
      },
    };
    const data = await getIndividualGroupingAllData(params);
    dispatch({ type: "FETCH_BRANCH_SUCCESS", payload: data });
  };

  return [branchesList, getBranchesData];
};

export default useBranches;
