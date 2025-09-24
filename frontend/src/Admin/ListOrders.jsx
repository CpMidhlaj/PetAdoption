import { Col, Container, Form, Row, Table } from "react-bootstrap"
import { MdDelete } from "react-icons/md"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { updateOrderStatusThunk } from "../redux/orderSlice"
import useToastAndNavigate from "../hooks/useToastAndNavigate"

function ListOrders(){
    const {orders} = useSelector((state)=>state.orderData)
    const dispatch = useDispatch();
    const toastAndNavigate = useToastAndNavigate();

    const handleUpdateStatus = (_id,status)=>{
       console.log("handleUpdateStatus called with----->:", { _id, status });
        dispatch(updateOrderStatusThunk({ _id, status }))
        .unwrap()
        .then((data) => toastAndNavigate(data.success,data.message, '/listorders'))
        .catch((err)=> toastAndNavigate(false, err.message))
    }
    return (
      <>
        <Container>
          <Row className="mt-xl-5">
            <Col className="tp">
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>id</th>
                    <th>Order ID</th>
                    <th>quantity</th>
                    <th>Total Price</th>
                    <th>status</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {orders &&
                    orders.map((order, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{order._id}</td>
                        <td>{order.totalQuantity}</td>
                        <td>{order.totalAmount}</td>
                        <td>
                          <Form.Select value={order.status} onChange={(event) => handleUpdateStatus(order._id, event.target.value)}>
                            <option value="Pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </Form.Select>
                        </td>
                        <td>
                          <Link>
                            <MdDelete />
                          </Link>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </Table>
            </Col>
          </Row>
        </Container>
      </>
    );
}
export default ListOrders 