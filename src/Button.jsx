import React from 'react'

function Button({text}) {
  return (
  <button onClick={ () => alert(`Hello, ${text}`)}>
    {text}
  </button>
  );
};

export default Button