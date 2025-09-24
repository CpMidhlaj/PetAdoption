import { Card, Row, Col, Container } from "react-bootstrap";
import { useSelector } from "react-redux";
import './Summarycards.css'
import { Link } from "react-router-dom";
function SummaryCards(){
    const {pets} = useSelector((state)=> state.petData);
    const {products} = useSelector((state)=> state.productData);

    const adoptedPets = pets?.filter( pet => pet.status === "adopted");
    const availablePets = pets?.filter( pet => pet.status === "available");
    return(
        <>
        <Container>
            <Row>
             <Col md={6}><Card className="cd" as={Link} to='/addpet'><h1>Add Pets</h1></Card></Col>
             <Col md={6}><Card className="cd" as={Link} to='/addproduct'><h1>Add Products</h1></Card></Col>
            </Row>
            <Row className="mt-5">
             <Col md={3}><Card className="cd" ><h2>Total Pets</h2><h1>{pets.length}</h1></Card></Col>
             <Col md={3}><Card className="cd" ><h2>Adopted pets</h2><h1>{adoptedPets.length}</h1></Card></Col>
             <Col md={3}><Card className="cd" ><h2>Available pets</h2><h1>{availablePets.length}</h1></Card></Col>
             <Col md={3}><Card className="cd" ><h2>Total Product</h2><h1>{products.length}</h1></Card></Col>
            </Row>
            <Row className="mt-5"> 
            <Col md={4}><Card className="cd" as={Link} to='/listpets'><h1>Pet List</h1></Card></Col>
            <Col md={4}><Card className="cd" as={Link} to='/listproduct'><h1>Product List</h1></Card></Col>
            <Col md={4}><Card className="cd" as={Link} to='/listorders'><h1>Order List</h1></Card></Col>
            </Row>
        </Container></>
    )
}
export default SummaryCards