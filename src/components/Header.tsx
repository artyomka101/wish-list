import { NavLink, Link } from "react-router-dom";
import styled from "@emotion/styled";

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #e2e6f0;
`;

const HeaderInner = styled.div`
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const LogoLink = styled(Link)`
  margin-right: auto;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  color: #161822;
  text-decoration: none;
  transition: color 0.15s ease;

  &:hover {
    color: #4f46e5;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

const StyledNavLink = styled(NavLink)`
  padding: 8px 14px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  color: #5c6278;
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background-color: #f3f4f6;
    color: #161822;
  }

  &.active {
    background-color: #eef2ff;
    color: #4f46e5;
    font-weight: 600;
  }
`;

const AddWishLink = styled(NavLink)`
  padding: 8px 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  background-color: #4f46e5;
  color: #ffffff;
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    transform 0.05s ease;

  &:hover {
    background-color: #4338ca;
  }

  &:active {
    transform: scale(0.99);
  }
`;

export function Header() {
  return (
    <HeaderWrapper className="header">
      <HeaderInner className="header__container">
        <LogoLink to="/" className="header__logo">
          Мой Вишлист
        </LogoLink>

        <Nav className="header__nav">
          <StyledNavLink to="/" className="header__link">
            Хочу
          </StyledNavLink>
          <StyledNavLink to="/completed" className="header__link">
            Исполненные
          </StyledNavLink>
          <AddWishLink to="/add" className="header__btn">
            + Добавить желание
          </AddWishLink>
        </Nav>
      </HeaderInner>
    </HeaderWrapper>
  );
}
