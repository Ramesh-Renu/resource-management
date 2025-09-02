import image1 from "../../../assets/images/user-img1.png";
import image2 from "../../../assets/images/user-img2.png";
import image3 from "../../../assets/images/user-img3.png";

const InSufficientAttendance = () => {
    const data = [{
        name: 'Isaiah Pham',
        imageURL: image2,
        role: 'Technical Writer',
        hours: '43:30 / 45',
    },{
        name: 'Allison Higgins',
        imageURL: image1,
        role: 'UI/UX Designer',
        hours: '44 / 45',
    },{
        name: 'Jack Sparrow',
        imageURL: image3,
        role: 'Java Developer',
        hours: '44 / 45',
    }]
    return (<>
        <div className="insufficient_attendance">
            <div className="insufficient_attendance_header">
                <p>Insufficient Attendance</p>
            </div>
            <div className="insufficient_attendance_container">
                { 
                    data.map((res, key) => {
                        return (
                            <div className="insufficient_attendance_container_list">
                                <div className="insufficient_attendance_container_list_info">
                                    <img src={res.imageURL} className="insufficient_attendance_container_list_info_image"/>
                                    <div className="insufficient_attendance_container_list_info_block">
                                        <a href="#">{res.name}</a>
                                        <p className='role'>{res.role}</p>
                                        
                                    </div>
                                </div>
                                <div className='hours'>
                                    <p>{res.hours} Hrs</p>
                                    <label>Total Working Hours</label>
                                </div>
                                                              
                            </div>
                        )
                    })
                }
                
            </div>
        </div>
    </>);
}

export default InSufficientAttendance;