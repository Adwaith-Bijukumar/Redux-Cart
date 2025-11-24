import React from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'

function Cart() {
  return (
    <>
    <Header/>
    <div className='container py-5'>
      <div className="my-5">
        <h1 className="text-warning fw-bold">Cart Summary</h1>
        <div className="row mt-5">
          <div className="col-md-8 border rounded p-5">
           <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Image</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>...</th>
              </tr>
            </thead>
            <tbody className='text-center'>
              <tr>
                <td>1</td>
                <td>title</td>
                <td><img width={'60px'} height={'60px'} src="https://www.reneecosmetics.in/cdn/shop/files/Volumax-Mascara_Listing-PI_01.jpg?v=1742483402" alt="product" /></td>
                <td><div className="d-flex">
                  <button style={{width:'20px'}} className="btn fs-3 fw-bold  shadow-none border-0">-</button>
                   <input style={{width:'20px'}} value={10} type="text" className='form-control text-center' readOnly />
                  <button style={{width:'20px'}} className="btn fs-4 fw-bold shadow-none border-0">+</button>

                  </div>
                  </td>
                <td>$ 200</td>
                <td><button className="btn btn-light shadow-none border-0"><FontAwesomeIcon icon={faTrash} className='text-danger'/></button></td>
              </tr>
            </tbody>
           </table>
          </div>
          <div className="col-md-4">
            <div className="border rounded p-5">
              <h3 className="f--bold">Total Amount : <span className='text-danger'>$19.99</span></h3>
              <hr />
              <div className="d-grid mt-2">
                <button className="btn btn-success">CHECK OUT</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Cart