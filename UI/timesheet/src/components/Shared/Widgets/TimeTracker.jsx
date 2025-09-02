import { Col, Row } from "react-bootstrap";
import {MONTH_NAMES} from "../../../core/constants";
// import { getUser } from "../../../core/storage.utils";
import Charts from "../Charts";
import useAuth from "../../../hooks/useAuth";
import image from "../../../assets/images/default-user-img.svg";
import checkIn from "../../../assets/images/check-in.svg";
import checkOut from "../../../assets/images/check-out.svg";
import { useTimesheet } from "../../../hooks/useTimesheet";

const TimeTracker = () => {
    
    var today = new Date();
    const [taskList, {getTaskList, saveTask, deleteTask}] = useTimesheet();
    const attendanceInfo = [
        {
            current_date: `${ MONTH_NAMES.filter((m,i) => { return i==today.getMonth(); }) +' '+ today.getDate() +' '+ today.getFullYear() }`,
            check_in: "09:30",
            check_out: "18:30",
            attendance_hours: `${taskList.weekData.total_hours}`,
            total_attendance: "42/47",
            values: `${taskList.weekData.percentage}`,
            current_month_attendance: `${taskList.weekData.current_month_hrs}`,
            previous_month_attendance: `${taskList.weekData.previous_month_hrs}`,
        }
    ];
    const [{ data }, { setAuth }] = useAuth();

    return (
        <div className="timeTracker">
            {
                attendanceInfo.map((res, key) => {
                    return (
                    <Row key={`timeTracker_${key}`}>
                        <Col xs={12} xl={6} md={5}>
                            <Row className="userInfo">
                                <Col xs={3} xl={3} md={3}>
                                    <img src={data.details?.photo ? `data:image/png;base64,${data.details?.photo}` : image}  alt="user-icon" className="userInfo-icon" />
                                </Col>
                                <Col xs={9} xl={9} md={9}>
                                    <p className="userInfo-name">{data.details?.displayName}</p>
                                    <div className="userInfo-more">
                                        <p>Employee ID: {data.details?.empCode}</p>
                                        <p>{data.details?.jobTitle}</p>
                                        <p>{data.details?.emailId}</p>
                                    </div>
                                </Col>
                            </Row>                            
                        </Col>
                        <Col xs={12} xl={6} md={7}>
                            {/* <Row className={`timeTracker_container ${(getUser('type')==3) ? 'other-user': ''}`}> */}
                            <Row className={`timeTracker_container`}>
                                {/* <Col>
                                    <Row>                                        
                                        <Col xs={8} xl={8} md={8}>
                                            <p>You check-in at</p>
                                            <p>{res.check_in}</p>
                                        </Col>
                                        <Col xs={2} xl={2} md={2} className="text-center">
                                            <img src={checkIn} alt="check-in"/>
                                        </Col>
                                    </Row>                                    
                                </Col>                                
                                <Col>
                                    <Row>
                                        <Col xs={8} xl={8} md={8}>
                                            <p>You check-out at</p>
                                            <p>{res.check_out}</p>
                                        </Col>
                                        <Col xs={2} xl={2} md={2}className="text-center">
                                            <img src={checkOut} alt="check-out"/>
                                        </Col>
                                    </Row> 
                                </Col> */}
                                <Col>
                                    <Row>                                        
                                        <Col xs={8} xl={8} md={8}>
                                            <p>Last Month</p>
                                            <p>{res.previous_month_attendance} Hrs</p>
                                        </Col>
                                        <Col xs={2} xl={2} md={2} className="text-center">
                                            <img src={checkIn} alt="check-in"/>
                                        </Col>
                                    </Row>                                    
                                </Col>
                                <Col>
                                    <Row>
                                        <Col xs={8} xl={8} md={8}>
                                            <p>Current Month</p>
                                            <p>{res.current_month_attendance} Hrs</p>
                                        </Col>
                                        <Col xs={2} xl={2} md={2}className="text-center">
                                            <img src={checkOut} alt="check-out"/>
                                        </Col>
                                    </Row> 
                                </Col>
                                <Col>
                                    <Row>
                                        {/* <Col xs={8} xl={8} md={8}> */}
                                            <p>Current Week</p>
                                            <p>{res.attendance_hours} Hrs</p>                                    
                                        {/* </Col> */}
                                        {/* <Col xs={2} xl={2} md={2}className="text-center">
                                            <Charts type="radial" chartInfo={res} size={'full'} width={'110'} height={'110'}/>
                                        </Col> */}
                                    </Row> 
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                    )
                })
            }
        </div>
    )
}
export default TimeTracker;