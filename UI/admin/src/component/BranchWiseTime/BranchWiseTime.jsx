import React, { useEffect, useState } from "react";
import TableCreate from "../TableCreation/TableCreate";
import YearSelection from "../YearSelection";
import { combinedDataAction } from "actions/combinedDataAction";
import { useGlobalContext } from "store/context/GlobalProvider";
import useToast from "hooks/useToast";
import { getIndividualGroupingAllData } from "services";

const BranchWiseTime = () => {
  const [yearUpdate, setYearUpdate] = useState();
  const monthWiseData = useState([]);
  const getLoader = useState([]);
  const { showToast } = useToast();
  const { empHeadCountState, combinedDataState, dispatch } = useGlobalContext();

  const fetchToolTimeCountData = async (param) => {
    if (combinedDataState.loading) return; // Prevent multiple calls
    try {
      const response = getIndividualGroupingAllData(param);
      response.then((res) => {
        if (res?.status) {
          dispatch({ type: "COMBINED_DATA_FULFILLED", payload: res.data });
        }
      });
    } catch (error) {
      // Handle errors
      showToast({
        message: error,
        variant: "danger",
      });
    }
  };
  useEffect(() => {
    if (yearUpdate != undefined) {
      fetchToolTimeCountData({
        root_name: "tool",
        root_value: "",
        grp_key: "",
        year: yearUpdate[0]?.name,
        parent: {
          root_name: "member",
          root_value: "",
          parent: {
            root_name: "team",
            root_value: "",
            parent: {
              root_name: "branch",
              root_value: "",
            },
          },
        },
      });
    }
  }, [yearUpdate]);
  // console.log("combinedDataState", combinedDataState?.datas[0]?.year);
  // console.log("yearUpdate", yearUpdate[0]?.name);

  const setGettingYear = (e) => {
    setYearUpdate(e);
  };
  return (
    <div className="timesheet">
      <>
        <YearSelection
          title={"Monthly Timesheet "}
          getSelectedYear={setGettingYear}
        />
        {(combinedDataState?.datas !== null &&
          combinedDataState?.datas[0]?.months?.length > 0 &&
          yearUpdate != undefined &&
          !getLoader?.loading && (
            <TableCreate
              datas={combinedDataState?.datas[0]}
              setYear={yearUpdate[0]?.name}
              rootName={"all_team"}
            />
          )) ||
          (combinedDataState?.datas !== null &&
            combinedDataState?.datas[0]?.months?.length == 0 &&
            yearUpdate != undefined &&
            !getLoader?.loading && (
              <p className="not-found">
                {"No Data found for this Year of " + yearUpdate[0]?.name}
              </p>
            ))}
        {getLoader?.loading && (
          <div className="loading-card">
            <div className="loading-card-skeleton"></div>
          </div>
        )}
      </>
    </div>
  );
};

export default BranchWiseTime;
