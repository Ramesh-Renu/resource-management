// import { PickerDate, RangePickerDate } from '@euroland/react';
import React, { useState, useEffect, useRef } from 'react';
import { DateRange } from 'react-date-range';
import { getCurrentWeek } from '../../../../utils/common';
import PopupModal from '../../../common/PopupModal';

const DateRangePicker = ({startDate, endDate, handleApplyFilter}) => {
   
  const [state, setState] = useState([
    {
      startDate: startDate,
      endDate: endDate,
      key: 'selection'
    }
  ]);
  const formatDateRange = (start, end) => {
    const options = { day: 'numeric' };
  
    const startWeek = start.toLocaleDateString(undefined, options);
    const endWeek = end.toLocaleDateString(undefined, options);
  
    const startMonth = start.toLocaleDateString(undefined, { month: 'short' });
    const endMonth = end.toLocaleDateString(undefined, { month: 'short' });
  
    return `${startWeek}-${startMonth}-${start.getFullYear()} to ${endWeek}-${endMonth}-${end.getFullYear()}`;
};
  const [calendarVisible, setCalendarVisible] = useState(false);
  const toggleCalendar = () => {
      setCalendarVisible(!calendarVisible);
  };
  

   /** HIDE POPUP */
   const closeModal = (close) => {
    setCalendarVisible(close);
  };

  /** HIDE POPUP */
  const handleClose = (close) => {
    setCalendarVisible(false);
  };

  const handleApply = () =>{
    handleApplyFilter(state);
    setCalendarVisible(false);
  }
  
  return (
    <div className="calendar-container">
      <p className="week-info" onClick={toggleCalendar} >{formatDateRange(startDate, endDate)} </p>
                    
      {calendarVisible && (
        <PopupModal closeModal={closeModal}
          headerText={''}
          children={
            <>
              <div>
                <DateRange
                  onChange={item => setState([item.selection])}
                  moveRangeOnFirstSelection={false}
                  ranges={state}
                  showSelectionPreview={false}
                />
              </div>
              <div className="action-btn">
                <button className="cancel" onClick={handleClose}>Cancel</button>
                <button className="apply" onClick={handleApply}>Apply</button>
              </div>
            </>
          }
          customClass={"calendar"}
          hiddenHeader={true}
        />
      )}      
    </div>
  );
};

export default DateRangePicker;
