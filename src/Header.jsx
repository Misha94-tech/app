import React from 'react';
import Navbar from './Navbar';

const Header = () => {
   const links = [
    {title: 'Home', url: '/'},
    {title: 'About', url: '/about'},
    {title: 'Contact', url: '/contact'},
    {title: 'Blog', url: '/blog'},
];
  return (
    <header style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '10px' }}>
      <h1>Welcome to my app</h1>
      <Navbar links={links}/>
    </header>
  );
};

export default Header;
