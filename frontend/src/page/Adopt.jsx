import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import * as formik from "formik";
import * as yup from "yup";
import { Container } from "react-bootstrap";
import "./Adopt.css";
import { useDispatch, useSelector } from "react-redux";
import { submitAdoptionThunk } from "../redux/adoptionSlice";
import useToastAndNavigate from "../hooks/useToastAndNavigate";
import { updatePetStatusThunk } from "../redux/petSlice";
import { useParams } from "react-router-dom";

function Adopt() {
  const { Formik } = formik;
  const {id} = useParams();
   const {pets} = useSelector((state)=> state.petData);
      const pet = pets.find((pr)=> pr._id === id)

  const schema = yup.object().shape({
    fullName: yup.string().required(),
    email: yup.string().required(),
    phone: yup.string().required(),
    petName: yup.string().required(),
    address: yup.string().required(),
    reason: yup.string().required() 
  });

  const dispatch = useDispatch();
  const toastAndNavigate = useToastAndNavigate();

const handleFormSubmit = async(formData)=>{

  await dispatch(submitAdoptionThunk(formData))
     .unwrap()
     await dispatch(updatePetStatusThunk(formData.petId))
       .unwrap()
       .then((data) =>  toastAndNavigate(data.success, data.message, "/"))
       .catch((err)=> toastAndNavigate(false, err.message))
    }

  return (
    <>
      <Container className="cnr" fluid>
        <Row className="mt-5 justify-content-center r1">
          {pet?(
          <Col md={6}>
            <div className="frd text-center">
              <h2>Did you Like Pets?</h2>
              <Formik
                validationSchema={schema}
                onSubmit={handleFormSubmit}
                initialValues={{
                  fullName: "",
                  email: "",
                  phone: "",
                  address: "",
                  petName: pet ? pet.petName : "",
                  reason: "",
                  petId:id || "",
                }}
              >
                {({ handleSubmit, handleChange, values, touched, errors }) => (
                  <Form noValidate onSubmit={handleSubmit}>
                    <Row className="mb-3">
                      <Form.Group
                        as={Col}
                        md="4"
                        controlId="validationFormik01"
                      >
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="fullName"
                          value={values.fullName}
                          onChange={handleChange}
                          isValid={touched.fullName && !errors.fullName}
                        />
                        <Form.Control.Feedback>
                          Looks good!
                        </Form.Control.Feedback>
                      </Form.Group>
                      <Form.Group
                        as={Col}
                        md="4"
                        controlId="validationFormik02"
                      >
                        <Form.Label>email</Form.Label>
                        <Form.Control
                          type="text"
                          name="email"
                          value={values.email}
                          onChange={handleChange}
                          isValid={touched.email && !errors.email}
                        />

                        <Form.Control.Feedback>
                          Looks good!
                        </Form.Control.Feedback>
                      </Form.Group>
                      <Form.Group
                        as={Col}
                        md="4"
                        controlId="validationFormikphone"
                      >
                        <Form.Label>phone</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="phone"
                          aria-describedby="inputGroupPrepend"
                          name="phone"
                          value={values.phone}
                          onChange={handleChange}
                          isInvalid={!!errors.phone}
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.phone}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Row>
                    <Row className="mb-3">
                      <Form.Group
                        as={Col}
                        md="12"
                        controlId="validationFormik04"
                      >
                        <Form.Label>address</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="address"
                          name="address"
                          value={values.address}
                          onChange={handleChange}
                          isInvalid={!!errors.address}
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.address}
                        </Form.Control.Feedback>
                      </Form.Group>
                      </Row>
                      <Row>
                       <Form.Group
                        as={Col}
                        md="6"
                        controlId="validationFormik03"
                      >
                        <Form.Label>Pet Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="petName"
                          name="petName"
                          value={values.petName}
                           readOnly
                          isInvalid={!!errors.petName}
                        />

                        <Form.Control.Feedback type="invalid">
                          {errors.petName}
                        </Form.Control.Feedback>
                      </Form.Group>
                      <Form.Group
                        as={Col}
                        md="6"
                        controlId="validationFormik05"
                      >
                        <Form.Label>reason</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="reason"
                          name="reason"
                          value={values.reason}
                          onChange={handleChange}
                          isInvalid={!!errors.reason}
                        />

                        <Form.Control.Feedback type="invalid">
                          {errors.reason}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Row>
                    <Button type="submit" className="w-100 mt-3">
                      Submit form
                    </Button>
                  </Form>
                )}
              </Formik>
            </div>
          </Col>
          ): (
             <p className="text-center mt-5">Loading pet info...</p>
           )}
        </Row>
      </Container>
    </>
  );
}
export default Adopt;
