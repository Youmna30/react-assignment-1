import React from 'react'
import "./Footer.css"
const Footer = () => {
  return (
    <div className='main-footer '>
      <div className="footer row text-center">
        <div className="col-4">
          <div className='card text-white'>
            <div className="card-body">
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
          </div>
        </div>

        <div className="col-4">
          <div className='card text-white'>
            <div className="card-body">
              <h3>AROUND THE WEB</h3>
              <div className="icons d-flex justify-content-center">
                <div className="facebook rounded-circle mx-1">
                  <i className="fa-brands fa-facebook"></i>
                </div>
                <div className="twitter rounded-circle mx-1">
                  <i className="fa-brands fa-twitter"></i>
                </div>
                <div className="linkedin rounded-circle mx-1">
                  <i className="fa-brands fa-linkedin-in"></i>
                </div>
                <div className="globe rounded-circle mx-1">
                  <i className="fa-solid fa-globe"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-4">
          <div className='card text-white'>
            <div className="card-body">
              <h3>ABOUT FREELANCER</h3>
              <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>

            </div>
          </div>
        </div>

      </div>
      <div className="copyrights">
        <p className='text-white text-center'>Copyright © Your Website 2021</p>
      </div>
    </div>
  )
}

export default Footer