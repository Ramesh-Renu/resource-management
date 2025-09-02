import React, { useState, useEffect } from "react";
import TableCreate from "../TableCreation/TableCreate";
import YearSelection from "../YearSelection";
import useToolList from "../../hooks/useToolList";
import { useGlobalContext } from "store/context/GlobalProvider";
import useToast from "hooks/useToast";
import { getIndividualGroupingAllData } from "services";

const Productwise = () => {
  const [yearUpdate, setYearUpdate] = useState();
  const getLoader = useState([]);
  const [toolList, getToolList] = useToolList();
  const { empHeadCountState, combinedDataState, dispatch } = useGlobalContext();
  const { showToast } = useToast();

  useEffect(() => {
    if (yearUpdate != undefined) {
      getToolList({ grpKey: "tool", yearValue: yearUpdate[0]?.name });
    }
  }, [yearUpdate]);

  const fetchToolTimeCountData = async (param) => {
    if (combinedDataState?.loading) return; // Prevent multiple calls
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

  function transformToolwiseMonthData(toolwise_month_data) {
    // Create a dictionary to group tools by month
    const monthwiseToolDataMap = {};

    toolwise_month_data.forEach((tool) => {
      tool.months.forEach((month) => {
        const { name, hours_spent } = month;
        const toolInfo = { name: tool.root_value, hours_spent: hours_spent };

        // If the month does not exist in the map, initialize it
        if (!monthwiseToolDataMap[name]) {
          monthwiseToolDataMap[name] = {
            root_value: name,
            tools: [],
            year: tool.year,
          };
        }

        // Add the tool to the respective month
        monthwiseToolDataMap[name].tools.push(toolInfo);
      });
    });

    // Convert the dictionary into an array
    const monthwise_tool_data = Object.values(monthwiseToolDataMap);

    return monthwise_tool_data;
  }
  useEffect(() => {
    if (toolList.datas) {
      const result = transformToolwiseMonthData(toolList?.datas);
    }
  }, [toolList]);

  const setGettingYear = (e) => {
    setYearUpdate(e);
  };
  return (
    <div className="projectlist">
      <>
        <YearSelection
          title={"Product List/Timesheet"}
          getSelectedYear={setGettingYear}
        />
        {(combinedDataState?.datas !== null &&
          combinedDataState?.datas[0]?.months?.length > 0 &&
          yearUpdate != undefined && (
            <TableCreate
              datas={combinedDataState?.datas[0]}
              setYear={yearUpdate[0]?.name}
              rootName={"all_tool"}
            />
          )) ||
          (combinedDataState?.datas?.months?.length == 0 &&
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

export default Productwise;
