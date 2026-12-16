import { NavLink, Link } from "react-router-dom";
import styled from "@emotion/styled";

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e2e6f0;
`;

const HeaderInner = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;

  @media (max-width: 600px) {
    padding: 12px 16px;
  }
`;

const LogoLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.02em;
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
  margin-left: 4px;
  padding: 8px 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  background-color: #4f46e5;
  color: #ffffff;
  text-decoration: none;
  box-shadow: 0 2px 6px rgba(79, 70, 229, 0.25);
  transition:
    background-color 0.15s ease,
    box-shadow 0.15s ease,
    transform 0.05s ease;

  &:hover {
    background-color: #4338ca;
    box-shadow: 0 4px 10px rgba(79, 70, 229, 0.32);
  }

  &:active {
    transform: scale(0.98);
  }

  &.active {
    background-color: #3730a3;
  }
`;

export function Header() {
  return (
    <HeaderWrapper>
      <HeaderInner>
        <LogoLink to="/">Мой Вишлист</LogoLink>

        <Nav>
          <StyledNavLink to="/" end>
            Хочу
          </StyledNavLink>
          <StyledNavLink to="/completed">Исполненные</StyledNavLink>
          <AddWishLink to="/add">+ Добавить желание</AddWishLink>
        </Nav>
      </HeaderInner>
    </HeaderWrapper>
  );
}
