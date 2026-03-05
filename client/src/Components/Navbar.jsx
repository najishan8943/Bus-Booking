import React from 'react';
import { Logo, Nav, Menu, MenuItem } from '../Pages/style';
import { useNavigate } from 'react-router';

function Navbar() {
  const nav = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("isAuth"); 
    nav("/signup");                
  };

  return (
    <Nav>
      <Logo>BUS BOOKING</Logo>

      <Menu>
        <MenuItem onClick={() => nav('/')}>Home</MenuItem>
        <MenuItem onClick={() => nav('/signup')}>Signup</MenuItem>
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
        <MenuItem onClick={() => nav('/contact')}>Contact</MenuItem>
      </Menu>
    </Nav>
  );
}

export default Navbar;
