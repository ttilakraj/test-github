import React from "react";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Nirma",
      price: 50,
    },
    {
      id: 2,
      name: "Wheel",
      price: 45,
    },
    {
      id: 3,
      name: "Surf Excel",
      price: 60,
    },
  ];
  return (
    <>
      {products.map((product) => (
        <li ley={product.id}>
          {product.name} - {product.price}
        </li>
      ))}
    </>
  );
};

export default Products;
