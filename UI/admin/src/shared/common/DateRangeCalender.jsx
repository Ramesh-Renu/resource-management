import React, { useState, useEffect, useRef } from "react";
import { RangePickerDate } from "@euroland/react/dist/cjs";

const DateRangeCalendar = ({ initialDate, onApply, onCancel }) => {

  /** VARIABLE DECLARATION */
  const wrapperRef = useRef();
  const maxDate = new Date();
  const [range, setRange] = useState({
    startDate: initialDate?.startDate || new Date(),
    endDate: initialDate?.endDate || new Date(),
  });

  // Click outside to close
  useEffect(() => {
    if (onCancel) {
      const handleClickOutside = (e) => {
        if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
          onCancel();
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [onCancel]);

  return (
    <div className="range-date-picker" ref={wrapperRef}>
      <RangePickerDate    
        onChange={data => {
          const { from, to } = data;
          setRange({
            startDate: from,
            endDate: to,
          });
          onApply({
            startDate: from,
            endDate: to,
          });
        }}
        maxDateTo={maxDate}
        dateFormat="DD/MM/YYYY"
        cancelText="Cancel"
        applyText="Apply"
        toText="-"
        startDateLabel="Start"
        endDateLabel="End"
        value={{
          from: range.startDate,
          to: range.endDate,
        }}
      />
    </div>
  );
};

export default DateRangeCalendar;
