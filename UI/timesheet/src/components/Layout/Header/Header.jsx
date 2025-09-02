import image from "../../../assets/images/user-icon.png";
import { UserRole } from "../../../core/constants";
import { Dropdown } from "react-bootstrap";
import { setUser } from "../../../core/storage.utils";
import useAuth from "../../../hooks/useAuth";

const Header = () => {  

  const handleSelect=(data)=>{
    const userInfo = UserRole.filter((item, i) => {
      console.log(item.type, data)
      if (item.type == data) {
        return item;
      }
    });
    // SET USER ROLE
    setUser(userInfo[0]);
    window.location.reload(false);
  }
  const [{ data }, { setAuth }] = useAuth();
  return (
    <>
    <div className='header'>
      <div className='header_left'>
        {/*  LOGO */}
        <div className="header_left_logo">
          <span className="icon icon-logo">
            <span className="path1"></span>
            <span className="path2"></span>
            <span className="path3"></span>
            <span className="path4"></span>
          </span>
        </div>
      </div>
      <div className='header_right'>
        <Dropdown className="header_right_user">
          <Dropdown.Toggle variant="link" >
            <img src={data.details?.photo ? `data:image/png;base64,${data.details?.photo}` : image}  alt="user-icon" className="userInfo-icon" />
          </Dropdown.Toggle>

          {/* <Dropdown.Menu align={{ lg: 'end' }}>
          {
            UserRole.map((res, key) => {
              return (
                <Dropdown.Item href="#" key={`user_menu_${key}`} eventKey={res.type} >{res.name}</Dropdown.Item>
              )
            })
          }
          </Dropdown.Menu> */}
        </Dropdown>
      </div>
    </div>     
    </>
  );
};

export default Header;
