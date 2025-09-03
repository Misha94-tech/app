import React from 'react';
import './App.css';

function Navbar(props) {
  console.log(props);

  return (
    <nav>
      <ul style={{ display: 'flex', gap: '20px' }}>
        {props.links.map((link, index) => (
          <li key={index}>
            <a href={link.url}>{link.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;


