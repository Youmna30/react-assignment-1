import React from 'react'
import "./contact.css"
const Contact = () => {
  return (
    <div className='container contact'>
      <div className="header text-center">
        <h2 className='text-center fw-bolder fs-1 mb-3'>CONTACT SECTION</h2>
        <div className='header-line d-flex justify-content-center align-items-center mb-3'>
          <div className="line me-3"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line ms-3"></div>

        </div>
      </div>

      <form className='w-50 w-sm-100 mx-auto mt-5'>
        <div className="row mb-4">
          <div className="w-100">
            <input type="text" className="form-control py-3 border-0 border-bottom"  placeholder='userName'/>
          </div>
        </div>
        <div className="row mb-4">
          <div className="w-100">
            <input type="text" className="form-control py-3 border-0 border-bottom"  placeholder='userAge'/>
          </div>
        </div>
        <div className="row mb-4">
          <div className="w-100">
            <input type="text" className="form-control py-3 border-0 border-bottom"  placeholder='userEmail'/>
          </div>
        </div>
        <div className="row mb-3">
          <div className="w-100">
            <input type="text" className="form-control py-3 border-0 border-bottom"  placeholder='userPassword'/>
          </div>
        </div>
        
        <button type="submit" className="btn btn-primary mt-2">Send Message</button>
      </form>

    </div>
  )
}

export default Contact