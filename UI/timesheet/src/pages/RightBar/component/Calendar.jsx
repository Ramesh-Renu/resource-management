import React, { Fragment } from "react";
import CalendarTab from "./CalendarTab";

const Calendar = ({ date }) => {
  const dateSelect = (date) => {
    console.log("dateSelect", date);
  };
  return (
    <Fragment>
      <div className="calendar-header">
        <span className="icon-timesheet">
          <span className="path1"></span>
          <span className="path2"></span>
          <span className="path3"></span>
          <span className="path4"></span>
        </span>
        <span className="title"> Timesheet </span>
      </div>
      <CalendarTab date={date} onClickDate={(e) => dateSelect(e)} />
    </Fragment>
  );
};

export default Calendar;
