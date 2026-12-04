
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import useOnlineStatus from "../utils/useOnlineStatus";

// Main Navbar
const HeaderContainer = styled.header`
  width: 100%;
  background: #ffffff;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Navbar = styled.nav`
  max-width: 1250px;
  margin: auto;
  padding: 12px 25px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 650px) {
    flex-direction: column;
    gap: 15px;
  }
`;

// Logo
const LogoContainer = styled.div`
  display: flex;
  align-items: center;
`;

const Logo = styled.img`
  width: 75px;
  height: 65px;
  object-fit: contain;
  border-radius: 12px;
  cursor: pointer;
`;

// Navigation
const NavItems = styled.ul`
  display: flex;
  align-items: center;
  gap: 35px;
  list-style: none;

  @media (max-width: 650px) {
    gap: 15px;
    flex-wrap: wrap;
    justify-content: center;
  }
`;

const StyledNavLink = styled(NavLink)`
  text-decoration: none;
  color: #3d4152;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    color: #fc8019;
  }

  &.active {
    color: #fc8019;
  }
`;

// Online Status
const Status = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #3d4152;
`;

const StatusDot = styled.span`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: ${(props) =>
    props.$online ? "#16a34a" : "#dc2626"};
`;

const Header = () => {
  const onlineStatus = useOnlineStatus();

  return (
    <HeaderContainer>
      <Navbar>
        <LogoContainer>
          <Logo
            src="https://cdn.dribbble.com/userupload/49143783/file/e6d3d7dffa6e76553a3622aa27cc8830.jpg?resize=1024x768&vertical=center"
            alt="FoodVilla Logo"
          />
        </LogoContainer>

        <NavItems>
          <li>
            <Status>
              <StatusDot $online={onlineStatus} />
              {onlineStatus ? "Online" : "Offline"}
            </Status>
          </li>

          <li>
            <StyledNavLink to="/" end>
              Home
            </StyledNavLink>
          </li>

          <li>
            <StyledNavLink to="/About">
              About Us
            </StyledNavLink>
          </li>

          <li>
            <StyledNavLink to="/contact">
              Contact Us
            </StyledNavLink>
          </li>

          <li>
            <StyledNavLink to="/grocery">
              Grocery
            </StyledNavLink>
          </li>

          <li>
            <StyledNavLink to="/Cart">
              Cart
            </StyledNavLink>
          </li>
        </NavItems>
      </Navbar>
    </HeaderContainer>
  );
};

export default Header;
