import React from 'react'
export default function Components() {
  return (
    <>
      <div className='container'>
        <h2 className='text-center mt-4 text-white'><span className='bg-black'>Form Page</span></h2>
        <form >
          <div className='mb-4'>
            <label className='text-info fw-bold' htmlFor="name">Full Name</label>
            <input type="text" className="form-control text-primary" placeholder='enter your name' />
          </div>

          <div className='mb-4'>
            <label className='text-info fw-bold' htmlFor="email">Email</label>
            <input type="email" className="form-control  text-primary" placeholder='enter your email' />
          </div>

          <div className='mb-4'>
            <label className='text-info fw-bold' htmlFor="subject">Subject</label>
            <input type="text" className="form-control  text-primary" placeholder='enter your subject' />
          </div>

          <div className='mb-4'>
            <label className='text-info fw-bold' htmlFor="section">Section</label>
            <input type="text" className="form-control  text-primary" placeholder='enter your section' />
          </div>

          <div className='mb-'>
            <label className='text-info fw-bold' htmlFor="Sap Id">Sap ID</label>
            <input type="text" className="form-control  text-primary" placeholder='enter your Sap id' />
          </div>

          <div>
            <label className='text-info fw-bold' htmlFor="Sap Id">Message</label>
            <textarea className="form-control  text-primary" placeholder='enter your message ' rows={4}></textarea>
            <button className="btn btn-primary w-100">Send Message</button>
          </div>
        </form>
      </div>

    </>
  )
}
