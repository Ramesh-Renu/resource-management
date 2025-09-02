import React from "react";

export default function InputContainer({ className, label, children, isRequired, chip }) {
  return (
    <div className={`input-container flex-col ${className ? className :""}`}>
      <label className='font-semibold '>
        {label}
        {chip ? <span className='chip'>{`${chip}`}</span> : null}
        {isRequired && <span className="text-[var(--color-light-red)] ml-1">*</span>}
      </label>
      <div className="input-field">{children}</div>
    </div>
  );
}
