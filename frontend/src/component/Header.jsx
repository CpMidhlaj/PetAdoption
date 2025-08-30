
import { Container,  Nav, Navbar } from "react-bootstrap"
import "./Header.css"
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import useToastAndNavigate from "../hooks/useToastAndNavigate";
import { userLogoutThunk } from "../redux/authSlice";


function Header(){
  const {isAuthenticated} = useSelector((state)=> state.auth);
    const {cartItems} = useSelector((state)=> state.productData);
     const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const toastAndNavigate = useToastAndNavigate();

  const handleLogout = ()=>{
    // toast.success("Logout successfully")
    dispatch(userLogoutThunk())
    .unwrap()
    .then((data)=>  toastAndNavigate(data.success,data.message,'/login'))
    .catch((error) => toastAndNavigate(false,error?.response?.data?.message || error.message))
  }
  return(
    <>
  <Navbar collapseOnSelect expand="lg" className="header-bg" fixed="top">
      <Container fluid>
        <Navbar.Brand as={Link} to="/" className='logo'>paws</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/pets">Pets</Nav.Link>
            <Nav.Link as={Link} to="/products">Shope</Nav.Link>
          </Nav>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/cart"><i className="fa-solid fa-cart-shopping"></i><span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{cartItems.length}<span className="visually-hidden">unread messages</span></span></Nav.Link>
            <Nav.Link as={Link} to="/login">
            {isAuthenticated ? <button onClick={handleLogout} className="btl">Logout</button>
             : <button className="btl"><i className="fa-regular fa-user"></i>Login</button>}
            </Nav.Link>
            {user && user.role === "admin" && (
                <Nav.Link as={Link} to="/dashboard" className="mt-2">
                   ADMIN
                 </Nav.Link>
                    )}
                 {user && user.role !== "admin" && (
                  <Nav.Link as={Link} to="/profile">
                      <span>
                     <i className="bi bi-person-circle fs-2"></i>
                         </span>
                </Nav.Link>
                )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}
export default Header