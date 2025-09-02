import React, { Fragment, useEffect, useRef, useState } from "react";
import Select from "react-dropdown-select";
import checked from "assets/images/checked.png";
import unChecked from "assets/images/unchecked.png";
import radioChecked from "assets/images/radio-checked.svg";
import radioUnChecked from "assets/images/radio-uncheck.svg";
import tick from "assets/images/tick.svg";
import tickeCheck from "assets/images/ticke-check-green.svg";
import { Form } from "react-bootstrap";

const OverflowContent = ({ props, state }) => {
  const containerRef = useRef(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    if (containerRef.current) {
      const hasOverflow =
        containerRef.current.scrollWidth > containerRef.current.clientWidth;
      setIsOverflowing(hasOverflow);
    }
  }, [state.values]);

  if (!props.multi || state.values.length === 0) return props.placeholder;

  const selectedLabels = state.values.map((item) => item[props.labelField]);
  const displayText = selectedLabels.join(", ");

  return (
    <div className="custom-tooltip-wrapper">
      <div ref={containerRef} className="selected-values-text">
        {displayText}
      </div>

      {/* Tooltip only if overflowing */}
      {isOverflowing && (
        <div className="custom-tooltip-box">
          {displayText}
          <span className="css-arrow"></span>
        </div>
      )}
    </div>
  );
};

