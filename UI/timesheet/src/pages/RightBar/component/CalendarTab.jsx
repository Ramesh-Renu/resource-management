import { classNames } from "@euroland/libs";
import React, { Fragment, useEffect } from "react";
import { useState } from "react";

const CalendarTab = ({ date, onClickDate }) => {
  const getDay = (date) => {
    return Array.from(Array(7).keys()).map((idx) => {
      const d = new Date(date);
      d.setDate(d.getDate() - d.getDay() + idx);
      return d;
    });
  };
  const [days, setDay] = useState(getDay(date));
  const [selectedDate, setSelectedDate] = useState(date);
  const [changingDate, setChangingDate] = useState(date);
  const weekday = ["S", "M", "T", "W", "T", "F", "S"];
  const move = (changeDays) => {
    setDay(
      getDay(
        new Date(changingDate.setDate(changingDate.getDate() + changeDays))
      )
    );
  };
  const checkActive = (dates) => {
    return (
      dates.getDate() === selectedDate.getDate() &&
      dates.getMonth() === selectedDate.getMonth() &&
      dates.getFullYear() === selectedDate.getFullYear()
    );
  };
  useEffect(() => {
    onClickDate(selectedDate);
  }, [selectedDate]);
  return (
    <Fragment>
      <div className="calendar-tab">
        <div className="left-arrow" onClick={() => move(-7)}>
          <span className="icon-left-arrow"></span>
        </div>
        {days.map((day, i) => {
          return (
            <div
              className={classNames("date__container", {
                active: checkActive(day),
              })}
              key={i}
              onClick={() => {
                setSelectedDate(new Date(day));
                setChangingDate(new Date(day));
              }}
            >
              <div className="date__container__day">
                {weekday[day.getDay()]}
              </div>
              <div className="date__container__date">{day.getDate()}</div>
            </div>
          );
        })}
        <div className="right-arrow" onClick={() => move(7)}>
          <span className="icon-right-arrow"></span>
        </div>
      </div>
    </Fragment>
  );
};
export default CalendarTab;
