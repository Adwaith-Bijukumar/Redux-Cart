import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div style={{height:'80vh'}} className='d-flex justify-content-center align-items-center flex-column mt-5'>
      <img width={'20%'} src="https://www.scopycode.com/includes/images/blog/error_404.gif" alt="" />
      <h4>Look Like You're Lost</h4>
      <p>The page you are looking is not available</p>
      <Link to={'/'} className='btn btn-success'>BACK TO HOME</Link>
    </div>
  )
}

export default Pnf