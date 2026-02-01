import React from 'react'
import avatar from "../../assets/avataaars.svg"
import "./home.css"
const Home = () => {
  return (
    <div className='home bg-default text-white d-flex justify-content-center align-items-center'>
      <div className='text-center'>
        <img src={avatar} alt="avatar" className='mb-5' />
        <h2 className='fw-bolder fs-1 mb-3'>START FRAMEWORK</h2>
        <div className='d-flex justify-content-center align-items-center mb-3'>
          <div className="line bg-white me-3"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line bg-white ms-3"></div>

        </div>
        <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </div>
  )
}

export default Home