import { Container, Col, Row } from "react-bootstrap";
import "./Footer.css"
function Footer(){
    return(
        <>
      <footer className="footer py-5">
      <Container>
        <Row>
          {/* Petsitting */}
          <Col md={3} sm={6} className="mb-4">
            <h5 className="footer-title">ABOUT US</h5>
            <p>
      Welcome to <strong>Happy Paws Adoption Center</strong>, where every pet deserves a loving home. Founded by a group of passionate animal lovers, we have been dedicated to rescuing, rehabilitating, and rehoming abandoned and neglected animals since 2010.
    </p>
    
            <div className="social-icons">
              <i className="fab fa-twitter"></i>
              <i className="fab fa-facebook-f"></i>
              <i className="fab fa-instagram"></i>
            </div>
          </Col>

          {/* Latest News */}
          <Col md={3} sm={6} className="mb-4">
            <h5 className="footer-title">Latest News</h5>
            <div className="news-item d-flex mb-3">
              {/* <img
                src="https://via.placeholder.com/60"
                alt="News"
                className="me-2"
              /> */}
              <div>
                <p>Even the all-powerful Pointing has no control about</p>
                <small>April 7, 2020 &nbsp; Admin &nbsp; 19</small>
              </div>
            </div>
            <div className="news-item d-flex">
              {/* <img
                src="https://via.placeholder.com/60"
                alt="News"
                className="me-2"
              /> */}
              <div>
                <p>Even the all-powerful Pointing has no control about</p>
                <small>April 7, 2020 &nbsp; Admin &nbsp; 19</small>
              </div>
            </div>
          </Col>

          {/* Quick Links */}
          <Col md={3} sm={6} className="mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="list-unstyled">
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Works</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </Col>

          {/* Have a Questions */}
          <Col md={3} sm={6}>
            <h5 className="footer-title">Have a Questions?</h5>
            <ul className="list-unstyled contact-info">
              <li><i className="fas fa-map-marker-alt"></i> 203 Fake St. Mountain View, San Francisco, California, USA</li>
              <li><i className="fas fa-phone"></i> +91 1234567890</li>
              <li><i className="fas fa-paper-plane"></i> petme@gmail.com</li>
            </ul>
          </Col>
        </Row>
        <Row className="pt-4 mt-3 border-top">
          <Col className="text-center">
            <small>
              Copyright ©2025 All rights reserved 
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
        </>
    )
}
export default Footer