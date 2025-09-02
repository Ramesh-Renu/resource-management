import React from "react";
// import { Col, Row } from "react-bootstrap";
// import '../../styles/components/Home.scss';
// import { classNames } from "@euroland/libs";
import image from "../../../assets/images/user-male.svg";
import image1 from "../../../assets/images/user-img1.png";
import image2 from "../../../assets/images/user-img2.png";
import { getUser } from "../../../core/storage.utils";

const Notification = () => {
  var data = null;
  if(getUser('type')!=3){
    data = [
      {
        id: 1,
        priority: "high",
        time: "09:30 am - 10:30 am",
        users: [image, image1, image2],
        details: "Daily catchup on app priorities",
      },
      {
        id: 2,
        priority: "medium",
        time: "09:30 am - 10:30 am",
        users: [image1, image2],
        details: "Website Template Design",
      },
      {
        id: 3,
        priority: "low",
        time: "09:30 am - 10:30 am",
        users: [image2, image],
        details: "Internal team discussion",
      },
      {
        id: 4,
        priority: "medium",
        time: "09:30 am - 10:30 am",
        users: [image1, image, image2],
        details: "Design Discussion with PO",
      },
      {
        id: 5,
        priority: "medium",
        time: "09:30 am - 10:30 am",
        users: [image1, image, image2],
        details: "Design Discussion with PO",
      }
  ];
  }else{
    data = [
      {
        id: 1,
        action: "canceled",
        time: "Today 10:00 am",
        team: "UI/UX",
        userUrl: image,
        details: "Leave Canceled - Isaiah Pham",
        user: "Narendran Ashokan",
      },
      {
        id: 2,
        action: "approved",
        time: "Yesterday 08:00 pm",
        team: "PDA",
        userUrl: image,
        details: "WFH Approved - Allison Higgins",
        user: "Rajesh Gokilakrishnan",
      },
      {
        id: 3,
        action: "pending",
        time: "Friday 08:00 pm",
        team: "DEV",
        userUrl: image,
        details: "WFH Requested By Allison Higgins",
        user: "",
      },
      {
        id: 4,
        action: "pending",
        time: "Friday 08:00 pm",
        team: "Support",
        userUrl: image,
        details: "WFH Requested By Allison Higgins",
        user: "",
      },
      {
        id: 5,
        action: "pending",
        time: "Friday 08:00 pm",
        team: "Support",
        userUrl: image,
        details: "Leave Requested by Warren Hogan",
        user: "",
      }
    ];
  }

  const cancleFn = () => {
    return (
      <span className="icon-cancel">
        <span className="path1"></span>
        <span className="path2"></span>
      </span>
    );
  };
  const approveFn = () => {
    return (
      <span className="icon-approve">
        <span className="path1"></span>
        <span className="path2"></span>
      </span>
    );
  };
  const canceledFn = () => {
    return <span className="icon-rejected"></span>;
  };
  const approvedFn = () => {
    return <span className="icon-approved"></span>;
  };
  const labelColorFn = (e) => {
    let val = "";
    switch (e) {
      case "UI/UX":
        val = "team-blue";
        break;
      case "PDA":
        val = "team-yellow";
        break;
      case "JAVA":
        val = "team-green";
        break;
      case "DEV":
        val = "team-pink";
        break;
      case "QA":
        val = "team-purple";
        break;
      case "Support":
        val = "team-red";
        break;
      default:
        break;
    }
    return val;
  };
  return (
    <div className="notify-tab">
      {data.map((e, i) => {
        return (
          <div className="notify-tab__list" key={i}>
            <div className="notify-tab__list__row1">
              <div className="notify-tab__list__row1__details">
                {/* HUMAN RESOURCE */}
                {((e?.action === "approved" || e?.action === "canceled") && getUser('type')==3) && (
                  <div className="notify-tab__list__row1__details__icon">
                    {e?.action === "approved" && approvedFn()}
                    {e?.action === "canceled" && canceledFn()}
                  </div>
                )}
                {/* INDIVIDUAL & TEAM LEADS */}
                {(getUser('type')!=3) && (
                  <div className="notify-tab__list__row1__details__priority">
                    <span className={`notify-tab__list__row1__details__priority__${e?.priority}`}>{e?.priority}</span>
                  </div>
                )}
                <div className="notify-tab__list__row1__details__time">{e?.time}</div>
              </div>
              {e?.team && (
                <div
                  className={
                    "notify-tab__list__row1__label " + labelColorFn(e?.team)
                  }
                >
                  {e?.team}
                </div>
              )}
            </div>
            <div className="notify-tab__list__row2">
              {/* HUMAN RESOURCE */}
              {getUser('type')==3 && (
                <div className="notify-tab__list__row2__dp">
                  <img src={e?.userUrl} alt="user-dp" />
                </div>
              )}
              <div className="notify-tab__list__row2__data">{e?.details}</div>
            </div>
            <div className="notify-tab__list__row3">
              {e?.action === "pending" && (
                <>
                  <div className="notify-tab__list__row3__approve">
                    {approveFn()}
                  </div>
                  <div className="notify-tab__list__row3__reject">
                    {cancleFn()}
                  </div>
                </>
              )}
              {(e?.action === "approved" || e?.action === "canceled") && (
                <div className="notify-tab__list__row3__data">
                  {e?.action === "approved" && <span>Approved</span>}
                  {e?.action === "canceled" && <span>Canceled</span>}
                  <span> By </span>
                  {e?.user}
                </div>
              )}
              {/* INDIVIDUAL & TEAM LEADS */}
              {getUser('type')!=3 && (
                <div className="notify-tab__list__row3__users">
                  {
                    (e.users).map((val,key)=>{
                      return(<img src={val} alt="user-dp" />);
                    }) 
                  }
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Notification;
