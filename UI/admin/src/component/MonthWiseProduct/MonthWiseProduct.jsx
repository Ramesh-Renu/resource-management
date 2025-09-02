import React, { useState, useEffect, Fragment } from "react";
import YearSelection from "../YearSelection";
import useToolList from "../../hooks/useToolList";
import { useGlobalContext } from "store/context/GlobalProvider";
import useToast from "hooks/useToast";
import { getIndividualGroupingAllData } from "services";

const MonthWiseProduct = () => {
  const [yearUpdate, setYearUpdate] = useState();
  const getLoader = useState([]);
  const { empHeadCountState, combinedDataState, dispatch } = useGlobalContext();
  const [toolList, getToolList] = useToolList();
  const [monthToolList, setMonthToolList] = useState([]);
  const [showMonth, setshowMonth] = useState(null);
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
    const monthOrder = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const monthwiseToolDataMap = {};

    toolwise_month_data.forEach((tool) => {
      tool.months.forEach((month) => {
        const { name, hours_spent } = month;
        const toolInfo = { name: tool.root_value, hours_spent: hours_spent };

        if (!monthwiseToolDataMap[name]) {
          monthwiseToolDataMap[name] = {
            root_value: name,
            tools: [],
            year: tool.year,
          };
        }

        monthwiseToolDataMap[name].tools.push(toolInfo);
      });
    });

    // Convert the dictionary into an array and sort it based on month order
    const monthwise_tool_data = Object.values(monthwiseToolDataMap);

    // Sort the array by month order
    return monthwise_tool_data.sort((a, b) => {
      return (
        monthOrder.indexOf(a.root_value) - monthOrder.indexOf(b.root_value)
      );
    });
  }

  useEffect(() => {
    if (toolList.datas) {
      const result = transformToolwiseMonthData(toolList?.datas);
      setMonthToolList(result);
    }
  }, [toolList]);
  const setGettingYear = (e) => {
    setYearUpdate(e);
  };

  const showMonthTool = (month) => {
    if (showMonth === month) {
      setshowMonth(null);
    } else {
      setshowMonth(month);
    }
  };

  function calculateTotalHoursSpent(tools) {
    if (!tools || !Array.isArray(tools)) return 0;
    return tools.reduce((total, tool) => total + tool.hours_spent, 0);
  }

  return (
    <div className="projectlist">
      <YearSelection
        title={"Product List/Timesheet"}
        getSelectedYear={setGettingYear}
      />
      {(combinedDataState?.datas !== null &&
        combinedDataState?.datas[0]?.months?.length > 0 &&
        yearUpdate != undefined &&
        !getLoader?.loading &&
        monthToolList?.length > 0 && (
          <ul className="list-of-tools">
            <li className="row-list-head">
              <div className="row-list-month">Months</div>{" "}
              <div className="row-list-hours">Hours Spent</div>
            </li>
            {monthToolList.map((list) => {
              const isExpanded = showMonth === list?.root_value;
              const totalHours = calculateTotalHoursSpent(list?.tools);

              return (
                <li
                  key={list?.root_value}
                  id={list?.root_value}
                  className="row-list"
                 
                >
                  <div className="row-list-monthname" onClick={() => showMonthTool(list?.root_value)}>
                    <div className="name">
                      <span
                        className={`${
                          isExpanded ? "icon-circle-down" : "icon-circle-right"
                        } `}
                      ></span>{" "}
                      {list?.root_value}
                    </div>
                    <div className="totla-hours-spent">{totalHours}</div>
                  </div>

                  {isExpanded && (
                    <div className="tools-details-container">
                      {list?.tools?.map((tool) => (
                        <div
                          className="tools-details"
                          key={tool.name}
                          onClick={(e) => {
                            e.stopPropagation(); // Ensure child click does not trigger parent
                            console.log(`Clicked on tool: ${tool.name}`);
                          }} // Child-specific click handler
                        >
                          <div className="tool-name">{tool.name}</div>{" "}
                          <div className="total-hours">{tool.hours_spent}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )) ||
        (combinedDataState?.datas !== null &&
          combinedDataState?.datas?.months?.length == 0 &&
          yearUpdate != undefined &&
          !getLoader?.loading && (
            <p className="chart-value-not-found">
              {"No Data found for this Year of " + yearUpdate[0]?.name}
            </p>
          ))}
      {getLoader?.loading && (
        <div className="loading-card">
          <div className="loading-card-skeleton"></div>
        </div>
      )}
    </div>
  );
};

export default MonthWiseProduct;
