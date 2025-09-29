import { Container, Row, Col } from "react-bootstrap";
import { FaHeart, FaDog, FaAward, FaHandsHelping } from "react-icons/fa";
import HomeCarosal from "../component/Homecarosal";
import "./home.css";
import CountUp from './CountUp'

function Home() {
  return (
    <>
      <HomeCarosal />
      <section className="services-section">
        <Container>
          <div className="text-center mb-5">
            <h2 className="services-title">Our Services</h2>
            <p className="services-subtitle">
              We have following services for help animals.
            </p>
            <div className="orange-line"></div>
          </div>
          <Row className="text-center">
            <Col md={3} sm={6} className="service-box">
              <FaHeart className="service-icon" />
              <h5>Adoption</h5>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
                sit amet ultricies dui.
              </p>
            </Col>
            <Col md={3} sm={6} className="service-box">
              <FaDog className="service-icon" />
              <h5>Dog walking</h5>
              <p>
                Phasellus eget consectetur odio. Donec aliquam ac felis vel
                fermentum.
              </p>
            </Col>
            <Col md={3} sm={6} className="service-box">
              <FaAward className="service-icon" />
              <h5>Dog training</h5>
              <p>
                Vestibulum ullamcorper nulla sapien, ac pulvinar elit ultrices
                quis.
              </p>
            </Col>
            <Col md={3} sm={6} className="service-box">
              <FaHandsHelping className="service-icon" />
              <h5>Volunteer</h5>
              <p>
                Aenean sapien lectus, viverra ut auctor quis, tempus eget erat.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
      <section className="bg">
        <div className="stats-container">
          <div className="stats-row">
            <div className="stat-item">
              <div className="stat-number"><CountUp from={0} to={50} separator="," direction="up" duration={1} className="count-up-text"/></div>
              <div className="stat-label">Customer</div>
            </div>
            <div className="stat-item">
              <div className="stat-number"><CountUp from={0} to={10} separator="," direction="up" duration={1} className="count-up-text"/></div>
              <div className="stat-label">Professionals</div>
            </div>
            <div className="stat-item">
              <div className="stat-number"><CountUp from={0} to={100} separator="," direction="up" duration={1} className="count-up-text"/>+</div>
              <div className="stat-label">Products</div>
            </div>
            <div className="stat-item">
              <div className="stat-number"><CountUp from={0} to={100} separator="," direction="up" duration={1} className="count-up-text"/></div>
              <div className="stat-label">Pets Hosted</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Home;
