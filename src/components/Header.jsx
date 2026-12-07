import { NavLink } from "react-router-dom";
import styled from "styled-components";
import useOnlineStatus from "../utils/useOnlineStatus";
import { useCart } from "../utils/CartContext";
import ThemeToggle from "./ThemeToggle";
const HeaderContainer = styled.header`
  width: 100%;
  background: rgba(251, 243, 224, 0.85);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(107, 63, 23, 0.12);
  box-shadow: 0 6px 24px rgba(107, 63, 23, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Navbar = styled.nav`
  max-width: 1250px;
  margin: auto;
  padding: 10px 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 650px) {
    flex-direction: column;
    gap: 12px;
  }
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
`;

const Logo = styled.img`
  width: 75px;
  height: 65px;
  object-fit: contain;
  border-radius: 16px;
  cursor: pointer;
  transition: transform 0.4s ease;

  &:hover {
    transform: rotate(-6deg) scale(1.08);
  }
`;

const NavItems = styled.ul`
  display: flex;
  align-items: center;
  gap: 10px;
  list-style: none;

  @media (max-width: 650px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`;

const StyledNavLink = styled(NavLink)`
  display: inline-block;
  text-decoration: none;
  color: #1f4d3a;
  font-size: 15px;
  font-weight: 600;
  padding: 8px 18px;
  border-radius: 999px;
  transition: all 0.3s ease;

  &:hover {
    background: #e4ebd0;
  }

  &.active {
    color: #fbf3e0;
    background: #1f4d3a;
    box-shadow: 0 6px 14px rgba(31, 77, 58, 0.35);
  }
`;

const CartBadge = styled.span`
  display: inline-block;
  min-width: 20px;
  margin-left: 8px;
  padding: 1px 7px;
  border-radius: 999px;
  background: #f08a4b;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
`;

const Status = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #1f4d3a;
  padding: 7px 14px;
  border-radius: 999px;
  background: #e4ebd0;
`;

const StatusDot = styled.span`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: ${(props) => (props.$online ? "#2e9e5b" : "#dc2626")};
  box-shadow: 0 0 8px ${(props) => (props.$online ? "#2e9e5b" : "#dc2626")};
`;

const Header = () => {
  const onlineStatus = useOnlineStatus();
  const { cartCount } = useCart();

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
            <StyledNavLink to="/" end>Home</StyledNavLink>
          </li>
          <li>
            <StyledNavLink to="/About">About Us</StyledNavLink>
          </li>
          <li>
            <StyledNavLink to="/contact">Contact Us</StyledNavLink>
          </li>
          <li>
            <StyledNavLink to="/grocery">Grocery</StyledNavLink>
          </li>
          <li>
            <StyledNavLink to="/Cart">
              🛒 Cart
              {cartCount > 0 && <CartBadge>{cartCount}</CartBadge>}
            </StyledNavLink>
          </li>
          <li>
  <ThemeToggle />
</li>
        </NavItems>
      </Navbar>
    </HeaderContainer>
  );
};

export default Header;