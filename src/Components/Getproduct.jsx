import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './Getproduct.css'
import Mycarousel from './Mycarousel'

const Getproduct = () => {
  const [products, setProducts] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await axios.get("http://ngugihyrax.alwaysdata.net/api/get_product_details");
        console.log("API Response:", response.data);
        setProducts(response.data || []);
      } catch (err) {
        setError(err.message || "Failed to fetch products");
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  if (loading) return <div className='loading-message'>Loading products...</div>
  if (error) return <div className='error-message'>{error}</div>

  return (
    <div className='getproduct-container'>
      <div className='products-header'>
        <h1>Our Jewelry Collection</h1>
        <p>Discover our exquisite collection of fine jewelry</p>
        <Mycarousel/>
      </div>

      <div className='products-grid'>
        {products.length > 0 ? (
          products.map((product) => (
            <div key={product.product_id} className='product-card'>
              <div className='product-image'>
                <img src={`/image/${product.product_photo}`} alt={product.product_name} />
              </div>
              <div className='product-info'>
                <h3 className='product-name'>{product.product_name}</h3>
                <p className='product-description'>{product.product_description}</p>
                <div className='product-footer'>
                  <span className='product-cost'>KES {product.product_cost?.toLocaleString()}</span>
                  <button className='btn-buy'>Purchase Now</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='no-products'>No products available</div>
        )}
      </div>
    </div>
  )
}

export default Getproduct