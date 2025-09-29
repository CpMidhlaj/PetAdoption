import { Button, Carousel, Image } from "react-bootstrap"
import { Link } from "react-router-dom"
import "./Homecarosal.css"


function HomeCarosal(){
    return(
        <>
        <Carousel>
      <Carousel.Item >
       <Image src="./image/bg_1.jpg"  style={{opacity:'.9'}}/>
        <Carousel.Caption className="cptn">
          <p className="fade-text">Open your heart and home to a friend for life.</p>
          <h1 className="fade-text">Do you think about adopting a pet?</h1>
          <Button className="btn fade-text" as={Link} to='/pets'>FIND OUT NOW</Button>
        </Carousel.Caption>
      </Carousel.Item>
      {/* <Carousel.Item interval={2000}>
        <Image  src="./image/bg_2.jpg"/>
        <Carousel.Caption className="cptn" >
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item> */}
    </Carousel>
        </>
    )
}
export default HomeCarosal