import React from 'react'
import Header from '../components/Header'
import { Card } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { faCartPlus } from '@fortawesome/free-solid-svg-icons/faCartPlus'


function Wishlist() {
  return (
    <>
    <Header/>
    <div className='container py-5'>
      {/* {wishlist with content} */}
      <div className="row my-5">
      <div className="col-md-3 mb-2">
            
        <Card style={{ width: '18rem' }}>
      <Card.Img height={'250px'} variant="top" src="https://www.reneecosmetics.in/cdn/shop/files/Volumax-Mascara_Listing-PI_01.jpg?v=1742483402" />
      <Card.Body className='text-center'>
        <Card.Title>Card Title</Card.Title>
        <div className="d-flex my-1 justify-content-evenly">
          <button className="btn text-danger fs-4"><FontAwesomeIcon icon={faHeartCircleXmark} /></button>
          <button className="btn text-success fs-4"><FontAwesomeIcon icon={faCartPlus} /></button>

        </div>
      </Card.Body>
    </Card>
          </div>
      </div>
    </div>
    </>
  )
}

export default Wishlist