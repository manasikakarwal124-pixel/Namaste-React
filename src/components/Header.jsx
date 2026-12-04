import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";


const Header = () => {

  const onlineStatus = useOnlineStatus();
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src="https://cdn.dribbble.com/userupload/49143783/file/e6d3d7dffa6e76553a3622aa27cc8830.jpg?resize=1024x768&vertical=center"
          alt="Logo"
        />
      </div>

    <div className="nav-items">
      <ul>
        <li>online status:{onlineStatus?"✅":"🔴"}</li>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/Contact">Contact Us</Link></li>
        <li><Link to="/grocery">Grocery</Link></li>
        <li><Link to="/Cart">Cart</Link></li>
      </ul>
    </div>
    </div>
  );
};
export default Header;