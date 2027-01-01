import React from "react";
//component to draw a card with the product data

const ProductCard = ({ product, isLoggedIn, onEdit, onDelete }) => {
  return (
    <div className="product-card">
      <h3>{product.title}</h3>
      <img src={product.image} alt={product.title} width={150} />
      <p>Category: {product.category}</p>
      <p>Platform: {product.platform}</p>
      <p>Description: {product.description}</p>
      <p>{product.price} €</p>
      <p>Stock: {product.stock}</p>
      {isLoggedIn && (
        <div>
          <button onClick={() => onEdit(product)}>Edit</button>
          <button onClick={() => onDelete(product._id)}>Delete</button>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
