import React from 'react'
import port1 from "../../assets/poert1.png"
import port2 from "../../assets/port2.png"
import port3 from "../../assets/port3.png"
import "./portfolio.css"
const Portfolio = () => {
  return (
    <div className='container contact'>
      <div className="header text-center">
        <h2 className='text-center fw-bolder fs-1 mb-3'>PORTFOLIO COMPONENT</h2>
        <div className='header-line d-flex justify-content-center align-items-center mb-3'>
          <div className="line me-3"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line ms-3"></div>
        </div>
      </div>
      <div className="row g-5">
        <div className="col-lg-4 col-md-6">
          <div className="rounded-3 overflow-hidden position-relative">
            <img src={port1} alt="" className='w-100' />
            <div className="layer position-absolute w-100 d-flex align-items-center justify-content-center">
              <i className="fa-solid fa-plus fa-6x text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="rounded-3 overflow-hidden position-relative">
            <img src={port2} alt="" className='w-100' />
            <div className="layer position-absolute w-100 d-flex align-items-center justify-content-center">
              <i className="fa-solid fa-plus fa-6x text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="rounded-3 overflow-hidden position-relative">
            <img src={port3} alt="" className='w-100' />
            <div className="layer position-absolute w-100 d-flex align-items-center justify-content-center">
              <i className="fa-solid fa-plus fa-6x text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="rounded-3 overflow-hidden position-relative">
            <img src={port1} alt="" className='w-100' />
            <div className="layer position-absolute w-100 d-flex align-items-center justify-content-center">
              <i className="fa-solid fa-plus fa-6x text-white"></i>
            </div>
          </div>        </div>
        <div className="col-lg-4 col-md-6">
          <div className="rounded-3 overflow-hidden position-relative">
            <img src={port2} alt="" className='w-100' />
            <div className="layer position-absolute w-100 d-flex align-items-center justify-content-center">
              <i className="fa-solid fa-plus fa-6x text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="rounded-3 overflow-hidden position-relative">
            <img src={port3} alt="" className='w-100' />
            <div className="layer position-absolute w-100 d-flex align-items-center justify-content-center">
              <i className="fa-solid fa-plus fa-6x text-white"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Portfolio