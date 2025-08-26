import { Link } from 'react-router-dom';
import styled from 'styled-components';

const NavContainer = styled.header`
  background-color: #1a1a1a;
  padding: 1rem 5%;
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  color: #fff;
  font-size: 1.8rem;
  margin: 0;
`;

const NavLinks = styled.div`
  a {
    color: #fff;
    text-decoration: none;
    margin-left: 2rem;
    transition: color 0.3s;

    &:hover {
      color: #ffd700;
    }
  }
`;

function Navbar() {
  return (
    <NavContainer>
      <Nav>
        <Logo>XHEEY LENS</Logo>
        <NavLinks>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/booking">Book Session</Link>
        </NavLinks>
      </Nav>
    </NavContainer>
  );
}

export default Navbar;
