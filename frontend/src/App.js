import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap-icons/font/bootstrap-icons.css";
import Header from './component/Header';
import{BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Footer from './component/Footer';
import Home from './page/Home';
import Login from './page/Login';
import SignUp from './page/Signup';
import AddPet from './Admin/Addpet';
import { ToastContainer } from 'react-toastify';
import Adopt from './page/Adopt';
import AddProduct from './Admin/Addproduct';
import ListProduct from './Admin/Listproduct';
import EditProduct from './Admin/EditProduct';
import ListUsers from './Admin/ListUsers';
import Edituser from './Admin/Editusers';
import Products from './page/Products';
import Cart from './page/Cart';
import Pets from './page/Pets';
import Contact from './page/Contact';
import Checkout from './page/Checkout';
import Dashboard from './Admin/Dashboard';
import ListOrders from './Admin/ListOrders';
import ListPets from './Admin/ListPets';

const App = () =>{
    return(
        <>
        <Router>
           <Header/>
            <ToastContainer autoClose={1500} position={'top-right'}/>
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/login' element={<Login/>}/>
                <Route path='/signup' element={<SignUp/>}/>
                <Route path='/addpet' element={<AddPet/>}/>
                <Route path='/submit/:id' element={<Adopt/>}/>
                <Route path='/pets' element={<Pets/>}/>
                <Route path='/products' element={<Products/>}/>
                <Route path='/cart' element={<Cart/>}/>
                <Route path='/addproduct' element={<AddProduct/>}/>
                <Route path='/listproduct' element={<ListProduct/>}/>
                <Route path='/admin/edit-product/:id' element={<EditProduct/>}/>
                <Route path='/listusers' element={<ListUsers/>}/>
                <Route path='/admin/edit-user/:id' element={<Edituser/>}/>
                <Route path='/contact' element={<Contact/>}/>
                <Route path='/checkout' element={<Checkout/>}/>
                <Route path='/dashboard' element={<Dashboard/>}/>
                <Route path='/listorders' element={<ListOrders/>}/>
                <Route path='/listpets' element={<ListPets/>}/>
            </Routes>
            <Footer/>
        </Router>
        </>
    )
}
export default App