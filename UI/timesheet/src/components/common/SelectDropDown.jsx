import React, { Fragment, useState } from "react";
import Select from "react-dropdown-select";
import checked from "../../assets/images/checked.png";
import unChecked from "../../assets/images/unchecked.png";
import radioChecked from "../../assets/images/radio-checked.svg";
import radioUnChecked from "../../assets/images/radio-uncheck.svg";

const SelectDropDown = ({ options, ...props }) => {
  const [showPopup, setshowPopup] = useState(true);
  /** CUSTOMIZED SINGLE SELECT DROPDOWN */
  const singleSelectDropdown = ({ props, state, methods }) => {
    const regexp = new RegExp(state.search, "i");
    return (
      <div className="dropdwonList-main">
        {props.title && <p className="dropdwonList-head">{props.title}</p>}
        <div className="dropdwonLists single">
          {props.options
            .filter((item) =>
              regexp.test(item[props.searchBy] || item[props.labelField])
            )
            .map((option) => (
              <>
                <p
                  className="dropdwonLists-label"
                  key={option[props.valueField]}
                  onClick={() => methods.addItem(option)}
                >
                  {props.optionType && props.optionType == "radio" && (
                    <img
                      onChange={() => methods.addItem(option)}
                      className="checkbox-img"
                      src={
                        state.values.filter(
                          (o) =>
                            o[props.valueField] === option[props.valueField]
                        ).length > 0
                          ? radioChecked
                          : radioUnChecked
                      }
                      alt=""
                    />
                  )}
                  <label>{option[props.labelField]}</label>
                </p>
              </>
            ))}
        </div>
      </div>
    );
  };

  const multiSelectDropdown = ({ props, state, methods }) => {
    const regexp = new RegExp(state.search, "i");
    return (
      <div className="dropdwonList-main">
        {props.title && <p className="dropdwonList-head">{props.title}</p>}
        <div className="dropdwonLists">
          {props.options
            .filter((item) =>
              regexp.test(item[props.searchBy] || item[props.labelField])
            )
            .map((option) => (
              <>
                <p
                  className="dropdwonLists-label"
                  key={option[props.valueField]}
                  onClick={() => methods.addItem(option)}
                >
                  {props.optionType && props.optionType == "checkbox" && (
                    <img
                      onChange={() => methods.addItem(option)}
                      className="checkbox-img"
                      src={
                        state.values.filter(
                          (o) =>
                            o[props.valueField] === option[props.valueField]
                        ).length > 0
                          ? checked
                          : unChecked
                      }
                      alt=""
                    />
                  )}
                  <label>{option[props.labelField]}</label>
                </p>
              </>
            ))}
        </div>
      </div>
    );
  };

  return (
    <Select
      options={options}
      {...props}
      dropdownRenderer={
        props.multi === true ? multiSelectDropdown : singleSelectDropdown
      }
    ></Select>
  );
};

export default SelectDropDown;
