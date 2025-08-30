import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import * as formik from "formik";
import * as yup from "yup";
import { Container } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import useToastAndNavigate from "../hooks/useToastAndNavigate";
import { editUserThunk } from "../redux/userSlice";
import { useParams } from "react-router-dom";

function EditUser() {
  const dispatch = useDispatch();
  const toastAndNavigate = useToastAndNavigate();
    const {id} = useParams();
  const {users} = useSelector((state)=>state.userData);
  const user = users.find( (us)=>us._id === id);
  console.log(user);

if (!user) {
  return <div>Loading user data...</div>;
}
  const { Formik } = formik;

  const schema = yup.object().shape({
    fullName: yup.string().required("Full Name is required"),
    email: yup.string().required("Email is required"),
    password: yup.string().required("Password is required"),
  });

  const handleFormSubmit = async (value) => {
    dispatch(editUserThunk(value))
      .unwrap()
      .then((data) => toastAndNavigate(data.success, data.message, "/listusers"))
      .catch((error) =>
        toastAndNavigate(false, error?.responce?.data?.message || error.message)
      );
  };
  return (
    <Container className="fx">
      <Row className="mt-5 justify-content-center">
        <Col md={4}>
          <div className="login-box">
            <h2 className="text-center mb-4">EDIT USER</h2>
            <Formik
              enableReinitialize={true}
              validationSchema={schema}
              onSubmit={handleFormSubmit}
              initialValues={{
                _id:user._id,
                fullName: user.fullName,
                email: user.email,
                password:user.password || "",
                role: "user",
                status: "true",
               
              }}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form noValidate onSubmit={handleSubmit}>
                  <Row>
                    <Form.Group as={Col} controlId="validationFormik01">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="fullName"
                        value={values.fullName}
                        onChange={handleChange}
                        isValid={touched.fullName && !errors.fullName}
                        isInvalid={!!errors.fullName}
                      />

                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                      <Form.Control.Feedback>
                        {errors.fullName}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                  <Row>
                    <Form.Group as={Col} controlId="validationFormik02">
                      <Form.Label>email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        isValid={touched.email && !errors.email}
                        isInvalid={!!errors.email}
                      />

                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                      <Form.Control.Feedback>
                        {errors.email}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                  <Row>
                    <Form.Group as={Col} controlId="validationFormikUsername">
                      <Form.Label>password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        isInvalid={!!errors.password}
                        isValid={touched.password && !errors.password}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.password}
                      </Form.Control.Feedback>
                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                  <div>
                    <Button type="submit" className="w-100 mt-3">
                      UPDATE
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
export default EditUser;
