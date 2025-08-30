import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import * as formik from "formik";
import * as yup from "yup";
import "./Login.css";
import { useDispatch } from "react-redux";
import { userLoginThunk } from "../redux/authSlice";
import useToastAndNavigate from "../hooks/useToastAndNavigate";

function Login() {
  const { Formik } = formik;
  const dispatch = useDispatch();
  const toastAndNavigate = useToastAndNavigate();

  const schema = yup.object().shape({
    email: yup.string().email("Invalid email format").required("Email is required"),
    password: yup.string().required("Password is required"),
  });

  const handleLoginFormSubmit = async (values, { setSubmitting }) => {
    dispatch(userLoginThunk(values))
      .unwrap()
      .then((data) => toastAndNavigate(data.success, data.message, "/"))
      .catch((error) =>
        toastAndNavigate(false, error?.response?.data?.message || error.message)
      )
      .finally(() => setSubmitting(false));
  };
  return (
    <Container className="login-container">
      <Row className="mt-5 justify-content-center">
        <Col md={4}>
          <div className="login-box">
            <h2 className="text-center mb-4">Login</h2>

            <Formik
              validationSchema={schema}
              initialValues={{ email: "", password: "" }}
              onSubmit={handleLoginFormSubmit}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form noValidate onSubmit={handleSubmit}>
                  <Form.Group controlId="formEmail" className="mb-3">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter email"
                      value={values.email}
                      onChange={handleChange}
                      isValid={touched.email && !errors.email}
                      isInvalid={!!errors.email}
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.email}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group controlId="formPassword" className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Password"
                      value={values.password}
                      onChange={handleChange}
                      isValid={touched.password && !errors.password}
                      isInvalid={!!errors.password}
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.password}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Button type="submit" className="w-100">
                    Login
                  </Button>
                </Form>
              )}
            </Formik>

            <p className="mt-3 text-center">
              Don’t have an account? <Link to="/signup">Sign up</Link>
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
