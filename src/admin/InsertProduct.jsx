import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import axios from "axios";

const InsertProduct = () => {

  const [input, setInput] = useState({
    name: "",
    description: "",
    category: "Men",
    price: ""
  });

  const [myimage, setMyimage] = useState(null);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput(prev => ({ ...prev, [name]: value }));
  };

  const handleImage = (e) => {
    setMyimage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔹 1. Upload image to Cloudinary
    const formData = new FormData();
    formData.append("file", myimage);
    formData.append("upload_preset", "image123");

    const cloudRes = await axios.post(
      "https://api.cloudinary.com/v1_1/doejvcfav/image/upload",
      formData
    );

    // ✅ YAHI CLOUDINARY IMAGE URL HAI
    const cloudinaryURL = cloudRes.data.secure_url;

    // 🔹 2. Save product with image URL
    await axios.post("http://localhost:8000/product/productsave", {
      ...input,
      image: cloudinaryURL   // ✅ YAHAN USE HOTI HAI
    });

    alert("Product saved successfully");
  };

  return (
    <>
      <h1>Insert New Product</h1>

      <Form style={{ width: "300px" }} onSubmit={handleSubmit}>

        <Form.Group className="mb-3">
          <Form.Label>Product Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={input.name}
            onChange={handleInput}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            type="text"
            name="description"
            value={input.description}
            onChange={handleInput}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Select
            name="category"
            value={input.category}
            onChange={handleInput}
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            name="price"
            value={input.price}
            onChange={handleInput}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Upload Image</Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            onChange={handleImage}
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Submit
        </Button>

      </Form>
    </>
  );
};

export default InsertProduct;
