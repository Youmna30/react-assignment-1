import React from 'react'

const About = () => {
  return (
    <div className='about bg-default text-white '>
      <h2 className='text-center fw-bolder fs-1 mb-3'>ABOUT COMPONENT</h2>
      <div className='d-flex justify-content-center align-items-center mb-3'>
        <div className="line bg-white me-3"></div>
        <i className="fa-solid fa-star"></i>
        <div className="line bg-white ms-3"></div>

      </div>
      <div className="container">
        <div className="row">
        <div className="col-md-6 ps-md-5">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.


            </p>
        </div>
        <div className="col-md-6 pe-5">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.


            </p>
        </div>
      </div>
      </div>
    </div>
  )
}

export default About