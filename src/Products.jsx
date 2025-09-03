import React from 'react'

const Products = ({products}) => {
  return (
    <div>
        
        {products.map((product, index) => {
            return(
                <div key={index}>
                    <h1>Title: {product.title}</h1>
                    <p>Desc: {product.desc}</p>
                    <span>Price: {product.price}</span>
                </div>
            );
        })}
    </div>
  );
};

export default Products