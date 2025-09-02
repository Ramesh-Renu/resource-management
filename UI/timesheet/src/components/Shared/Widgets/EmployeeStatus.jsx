import image1 from "../../../assets/images/user-img1.png";
import image2 from "../../../assets/images/user-img2.png";
import image3 from "../../../assets/images/user-img3.png";

const EmployeeStatus = () => {
    const department = [{
        id: 1231,
        name: 'UI/UX',
        colorPalette: 'primary'
    },{
        id: 1232,
        name: 'PDA',
        colorPalette: 'secondary'
    },{
        id: 1233,
        name: '.NET',
        colorPalette: 'tertiary'
    }]
    const data = [{
        name: 'Hunter Pearson',
        imageURL: image1,
        status: 'Will Join on 25th August 2023',
        department: 1231,
        isActive: 1
    },{
        name: 'Isaiah Pham',
        imageURL: image2,
        status: 'Releived on 25th August 2023',
        department: 1232,
        isActive: 0
    },{
        name: 'Jean Moss',
        imageURL: image3,
        status: 'Will Join on 25th August 2023',
        department: 1233,
        isActive: 0
    }]
    return (<>
        <div className="employeeStatus">
            <div className="employeeStatus_header">
                <p>Employee Status</p>
            </div>
            <div className="employeeStatus_container">
                { 
                    data.map((res, key) => {
                        return (
                            <div className="employeeStatus_container_list">
                                <div className="employeeStatus_container_list_info">
                                    <img src={res.imageURL} className="employeeStatus_container_list_info_image"/>
                                    <div className="employeeStatus_container_list_info_block">
                                        <a href="#">{res.name}</a>
                                        <p className={`status ${res.isActive ? 'active': 'inactive'}`}>{res.status}</p>
                                        
                                    </div>
                                </div>
                                {
                                    department.map((res1, key)=>{
                                        if(res1.id==res.department){
                                            return (
                                                <span className={`department ${res1.colorPalette}`}>{res1.name}</span>      
                                            )
                                        }
                                    })
                                }
                                                              
                            </div>
                        )
                    })
                }
                
            </div>
        </div>
    </>);
}

export default EmployeeStatus;