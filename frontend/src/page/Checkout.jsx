import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import * as yup from "yup";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import useToastAndNavigate from "../hooks/useToastAndNavigate";
import { buyProductsFromCartThunk } from "../redux/orderSlice";
import { clearCart } from "../redux/productSlice";




const Checkout = () => {

    const dispatch = useDispatch();
    const toastAndNavigate = useToastAndNavigate();
    const {cartItems} = useSelector(state => state.productData);

  const validationSchema = yup.object().shape({
    name: yup.string().required("Name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    address: yup.string().required("Address is required"),
    phone: yup
      .string()
      .matches(/^[0-9]{10}$/, "Enter valid 10-digit phone")
      .required("Phone is required"),
       paymentMethod: yup.string().required("Payment method is required"),
    upiId: yup.string().when("paymentMethod", {
      is: "upi",
      then: (schema) => schema.required("UPI ID is required"),
    }),
    cardNumber: yup.string().when("paymentMethod", {
      is: "card",
      then: (schema) =>
        schema
          .matches(/^[0-9]{16}$/, "Enter valid 16-digit card number")
          .required("Card number is required"),
     }),
  });

  const handleCheckout = async(values) => {
     const Customerdetails = values;
     const OrderItems = cartItems.map(item => ({
    productId: item._id,  
    quantity: item.quantity,
  }));
    const payload = {
      Customerdetails,
      OrderItems,
    }
    dispatch(buyProductsFromCartThunk(payload))
        .unwrap()
        .then((data) => {
          dispatch(clearCart());
          toastAndNavigate(data.success,data.message, '/')})
        .catch((err)=> toastAndNavigate(false, err.message))
  };

  return (
    <Container className="mt-5 pt-4 pb-5">
      <h2 className="text-center mb-4 text-success">Checkout</h2>
      <Row className="justify-content-center">
        {/* Billing Form */}
        <Col md={7}>
          <Card className="p-4 shadow-sm">
            <h5 className="mb-4">Billing Details</h5>
            <Formik
              initialValues={{ name: "", email: "", address: "", phone: "" , paymentMethod: "cod", upiId: "",cardNumber: "",}}
              validationSchema={validationSchema}
              onSubmit={handleCheckout}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form noValidate onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      isInvalid={touched.name && !!errors.name}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.name}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={values.email}
                      onChange={handleChange}
                      isInvalid={touched.email && !!errors.email}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.email}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      name="address"
                      value={values.address}
                      onChange={handleChange}
                      isInvalid={touched.address && !!errors.address}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.address}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control
                      type="text"
                      name="phone"
                      value={values.phone}
                      onChange={handleChange}
                      isInvalid={touched.phone && !!errors.phone}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.phone}
                    </Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Payment Method</Form.Label>
                      <Form.Check
                        type="radio"
                        label="Cash on Delivery"
                        name="paymentMethod"
                        value="cod"
                        onChange={handleChange}
                        checked={values.paymentMethod === "cod"}
                      />
                      <Form.Check
                        type="radio"
                        label="UPI"
                        name="paymentMethod"
                        value="upi"
                        onChange={handleChange}
                        checked={values.paymentMethod === "upi"}
                      />
                      {values.paymentMethod === "upi" && (
                        <Form.Control
                          className="mt-2"
                          type="text"
                          placeholder="Enter UPI ID"
                          name="upiId"
                          value={values.upiId}
                          onChange={handleChange}
                          isInvalid={touched.upiId && !!errors.upiId}
                        />
                      )}
                      <Form.Check
                        type="radio"
                        label="Card"
                        name="paymentMethod"
                        value="card"
                        onChange={handleChange}
                        checked={values.paymentMethod === "card"}
                      />
                      {values.paymentMethod === "card" && (
                        <Form.Control
                          className="mt-2"
                          type="text"
                          placeholder="Enter 16-digit card number"
                          name="cardNumber"
                          value={values.cardNumber}
                          onChange={handleChange}
                          isInvalid={touched.cardNumber && !!errors.cardNumber}
                        />
                      )}
                      <Form.Control.Feedback type="invalid">
                        {errors.upiId || errors.cardNumber}
                      </Form.Control.Feedback>
                      </Form.Group>

                  <Button
                    type="submit"
                    className="w-100 mt-2"
                    variant="success"
                  >
                    Place Order
                  </Button>
                </Form>
              )}
            </Formik>
          </Card>
        </Col>

        {/* Order Summary */}
        {/* <Col md={5} className="mt-4 mt-md-0">
          <Card className="p-4 shadow-sm">
            <h5 className="mb-4">Order Summary</h5>
            {orderSummary.items.map((item, index) => (
              <div key={index} className="d-flex justify-content-between mb-2">
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>₹{item.quantity * item.price}</span>
              </div>
            ))}
            <div className="d-flex justify-content-between border-top pt-2 mt-3">
              <strong>Shipping</strong>
              <span>₹{orderSummary.shipping}</span>
            </div>
            <div className="d-flex justify-content-between border-top pt-2 mt-2">
              <strong>Total</strong>
              <strong>₹{total}</strong>
            </div>
          </Card>
        </Col> */}
      </Row>
    </Container>
  );
};

export default Checkout;
