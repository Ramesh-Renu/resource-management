import { DAY_NAMES } from "../../../core/constants";
import { getUser } from "../../../core/storage.utils";

const LeaveDetails = () => {
    var leaveJSON = null;
    
    if(getUser('type')=="5"){ // INDIVIDUAL
        leaveJSON = [
            {
                dateApplied: '2023-08-4',
                status: "Leave Approved",
                description: "Your Leave request is approved by Narendran",
                isApproved: 1
            },
            {
                dateApplied: '2023-07-5',
                status: "Indian Team Holiday",
                description: "Public Holiday for India Office",
                isApproved: 1
            },
            {
                dateApplied: '2023-07-10',
                status: "Work From Home",
                description: "Your work from home request has been approved by Narendran",
                isApproved: 1
            }
        ];
    }else{
        leaveJSON = [
            {
                dateApplied: '2023-08-4',
                status: "Akila - Leave Request",
                description: "Leave request raised by Akila",
                isApproved: 0
            },
            {
                dateApplied: '2023-07-5',
                status: "Indian Team Holiday",
                description: "Public Holiday for India Office",
                isApproved: 1
            },
            {
                dateApplied: '2023-07-10',
                status: "Pradeep - Work From Home",
                description: "Work From Home Approved",
                isApproved: 1
            }
        ];
    }

    return (
        <div className="leaveDetails">
            <div className="leaveDetails_header">
                <p>Leave Details</p>
                <div className="leaveDetails_header_applyBtn">
                    <button>Apply Leave</button>
                    <a href="#">View More</a>
                </div>
            </div>
            <div className="leaveDetails_container">
            {
                leaveJSON.map((res, key) => {
                    let appliedDay = DAY_NAMES.filter((m,i) => { return i== (new Date(res.dateApplied).getDay()) });
                    let appliedDate = new Date(res.dateApplied).getDate();
                    return(
                        <div className="leaveDetails_container_list" key={`leaveDetails_container_list_${key}`}>
                            <div className="leaveDetails_container_list_date">
                                <p>{appliedDay}</p>
                                <p>{appliedDate}</p>
                            </div>
                            <div className="leaveDetails_container_list_info">
                                <p>{res.status} 
                                {
                                    !res.isApproved && <>
                                    <span className="leaveDetails_container_list_info_btn-group">
                                        <button className="leaveDetails_container_list_info_btn-group_submit"><span className="icon-check"></span></button>
                                        <button className="leaveDetails_container_list_info_btn-group_cancel"><span className="icon-close"></span></button>
                                    </span>
                                    </>
                                }
                                </p>
                                <p>{res.description}</p>
                            </div>
                        </div>
                    )
                })
            }
            </div>
        </div>
    );
}

export default LeaveDetails;