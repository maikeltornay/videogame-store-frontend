import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../core/redux/actions/productActions";
import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";

const Store = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  const token = useSelector((state) => state.auth.token);
  const [editingProduct, setEditingProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/products");
        const data = await response.json();
        if (response.ok) dispatch(setProducts(data));
      } catch (error) {
        setError("Error loading Products");
      }
    };
    fetchProducts();
  }, [dispatch]);

  // send PUT if editing a product, or POST if creating a new one
  const handleCreateOrUpdate = async (productData) => {
    try {
      if (editingProduct) {
        const response = await fetch(`http://localhost:4000/api/products/${editingProduct._id}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json",Authorization: `Bearer ${token}`,},
            body: JSON.stringify(productData),
          },
        );
        const data = await response.json();
        dispatch(updateProduct(data));
        setEditingProduct(null);
      } else {
        const response = await fetch("http://localhost:4000/api/products/", {
          method: "POST",
          headers: {"Content-Type": "application/json",Authorization: `Bearer ${token}`,},
          body: JSON.stringify(productData),
        });
        const data = await response.json();
        dispatch(addProduct(data));
      }
    } catch (error) {
      setError("Error saving product");
    }
  };

  const handleDelete = async(id)=>{
    try{
      const response = await fetch(`http://localhost:4000/api/products/${id}`,{
        method:"DELETE",
        headers:{"Content-Type": "application/json",Authorization: `Bearer ${token}`,},
      })
      if(response.ok){dispatch(deleteProduct(id))}
    }catch(error){
      setError("Error deleting product")
    }
  }

  return<>
    <h1>Store</h1>
    {error&&<p>{error}</p>}
    {/* show create/edit form only when user is logged */}
    {token&&<ProductForm onSubmit={handleCreateOrUpdate} editingProduct={editingProduct} onCancelEdit={()=>{setEditingProduct(null)}}/>}

      <div className="products-grid">
        {/* create a card of product with delete button*/}
          {products.map((item)=>(
            <ProductCard key={item._id} product={item} isLoggedIn={Boolean(token)} onEdit={(p)=>setEditingProduct(p)} onDelete={handleDelete}/>
          ))}
      </div>
  
  </>
};

export default Store;
