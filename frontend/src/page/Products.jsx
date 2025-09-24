import { Col, Container , Row ,Card,Button} from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/productSlice";
import {Link} from "react-router-dom"
import "./products.css"


function Products(){
    const {products} = useSelector((state)=> state.productData)
   const dispatch = useDispatch();

    const handleAddToCart =(product)=>{
      dispatch(addToCart(product))
    }
    return (
      <>
        <Container className="tp">
          <Row className="mt-5">
            {products && products.map(product=>
            (
            <Col md={4} key={product._id}>
            <Card  className="product-card">
              <div  className="product-img-wrapper">
                <Link to={`/productdetails/${product._id}`}>
                <Card.Img variant="top" src={product.productPhoto} />
                </Link>
              </div>
              <Card.Body>
                <Card.Title>{product.productName}</Card.Title>
                <Card.Text>
                {product.productDiscription}
                </Card.Text>
                <h2>{product.productPrice}</h2>
                <Button as={Link} to='/checkout'>BUY</Button>
                <Button variant="primary" className="b" onClick={()=>{handleAddToCart(product)}} >ADD TO CART</Button>
              </Card.Body>
            </Card>
            </Col>
            ))}
          </Row>
        </Container>
      </>
    );
}
export default Products
