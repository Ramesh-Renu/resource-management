import React from "react";
import searchIcon from "assets/images/search-icon.svg";
import { Form } from "react-bootstrap";

const SearchableInput = ({
  id,
  placeholder,
  value,
  onChange,
  clearCompanyName,
  isLoading,
  suggestions,
  onSelectSuggestion,
  isDropdownVisible,
  labelName = "",
  errorMsg,
  ...props
}) => {
  return (
    <div className="dynamic-input-wrapper">
      {labelName && (
        <Form.Label className="fs-14" htmlFor={labelName}>
          {labelName} {props.isMandatory && <sup>*</sup>}
        </Form.Label>
      )}
      <div className="search-input-container">
        {/* <input
                    id={id}
                    className="input-type"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                /> */}
        <Form.Control
          aria-label={placeholder}
          aria-describedby={placeholder}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          {...props}
        ></Form.Control>
        {isLoading ? (
          <span className="search-loading"></span>
        ) : (
          <div>
            {(value || value?.length > 0) && clearCompanyName ? (
              <div
                className="icon-close-icon close_icon btn btn-0 border-0 m-0 p-0"
                onClick={() => clearCompanyName()}
              ></div>
            ) : (
              ""
            )}

            <img className="search-icon" src={searchIcon} alt="searchIcon" />
          </div>
        )}
      </div>

      {isDropdownVisible && suggestions.length > 0 && (
        <ul className="suggestion-list">
          {suggestions.map((suggestion) => (
            <li
              key={suggestion.customer_id}
              onClick={() => onSelectSuggestion(suggestion)}
            >
              {suggestion.customer_name}
            </li>
          ))}
        </ul>
      )}

      {isDropdownVisible && suggestions.length === 0 && (
        <ul className="suggestion-list">
          <li className="company-not-found">Company Not Found</li>
        </ul>
      )}
      {errorMsg && <label className="error-msg">{errorMsg}</label>}
    </div>
  );
};

export default SearchableInput;
