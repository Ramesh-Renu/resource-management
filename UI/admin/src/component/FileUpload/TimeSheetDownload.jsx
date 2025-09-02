import React, { Fragment, useEffect, useState } from "react";
import dayjs from "dayjs";
const TimeSheetDownload = ({ fromDate, toDate, refreshDate }) => {
  const [fromDateData, setFromDateData] = useState();
  const [toDateData, setToDateData] = useState();

  const fromDatePicker = (e) => {
    // const data = dayjs(e.target.value).format("DD MMM YYYY");
    const data = e.target.value;
    setFromDateData(data);
    fromDate(data);
  };
  const toDatePicker = (e) => {
    const data = e.target.value;
    setToDateData(data);
    toDate(data);
  };
  useEffect(() => {
    setFromDateData("");
    setToDateData("");
  }, [refreshDate]);
  
  return (
    <Fragment>
      <div className="flex-box">
        <div className="flex-calendar">
          <input type="date" id="fromdate" value={fromDateData} onChange={fromDatePicker} />
        </div>
        <div className="flex-calendar">
          <input type="date" id="todate" value={toDateData} onChange={toDatePicker} />
        </div>
      </div>
    </Fragment>
  );
};
export default TimeSheetDownload;
