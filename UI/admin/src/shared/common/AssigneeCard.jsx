/** This component created by Stephen S ***/
import React, { Fragment, forwardRef, useEffect } from "react";
import { useState } from "react";
import checked from "assets/images/checked.png";
import unChecked from "assets/images/unchecked.png";
import radioChecked from "assets/images/radio-checked.svg";
import radioUnChecked from "assets/images/radio-uncheck.svg";
import searchIcon from "assets/images/search.png";
import useClickAway from "hooks/useClickAway";
import usePopper from "hooks/usePopper";
import LogoAvatarShowLetter from "./LogoAvatarShowLetter";
import { useTranslation } from "react-i18next";
import { addUser } from "assets/images";
import { Col, Row } from "react-bootstrap";

const AssigneeCard = forwardRef(
  (
    {
      assignedUser,
      userList,
      onChange,
      authDeptId,
      multiSelect,
      errorInfo,
      placeHolder,
      ...props
    },
    ref
  ) => {
    const [userLists, setUserLists] = useState([]);
    const [search, setSearch] = useState("");
    const [searchList, setSearchList] = useState([]);
    const [assignedUsers, setAssignedUsers] = useState([]);
    const [assigneeDialogOpen, setAssigneeDialogOpen] = useState(false);
    const { reference, popper, referenceRef, popperRef } = usePopper({
      placement: "bottom-end",
      enable: assigneeDialogOpen,
    });
    const { t } = useTranslation();
    const [selectedItem, setSelectedItem] = useState(multiSelect ? [] : null);

    const filterSuggestedMembers = (suggestedMembers, assignedUsers) => {
      if (!suggestedMembers || suggestedMembers.length === 0) return [];
      const assignedRegIds = new Set(assignedUsers?.map((user) => user.reg_id));

      // Otherwise, map over suggestedMembers to add a checked property
      return suggestedMembers.map((user) => ({
        ...user,
        checked: assignedRegIds.has(user.reg_id),
      }));
    };

    useEffect(() => {
      setAssignedUsers(
        Array.isArray(assignedUser)
          ? assignedUser.map((user) => ({ ...user, checked: true }))
          : { ...assignedUser, checked: true }
      );
      if (userList.length > 0) {
        const updatedSuggestedMembers = filterSuggestedMembers(
          userList,
          Array.isArray(assignedUser) ? assignedUser : [assignedUser]
        );
        setUserLists(updatedSuggestedMembers); // Update state as needed
      }
    }, [assignedUser, userList]);

    useEffect(() => {
      if (userLists?.length > 0) {
        setSearchList(userLists);
        const setListItems = userLists?.filter((item) => item.checked);
        if (multiSelect) {
          setSelectedItem(setListItems);
        } else {
          setSelectedItem(setListItems[0]);
        }
      }
    }, [userLists]);

    const reset = () => {
      setSearch("");
      setSelectedItem(multiSelect ? [] : null);
      onSearch();
      const updatedSuggestedMembers = filterSuggestedMembers(
        userList,
        Array.isArray(assignedUser) ? assignedUser : [assignedUser]
      );
      setUserLists(updatedSuggestedMembers);
    };

    useClickAway([reference, popper], () => {
      setAssigneeDialogOpen(false);
      reset();
    });

    const UserListUI = ({
      data,
      className,
      onClick,
      isActive,
      clickable,
      multiSelect,
    }) => {
      const getData = Array.isArray(data) ? data[0] : data;
      const isActiveCheck = Array.isArray(data)
        ? data[0]?.checked === true
        : data?.checked === true || isActive;
      return (
        <Fragment>
          {getData?.display_name !== undefined && (
            <>
              {clickable == true && (
                <button
                  onClick={(e) => onClick(e, getData)}
                  onKeyDown={(e) => onClick(e, getData)}
                  tabIndex={0}
                  name="assignee list"
                  className="need-assignee bg-white border-0 w-100 d-flex"
                >
                  <div className={`list ${className} ${isActiveCheck ? "active" : ""}`}>
                    <div className="d-flex gap-3 align-items-center">
                      {getData?.display_name && (
                        <LogoAvatarShowLetter
                          genaralData={getData}
                          profileName={"display_name"}
                          outerClassName={"list__image"}
                          innerClassName={"no-image"}
                        ></LogoAvatarShowLetter>
                      )}
                      <div className="list__details">
                        <p
                          className="list__details__name"
                          name={getData?.display_name}
                        >
                          {getData?.display_name}
                        </p>
                        <p
                          className="list__details__role"
                          name={
                            getData?.dept_name
                              ? getData?.dept_name
                              : "[" + getData?.dept_name + "]"
                          }
                        >
                          {getData?.job_title
                            ? getData?.role_name
                            : "[" + getData?.role_name + "]"}
                        </p>
                        <p
                          className="list__details__role"
                          name={
                            getData?.job_title
                              ? getData?.job_title
                              : "[" + getData?.job_title + "]"
                          }
                        >
                          {getData?.job_title
                            ? getData?.job_title
                            : "[" + getData?.job_title + "]"}
                        </p>
                      </div>
                    </div>

                    <div className="list__checkbox">
                      {isActiveCheck ? (
                        <img
                          src={multiSelect ? checked : radioChecked}
                          alt="checked"
                        />
                      ) : (
                        <img
                          src={multiSelect ? unChecked : radioUnChecked}
                          alt="unchecked"
                        />
                      )}
                    </div>
                  </div>
                </button>
              )}
              {clickable == false && (
                <button
                  className="assigned"
                  disabled={isActiveCheck || !isActiveCheck}
                >
                  <div className={`list ${className} ${isActiveCheck ? "active" : ""}`}>
                    <div className="list__checkbox">
                      {isActiveCheck ? (
                        <img
                          src={multiSelect ? checked : radioChecked}
                          alt="checked"
                        />
                      ) : (
                        <img
                          src={multiSelect ? unChecked : radioUnChecked}
                          alt="unchecked"
                        />
                      )}
                    </div>

                    {getData?.display_name && (
                      <LogoAvatarShowLetter
                        genaralData={getData}
                        profileName={"display_name"}
                        outerClassName={"list__image"}
                        innerClassName={"no-image"}
                      ></LogoAvatarShowLetter>
                    )}
                    <div className="list__details">
                      <p
                        className="list__details__name"
                        name={getData?.display_name}
                      >
                        {getData?.display_name}
                      </p>
                      <p
                        className="list__details__role"
                        name={
                          (getData?.job_title
                            ? getData?.job_title
                            : "[ " + getData?.role_name + " ]") +
                          " - " +
                          getData.dept_name
                        }
                      >
                        {(getData?.job_title
                          ? getData?.job_title
                          : "[ " + getData?.role_name + " ]") +
                          " - " +
                          getData?.dept_name}
                      </p>
                    </div>
                  </div>
                </button>
              )}
            </>
          )}
        </Fragment>
      );
    };

    const onSearch = (val) => {
      const setVal = val?.trim();
      if (!setVal) {
        setSearchList(userLists);
        return;
      }
      setSearchList(
        userLists !== null
          ? userLists?.filter((opt) =>
              opt?.display_name
                .toLocaleLowerCase()
                .includes(setVal?.toLocaleLowerCase())
            )
          : []
      );
    };

    const changeUser = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "click" || e.key === "Enter") {
        const isMatchingAssignedUsers = (assignedUser, setListItems) => {
          if (assignedUser.length !== setListItems.length) {
            return false;
          }

          const assignedRegIds = new Set(
            assignedUser.map((user) => user.reg_id)
          );
          return setListItems.every((item) => assignedRegIds.has(item.reg_id));
        };
        // Example usage:
        const result = isMatchingAssignedUsers(assignedUser, selectedItem);
        if (result) {
          errorInfo("No new assignee has been selected currently!");
          setAssigneeDialogOpen(false);
          return;
        }
        onChange(selectedItem);
        setAssignedUsers(result ? assignedUsers : [selectedItem]);
        reset();
        setAssigneeDialogOpen(false);
      }
    };

    // Function to handle cancel button click
    const cancelUserAssign = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "click" || e.key === "Enter") {
        setAssigneeDialogOpen(false);
        reset();
      }
      reset();
    };
    // Function to handle search input change and trigger search
    const changeSearch = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "click" || e.key === "Enter") {
        onSearch(search);
      }
    };

    // Function to handle item click
    const handleItemClick = (e, data) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "click" || e.key === "Enter") {
        if (multiSelect) {
          const setItems = userLists?.map((item) => {
            if (item.reg_id === data.reg_id) {
              return { ...item, checked: item.checked ? false : true };
            }
            return item;
          });
          const setListItems = setItems?.filter((item) => item.checked);
          setUserLists(setItems);
          setSelectedItem(setListItems);
        } else {
          const updatedSuggestedMembers = filterSuggestedMembers(userList, [
            data,
          ]);
          const setListItems = updatedSuggestedMembers?.filter(
            (item) => item.checked
          );
          setUserLists(search ? setListItems : updatedSuggestedMembers);
          setSelectedItem((prevSelectedItem) => {
            return prevSelectedItem === data ? null : data;
          });
        }
      }
    };

    const isCanSave = () => {
      if (multiSelect) {
        return !Array.isArray(selectedItem) || selectedItem.length === 0;
      } else {
        return (
          selectedItem === null ||
          Object.keys(selectedItem || {}).length === 0 ||
          selectedItem?.reg_id === assignedUser?.reg_id
        );
      }
    };

    return (
      <>
        <div className="data_section_update position-relative " ref={ref}>
          <Row
            ref={referenceRef}
            className="rounded mx-auto mt-2 assigneeContainer shadow-sm  align-items-center justify-content-between"
          >
            <Col
              xs={11}
              className="d-flex flex-row align-items-center gap-2 p-0 "
            >
              {assignedUsers?.length > 0 ? (
                assignedUsers?.map((user) => {
                  return (
                    <div className="avatars">
                      <LogoAvatarShowLetter
                        genaralData={user}
                        profileName={"display_name"}
                        outerClassName={"avatars__item"}
                        innerClassName={"avatars__img"}
                        index={"teammeber-"}
                        key={"teammeber-"}
                      />
                      <div className="userDataContainer px-2">
                        <p className="userName">{user?.display_name}</p>
                        <p className="userRole mt-1">{user?.role_name}</p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="avatars">
                  <div className="userDataContainer px-2">
                    <div className="text-muted mt-1 py-2 fs-14">
                      Add {placeHolder}
                    </div>
                  </div>
                </div>
              )}
            </Col>
            <Col className="p-0 m-0 d-flex justify-content-end">
              <img
                src={addUser}
                alt="addUser"
                role="button"
                onClick={(e) => setAssigneeDialogOpen(!assigneeDialogOpen)}
                onKeyDown={(e) => setAssigneeDialogOpen(!assigneeDialogOpen)}
                tabIndex={0}
              />
            </Col>
          </Row>

          {assigneeDialogOpen && (
            <div className="assignee-container" tabIndex={0} ref={popperRef}>
              <div className="assignee-container__header">
                <p className="assignee-container__header1">
                  {props?.title || t("ticket.assign_to")}
                </p>
                <div
                  className="icon-close-icon close_icon btn btn-0 border-0 m-0 p-0"
                  onClick={(e) => cancelUserAssign(e)}
                  onKeyDown={(e) => cancelUserAssign(e)}
                  tabIndex={0}
                />
              </div>
              <div className="assignee-container__input-area">
                <input
                  type="text"
                  placeholder={t("common.search") + " " + t("common.members")}
                  className="assignee-container__input-area__input"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    onSearch(e.target.value);
                  }}
                />
                <div
                  className="assignee-container__input-area__search"
                  tabIndex={0}
                  onClick={(e) => changeSearch(e)}
                  onKeyDown={(e) => changeSearch(e)}
                  name={t("common.search") + " " + t("common.members")}
                >
                  {" "}
                  <img src={searchIcon} alt="searchIcon" />
                </div>
              </div>
              <div className="assignee-container__tab">
                <div className="assignee-container__tab__list">
                  {(assigneeDialogOpen && searchList?.length > 0 && (
                    <div className="assignee-container__members">
                      {searchList?.map((user, i) => {
                        return (
                          <UserListUI
                            data={user}
                            onClick={handleItemClick}
                            className="members"
                            key={i}
                            isActive={
                              multiSelect
                                ? selectedItem?.length > 0
                                  ? selectedItem?.includes(user)
                                  : false
                                : user === selectedItem
                            }
                            clickable={true}
                            multiSelect={multiSelect}
                          />
                        );
                      })}
                    </div>
                  )) || (
                    <p className="assignee-container__nomembers">
                      {"No Search Found"}
                    </p>
                  )}
                </div>
                {assigneeDialogOpen && searchList?.length > 0 && (
                  <div className="w-100 d-flex flex-row justify-content-end gap-3 mt-2">
                    <button
                      className="cancel-btn btn rounded-pill "
                      onClick={(e) => cancelUserAssign(e)}
                      onKeyDown={(e) => cancelUserAssign(e)}
                      tabIndex={0}
                    >
                      {" "}
                      {t("common.cancel")}
                    </button>
                    <button
                      className="save-btn  btn rounded-pill "
                      onClick={(e) => changeUser(e)}
                      onKeyDown={(e) => changeUser(e)}
                      tabIndex={0}
                      disabled={isCanSave()}
                    >
                      Assign
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </>
    );
  }
);

export default AssigneeCard;
