import React, { useEffect } from 'react'
import Header from "../components/Header"
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getAllProducts } from '../redux/slices/productSlice'

function Home() {
  const dispatch = useDispatch()
  const{loading,allProducts,error} = useSelector(state=>state.productReducer)
  // console.log(allProducts);
  
  useEffect(()=>{
    dispatch(getAllProducts())
  },[])
  return (
    <>
      <Header/>
      <div className='container py-5 '>
        {
          loading?
          <div className='text-center my-5 fw-bolder fs-5'><img width="80px" src="https://media.istockphoto.com/id/1175445019/vector/loading-sign-icon-vector-symbol-of-download-and-upload-and-waiting-green-color-recycling.jpg?s=612x612&w=0&k=20&c=qLqlaoBeJHh7xXkG0_nttTtAGf8AhqZPJPgjFFMFVMU=" alt="loading" />Loading</div>
          :
          <div className="row my-5">
         {  
          allProducts?.length>0?
          allProducts?.map(product=>(
          <div key={product?.id} className="col-md-3 mb-2">
            
           <Card style={{ width: '18rem' }}>
      <Card.Img height={'250px'} variant="top" src ={product?.thumbnail} />
      <Card.Body className='text-center'>
        <Card.Title>{product?.title}</Card.Title>
        <Link to={`/products/${product?.id}/view`} className='btn btn-success'>View More</Link>
      </Card.Body>
    </Card>
          </div>
          ))
          :
          <p className='fs-5 fw-bold my-5'>Products Not Found!!!</p>
          }
          </div>
        }
        </div>
     
      </>
  )
}

export default Home