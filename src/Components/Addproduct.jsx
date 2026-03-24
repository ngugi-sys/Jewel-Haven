import React, { useState } from 'react'
import axios from 'axios'
import './Addproduct.css'

const Addproduct = () => {
  const [productName, setProductName] = useState("")
  const [productDescription, setProductDescription] = useState("")
  const [productCost, setProductCost] = useState("")
  const [productPhoto, setProductPhoto] = useState(null)

  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleFileChange = (e) => {
    setProductPhoto(e.target.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading("Uploading product...")
    try {
      const formData = new FormData()
      formData.append("product_name", productName)
      formData.append("product_description", productDescription)
      formData.append("product_cost", productCost)
      formData.append("product_photo", productPhoto)

      const response = await axios.post(
        "https://ngugihyrax.alwaysdata.net/api/add_product",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      )

      setSuccess(response.data.message || "Product added successfully!")
      setProductName("")
      setProductDescription("")
      setProductCost("")
      setProductPhoto(null)
      setLoading("")
    } catch (err) {
      const errorMessage = err.response?.status === 404 
        ? `Endpoint not found (404): ${err.response.data.message || 'The API endpoint may not exist on the server'}`
        : err.response?.data?.message || err.message || "Failed to add product"
      setError(errorMessage)
      setLoading("")
      console.error("Full error:", err)
    }
  }

  return (
    <div className='addproduct-container'>
      <div className='addproduct-card'>
        <h1>Add New Product</h1>

        {loading && <div className='status-loading'>{loading}</div>}
        {error && <div className='status-error'>{error}</div>}
        {success && <div className='status-success'>{success}</div>}

        <form onSubmit={handleSubmit} className='product-form'>
          <div className='form-group'>
            <label htmlFor='productName' className='form-label'>Product Name</label>
            <input
              id='productName'
              type='text'
              placeholder='Enter product name'
              className='form-input'
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
          </div>

          <div className='form-group'>
            <label htmlFor='productDescription' className='form-label'>Product Description</label>
            <textarea
              id='productDescription'
              placeholder='Enter product description'
              className='form-textarea'
              value={productDescription}
              onChange={(e) => setProductDescription(e.target.value)}
              rows='4'
              required
            />
          </div>

          <div className='form-group'>
            <label htmlFor='productCost' className='form-label'>Product Cost</label>
            <input
              id='productCost'
              type='number'
              placeholder='Enter product cost'
              className='form-input'
              value={productCost}
              onChange={(e) => setProductCost(e.target.value)}
              step='0.01'
              required
            />
          </div>

          <div className='form-group'>
            <label htmlFor='productPhoto' className='form-label'>Product Photo</label>
            <input
              id='productPhoto'
              type='file'
              className='form-file'
              onChange={handleFileChange}
              accept='image/*'
              required
            />
            {productPhoto && <p className='file-name'>✓ {productPhoto.name}</p>}
          </div>

          <button type='submit' className='btn-submit'>Add Product</button>
        </form>
      </div>
    </div>
  )
}

export default Addproduct