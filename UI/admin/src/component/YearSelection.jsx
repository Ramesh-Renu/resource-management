import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";

const YearSelection = ({ title, getSelectedYear}) => {
  const [listOfYears, setListOfYears] = useState([
    { name: "2023", id: "2023" },
  ]);
  
  const [selectedYear, setSelectedYear] = useState([]);

  useEffect(() => {
    const updateListOfYears = () => {
      const currentYear = new Date().getFullYear();
      const newListOfYears = [];
      // Add current year and previous years
      for (let i = currentYear; i >= currentYear - 5; i--) {
        newListOfYears.push({ name: i.toString(), id: i.toString() });
      }
      // Update state with the new list of years
      setListOfYears(newListOfYears);
      setSelectedYear([{ name: currentYear, id: currentYear }]);
      getSelectedYear([{name: currentYear, id: currentYear}]);
    };
    // Call the function to update the list of years
    updateListOfYears();
  }, []);

  const yearSelected = (e) => {
    setSelectedYear(e);
    getSelectedYear(e);
  };
  // console.log("page", page);

  return (
    <>
      {selectedYear.length > 0 && (
        <h1 className="projectlist__heading">
          {title} ({selectedYear[0].name ? selectedYear[0].name : ""})
          <div className="year-selection">
            <span className="">Select in Your Year: </span>
            <Select
              labelField="name"
              valueField="id"
              values={selectedYear}
              options={listOfYears}
              onChange={yearSelected}
              placeholder="Select Year"
            />
          </div>
        </h1>
      )}
    </>
  );
};

export default YearSelection;
