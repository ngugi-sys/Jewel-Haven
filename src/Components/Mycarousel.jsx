import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const Mycarousel = () => {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-10 mx-auto">
            <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
       
        {/* Indicators */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
        </div>

        {/* Slides */}
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src="image/carousel1.jpg"
              className="d-block w-100"
              alt="First slide"
              height="450px"
            />
            <div className="carousel-caption d-none d-md-block bg-dark opacity-50">
              <h5>Classy and Stylish</h5>
              <p>Enjoy looking good an admirable.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="image/carousel2.jpg"
              className="d-block w-100"
              alt="Second slide"
              height="450px"
            />
            <div className="carousel-caption d-none d-md-block bg-dark opacity-50">
              <h5>Elegant bracelets</h5>
              <p>Luxurious and comfortable bracelet designs for every occassion.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="image/carousel3.jpg"
              className="d-block w-100"
              alt="Third slide"
              height="450px"
            />
            <div className="carousel-caption d-none d-md-block bg-dark opacity-50">
              <h5>Creative rings</h5>
              <p>Designed to make your hands look elegant</p>

            </div>
          </div>

        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>
        </div>
      </div>
    </div>
  )
}

export default Mycarousel