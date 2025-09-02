import React, { useLayoutEffect, useState } from "react";

const PopupModal = ({
  closeModal,
  headerText,
  children,
  customClass,
  ariaLabel,
  hiddenHeader = false,
  modalRootClassName = ""
}) => {
  const [fade, setFade] = useState(true);
  const mclose = (e) => {
    if (e.type === "click" || e.key === "Enter") {
      setFade(false);
      closeModal(false);
    } else return;
  };
  useLayoutEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => document.body.style.overflow = 'unset';
  })
  return (
    <>
      <div
        className={`${fade ? "popupModal fade show" : "popupModal fade"}`}
        aria-label={ariaLabel}
      >
        <div
          className={`popupModal__container ${customClass ? customClass : ""}`}
        >
          <div className={"popupModal__root "+ modalRootClassName}>
            {!hiddenHeader && <div className="popupModal__heading">
              {headerText && <h2>{headerText}</h2>}
              <span
                className="icon-close"
                onClick={mclose}
                tabIndex={1}
                onKeyDown={mclose}
              ></span>
            </div>}
            <div className={`popupModal__body ${hiddenHeader ? "p-0" : "p-0"}`}>{children}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PopupModal;