const SelectDropDown = ({ options, ...props }) => {
  const [showPopup, setshowPopup] = useState(true);

  const escapeRegExp = (string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // $& means the whole matched string
  };

  /** CUSTOMIZED SINGLE SELECT DROPDOWN */
  const singleSelectDropdown = ({ props, state, methods }) => {
    const regexp = new RegExp(escapeRegExp(state.search), "i");
    if (state.values.length === 0) {
      state.searchResults = props?.options?.filter(
        (item) =>
          regexp.test(item[props?.labelField]) ||
          regexp.test(item[props?.valueField])
      );
    }
    if (state.values.length === 1) {
      state.search = "";
    }
    return (
      <div className="dropdwonList-main" key={`dropdown-main-${props.title}`}>
        {props.title && <p className="dropdwonList-head">{props.title}</p>}
        <div
          className="dropdwonLists single"
          key={`dropdown-list-${props.title}-single`}
        >
          {props.options
            .filter((item) =>
              regexp.test(item[props.searchBy] || item[props.labelField])
            )
            .map((option, i) => (
              <Fragment key={i}>
                <p
                  className={
                    option.disabled
                      ? "dropdwonLists-label disabled"
                      : "dropdwonLists-label"
                  }
                  onClick={() => methods.addItem(option)}
                  disabled={option.disabled}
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
                  {props.optionType && props.optionType === "tick" && (
                    <img
                      onChange={() => methods.addItem(option)}
                      className="checkbox-img"
                      src={option.status === "close" ? tickeCheck : tick}
                      alt=""
                    />
                  )}
                  <label>{option[props.labelField]}</label>
                </p>
              </Fragment>
            ))}
          {state?.searchResults?.length === 0 && (
            <p className="error-show">No result found</p>
          )}
        </div>
      </div>
    );
  };

  const multiSelectDropdown = ({ props, state, methods }) => {
    const regexp = new RegExp(escapeRegExp(state.search), "i");
    state.searchResults = props?.options?.filter(
      (item) =>
        regexp.test(item[props?.labelField]) ||
        regexp.test(item[props?.valueField])
    );
    const setOptionValue = (option) => {
      methods.addItem(option);
    };

    return (
      <div className="dropdwonList-main" key={`dropdown-main-${props.title}`}>
        {props.title && <p className="dropdwonList-head">{props.title}</p>}
        <div
          className="dropdwonLists"
          key={`dropdown-list-${props.title}-multiple`}
        >
          {props.options
            .filter((item) =>
              regexp.test(item[props.searchBy] || item[props.labelField])
            )
            .map((option, i) => (
              <p
                className={
                  option.disabled
                    ? "dropdwonLists-label disabled"
                    : "dropdwonLists-label"
                }
                key={i}
                onClick={() => setOptionValue(option)}
                disabled={option.disabled}
              >
                {props.optionType && props.optionType == "checkbox" && (
                  <img
                    onChange={() => methods.addItem(option)}
                    className="checkbox-img"
                    src={
                      state.values.filter(
                        (o) => o[props.valueField] === option[props.valueField]
                      ).length > 0
                        ? checked
                        : unChecked
                    }
                    alt=""
                  />
                )}
                <label>{option[props.labelField]}</label>
              </p>
            ))}
          {state?.searchResults?.length === 0 && (
            <p className="error-show">No result found</p>
          )}
        </div>
      </div>
    );
  };

  /** CUSTOMIZED DROPDOWN RENDER - Lested List */
  const nestedListCustomDropdownRenderer = ({ props, state, methods }) => {
    return (
      <div className="dropdwonList-main" key={`dropdown-main-${props.title}`}>
        {props.title && <p className="dropdwonList-head">{props.title}</p>}
        <div
          className="dropdwonLists"
          key={`dropdown-list-${props.title}-custom`}
        >
          {props.options.map((option, i) => (
            <Fragment key={`dropdown-option-${i + "1"}`}>
              {option.countryList && (
                <p className="dropdwonList-subhead">{option.name}</p>
              )}
              {option.countryList &&
                option.countryList.map((opt, k) => {
                  return (
                    <Fragment key={`dropdown-option-${k + "2"}`}>
                      <p
                        className={
                          option.disabled
                            ? "dropdwonLists-label sub-list disabled"
                            : "dropdwonLists-label sub-list"
                        }
                        disabled={option.disabled}
                        key={opt.countryId}
                        onClick={() => methods.addItem(opt)}
                      >
                        <img
                          onChange={() => methods.addItem(opt)}
                          className="checkbox-img"
                          src={
                            state.values.find(
                              (o) => o.countryId === opt.countryId
                            )
                              ? checked
                              : unChecked
                          }
                          alt=""
                        />
                        <label>{opt.name + " (" + opt.code + ")"}</label>
                      </p>
                    </Fragment>
                  );
                })}
            </Fragment>
          ))}
        </div>
      </div>
    );
  };

  /** CUSTOMIZED DROPDOWN RENDER - Add Member */
  const addMembercustomDropdownRenderer = ({ props, state, methods }) => {
    const regexp = new RegExp(escapeRegExp(state.search), "i");
    setshowPopup(true);
    //INCLUDE MEMBERS TO SELECTED MEMBER BOX
    // console.log('methods',state);
    // const includeMemebers = () => {
    //   setAddMemberList(state?.values);
    //   setErrorRole(false);
    //   setshowPopup(false);
    // };
    state.searchResults = props?.options?.filter(
      (item) =>
        regexp.test(item[props?.labelField]) ||
        regexp.test(item[props?.valueField])
    );
    state.dropdown = showPopup;
    return (
      <div className="dropdwonList-main" key={`dropdown-main-addmember`}>
        <div className="dropdwonLists" key={`dropdown-list-addmember`}>
          {props?.options
            .filter(
              (item) =>
                regexp.test(item[props?.labelField]) ||
                regexp.test(item[props?.valueField])
            )
            .map((option, i) => (
              <Fragment key={`dropdown-option-${i + "1"}`}>
                <p
                  className={
                    option.disabled
                      ? "dropdwonLists-label disabled"
                      : "dropdwonLists-label"
                  }
                  disabled={option.disabled}
                  key={option?.regId}
                  onClick={() => methods?.addItem(option)}
                >
                  {props.optionType && props.optionType == "checkbox" && (
                    <img
                      onChange={() => methods?.addItem(option)}
                      className="checkbox-img"
                      src={
                        state.values.filter(
                          (o) =>
                            o[props?.valueField] === option[props?.valueField]
                        )?.length > 0
                          ? checked
                          : unChecked
                      }
                      alt=""
                    />
                  )}
                  {props.optionType && props.optionType == "radio" && (
                    <img
                      onChange={() => methods?.addItem(option)}
                      className="checkbox-img"
                      src={
                        state.values.filter(
                          (o) =>
                            o[props?.valueField] === option[props?.valueField]
                        )?.length > 0
                          ? radioChecked
                          : radioUnChecked
                      }
                      alt=""
                    />
                  )}
                  <span className="lable-field">
                    <label>{option[props?.labelField]}</label>
                    {option?.email && (
                      <label className="mail-field">{option?.email}</label>
                    )}
                  </span>
                </p>
              </Fragment>
            ))}
          {state?.searchResults?.length === 0 && (
            <p className="error-show">Not Found User/Member</p>
          )}
        </div>
        {/* {props?.title === "Add Member" && state?.searchResults?.length > 0 && (
            <div className="flex-btn">
              <button onClick={methods.clearAll} className="reset-btn">
                Reset
              </button>
              <button onClick={includeMemebers} className="includemember-btn">
                Add
              </button>
            </div>
          )} */}
      </div>
    );
  };

  return (
    <>
      <Select
        options={options}
        {...props}
        dropdownRenderer={
          props.nestedList && props.multi === true
            ? nestedListCustomDropdownRenderer
            : props.addMember === true
            ? addMembercustomDropdownRenderer
            : props.multi
            ? multiSelectDropdown
            : singleSelectDropdown
        }
        // contentRenderer={props.contentRenderer}
        contentRenderer={
          props.multi && !props.contentRenderer
            ? (renderProps) => <OverflowContent {...renderProps} />
            : props.contentRenderer && props.contentRenderer
        }
      ></Select>
      {props?.isInvalid && (
        <Form.Text className="text-danger">{props?.errorMsg}</Form.Text>
      )}
    </>
  );
};

export default SelectDropDown;
