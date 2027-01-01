import React, { useState, useEffect } from "react";
// component to create or edit products

const ProductForm = ({ onSubmit, editingProduct, onCancelEdit }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Game");
  const [platform, setPlatform] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [stock, setStock] = useState(1);

  useEffect(() => {
    //if the product exists we paint the data if not, it will be blank
    if (editingProduct) {
      setTitle(editingProduct.title);
      setCategory(editingProduct.category);
      setPlatform(editingProduct.platform);
      setPrice(editingProduct.price);
      setDescription(editingProduct.description);
      setImage(editingProduct.image);
      setStock(editingProduct.stock);
    } else {
      setTitle("");
      setCategory("Game");
      setPlatform("");
      setPrice("");
      setDescription("");
      setImage("");
      setStock(1);
    }
  }, [editingProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      title,
      category,
      platform,
      price: Number(price),
      description,
      stock: Number(stock),
    };
    if(image.trim()){productData.image=image} //we erase the empty spaces, if it's empty we take the ddbb image
    onSubmit(productData) //send data to parent
    if(!editingProduct){    //reset form 
        setTitle("")
        setCategory("Game")
        setPlatform("")
        setPrice("")
        setDescription("")
        setImage("")
        setStock(1)
    }
  };

  return <>
  <h2>{editingProduct?"Edit Product":"Add new Product"}</h2>
    <form onSubmit={handleSubmit}>
        <input required type="text" placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
        <select value={category} onChange={(e)=>setCategory(e.target.value)}>
            <option value="Game">Game</option>
            <option value="Console">Console</option>
            <option value="Accessory">Accessory</option>
        </select>
        <input type="text" placeholder="Platform(PS5,N64,XBOX...)" value={platform} onChange={(e)=>setPlatform(e.target.value)} />
        <input type="number" placeholder="Price" value={price} onChange={(e)=>setPrice(e.target.value)} />
        <input type="text" placeholder="Description" value={description} onChange={(e)=>setDescription(e.target.value)} />
        <input type="text" placeholder="Image" value={image} onChange={(e)=>setImage(e.target.value)} />
        <input type="number" placeholder="Stock" value={stock} onChange={(e)=>setStock(e.target.value)} />

        <button type="submit">{editingProduct?"Save Changes":"Create Product"}</button>
        {editingProduct&&<button type="button" onClick={onCancelEdit}>Cancel</button>}

    </form>
  
  </>
};

export default ProductForm;
