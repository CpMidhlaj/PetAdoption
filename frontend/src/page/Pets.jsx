import { Button, Card, Col, Container, Row } from "react-bootstrap"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
function Pets(){
       const {pets} = useSelector((state)=> state.petData)
    return (
      <>
        <Container className="tp">
          <Row className="mt-5">
            {pets &&
              pets.map((pet) => (
                <Col md={4} key={pet._id}>
                  <Card>
                    <div>
                      <Link to={`/petdetails/${pet._id}`}>
                        <Card.Img variant="top" src={pet.petPhoto} />
                      </Link>
                    </div>
                    <Card.Body>
                      <Card.Title>{pet.petName}</Card.Title>
                      <Card.Text>{pet.breed}</Card.Text>
                      <h2>{pet.petDescription}</h2>
                      {pet && pet.status === "available"? (<Button variant="primary" as={Link} to={`/submit/${pet._id}`}>ADOPT</Button>)
                      :(<Button variant="primary" as={Link} >SOLD</Button>)}
                    </Card.Body>
                  </Card>
                </Col>
              ))}
          </Row>
        </Container>
      </>
    );
} 
export default Pets