import { Button } from "react-bootstrap";
import Charts from "../Charts";

const CurrentTask = () => {
  const taskInfo = [
    {
      avatar: "WT",
      title: "Website Templates",
      description: "Design a IR Website Template For Euroland",
      working_hours: "130:30 / 180",
      deadline: "Jul 29",
      deadline_state: "Deadline",
      values: [75],
      percentage: 75
    },
    {
      avatar: "RNS",
      title: "Regulatory News Service",
      description: "Designing a Dashboard for IRO",
      working_hours: "62:30 / 380",
      deadline: "Aug 20",
      deadline_state: "Overdue",
      values: [36],
      percentage: 36
    }
  ];
    return(
        <div className="currentTask">
            <div className="currentTask_header">
                <p> Current Tasks </p>
                <Button>+ Create New Task</Button>
            </div>
            <div className="currentTask_body">
            {
              taskInfo.map((res, key) => {
                return (
                  <div className="currentTask_body_list" key={`currentTask_body_list_${key}`}>
                      <div className="currentTask_body_list_info">
                          <a href="#"><span> {res.avatar} </span></a>
                          <div className="currentTask_body_list_info_title">
                              <p className="currentTask_body_list_info_title_info">{res.title}</p>
                              <p className="currentTask_body_list_info_title_desc">{res.description}</p>
                          </div>
                      </div>
                      
                      <div className="currentTask_body_list_container">
                          <div className="currentTask_body_list_container_working">
                              <p className="currentTask_body_list_container_working_info">{res.working_hours}<span>Days</span></p>
                              <p className="currentTask_body_list_container_working_desc">Total Working Hours</p>
                          </div>
                          <div className="currentTask_body_list_container_deadline">
                              <p className="currentTask_body_list_container_deadline_info">{res.deadline}</p>
                              <p className="currentTask_body_list_container_deadline_desc">{res.deadline_state}</p>
                          </div>
                          <div className="currentTask_body_list_container_percentage">
                              {/* <RadialChart chartInfo={res} size={'half'} width={'150'} height={'200'} /> */}
                              <Charts type="radial" chartInfo={res} size={'half'} width={'150'} height={'200'}/>
                              <div>
                                <p className="currentTask_body_list_container_percentage_info">Completed</p>
                                <p className="currentTask_body_list_container_percentage_desc">{res.percentage}%</p>
                              </div>
                          </div>
                          
                          <div className="currentTask_body_list_container_timer">
                              <button>Start Timer</button>
                          </div>
                      </div>
                    </div>
                )
              })
            }
            </div>
            
        </div>
    )
}
export default CurrentTask;