import { Container, Row, Col, Form, Button, Image } from "react-bootstrap";
import { FaMapMarkerAlt, FaPhone, FaPaperPlane, FaGlobe } from "react-icons/fa";
import "./contact.css"
function Contact(){
    return(
        <>
     <section className="contact-section">
      <Container className="fx">
        <h2 className="text-center mb-5">Contact</h2>
        <Row className="text-center">
          <Col md={3} sm={6} className="contact-box">
            <div className="icon-circle">
              <FaMapMarkerAlt />
            </div>
            <p>
              <strong>Address:</strong> Tirur , Malappuram , Kerala , 676105
            </p>
          </Col>
          <Col md={3} sm={6} className="contact-box">
            <div className="icon-circle">
              <FaPhone />
            </div>
            <p>
              <strong>Phone:</strong> <a href="tel:+1235235598">+91 1234567890</a>
            </p>
          </Col>
          <Col md={3} sm={6} className="contact-box">
            <div className="icon-circle">
              <FaPaperPlane />
            </div>
            <p>
              <strong>Email:</strong> <a href="mailto:info@yoursite.com">info@yoursite.com</a>
            </p>
          </Col>
          <Col md={3} sm={6} className="contact-box">
            <div className="icon-circle">
              <FaGlobe />
            </div>
            <p>
              <strong>Website:</strong> <a href="https://yoursite.com">yoursite.com</a>
            </p>
          </Col>
        </Row>
      </Container>
    </section>
     <section className="contact-form-section align-items-center">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="mb-4">Contact Us</h2>
            <Form>
              <Row>
                <Col sm={6}>
                  <Form.Group className="mb-4">
                    <Form.Label className="custom-label">Full Name</Form.Label>
                    <Form.Control type="text" placeholder="Name" />
                  </Form.Group>
                </Col>
                <Col sm={6}>
                  <Form.Group className="mb-4">
                    <Form.Label className="custom-label">Email Address</Form.Label>
                    <Form.Control type="email" placeholder="Email" />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-4">
                <Form.Label className="custom-label">Subject</Form.Label>
                <Form.Control type="text" placeholder="Subject" />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="custom-label">Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Message" />
              </Form.Group>

              <Button className="submit-btn" type="submit">
                Send Message
              </Button>
            </Form>
          </Col>
          {/* <Col md={6}>
            <Image
              src="./image/img.png"
              alt="Contact with Pet"
              className="contact-img"
            />
          </Col> */}
        </Row>
      </Container>
    </section>
  </>
    );
};
export default Contact;