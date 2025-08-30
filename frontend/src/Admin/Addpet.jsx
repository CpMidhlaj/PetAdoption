import { Col, Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import * as formik from "formik";
import * as yup from "yup";
import {useDispatch} from "react-redux"
import useToastAndNavigate from "../hooks/useToastAndNavigate";
import { addPetThunk } from "../redux/petSlice";
import "./Addpet.css"

function Addpet() {

  const dispatch = useDispatch();
  const toastAndNavigate = useToastAndNavigate();
  const { Formik } = formik;
  const schema = yup.object().shape({
    petName: yup.string().required('Enter Full Pet Name'),
    species: yup.string().required('Select Species'),
    breed: yup.string().required('Enter Breed'),
    age: yup.string().required(),
    gender: yup.string().required(),
    petDescription: yup.string().required(),
    petPhoto: yup.string().required(),
  });
   const handleAddPet = async(pet)=>{

      dispatch(addPetThunk(pet))
    .unwrap()
    .then((data) => toastAndNavigate(data.success,data.message, '/'))
    .catch((err)=> toastAndNavigate(false, err.message))

       
    }
 
  return (
    <>
    <div className="page-container">

    <Container className="fx  content-wrapper">
      <Row className="mt-5 justify-content-center">
        <Col md={4}>
          <div className="login-box">
            <h2 className="text-center mb-4" style={{color:"#00bd56"}}>ADD PET</h2>
            <Formik
              validationSchema={schema}
              onSubmit={handleAddPet}
              initialValues={{
                petName: "",
                species: "",
                breed: "",
                age: "",
                gender: "",
                petDescription: "",
                petPhoto: "",
                status:"available",
              }}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form noValidate onSubmit={handleSubmit}>
                  <Row>
                    <Form.Group as={Col} controlId="validationFormik01">
                      <Form.Label>Pet Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="petName"
                        value={values.petName}
                        onChange={handleChange}
                        isValid={touched.petName && !errors.petName}
                        isInvalid={!!errors.petName}
                      />

                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                      <Form.Control.Feedback>
                        {errors.petName}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                  <Row>
                    <Form.Group as={Col} controlId="validationFormik02">
                      <Form.Label>Species</Form.Label>
                      <Form.Control
                        as="select"
                        name="species"
                        value={values.species}
                        onChange={handleChange}
                        isValid={touched.species && !errors.species}
                        isInvalid={!!errors.species}
                      >
                    <option value="">Select species</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Bird">Bird</option>
                    <option value="Other">Other</option>
                      </Form.Control>

                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                      <Form.Control.Feedback>
                        {errors.species}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                  <Row>
                    <Form.Group as={Col} controlId="breed">
                      <Form.Label>Breed</Form.Label>
                      <Form.Control
                        type="breed"
                        name="breed"
                        value={values.breed}
                        onChange={handleChange}
                        isInvalid={!!errors.breed}
                        isValid={touched.breed && !errors.breed}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.breed}
                      </Form.Control.Feedback>
                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                    </Form.Group>
                    </Row>
                    <Row>
                   <Form.Group controlId="age" className="mb-3">
                  <Form.Label>Age</Form.Label>
                  <Form.Control
                    type="number"
                    name="age"
                    placeholder="Enter Age"
                    onChange={handleChange}
                    min="1"
                    max="10 "
                    required
                  />
                </Form.Group>
                    </Row>
                    <Row>
                    <Form.Group controlId="genderGroup" className="mb-3">
                  <Form.Label>Gender</Form.Label>
                  <div>
                    <Form.Check
                      inline
                      type="radio"
                      label="Male"
                      name="gender"
                      id="Male"
                      value="Male"
                      onChange={handleChange}
                      required
                    />
                    <Form.Check
                      inline
                      type="radio"
                      label="Female"
                      id="Female"
                      name="gender"
                      value="Female"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </Form.Group>
                    </Row>
                    <Row>
                      <Form.Group as={Col} controlId="discription">
                      <Form.Label>Discripton</Form.Label>
                      <Form.Control
                        type="text"
                        name="petDescription"
                        value={values.petDescription}
                        onChange={handleChange}
                        isValid={touched.petDescription && !errors.petDescription}
                        isInvalid={!!errors.petDescription}
                      />

                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                      <Form.Control.Feedback>
                        {errors.petDescription}
                      </Form.Control.Feedback>
                    </Form.Group>
                    </Row>
                    <Row>
                        <Form.Group as={Col} controlId="PetPhoto">
                      <Form.Label>Pet Photo</Form.Label>
                      <Form.Control
                        type="text"
                        name="petPhoto"
                        value={values.petPhoto}
                        onChange={handleChange}
                        isValid={touched.petPhoto && !errors.petPhoto}
                        isInvalid={!!errors.petPhoto}
                      />

                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                      <Form.Control.Feedback>
                        {errors.petPhoto}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                  <div>
                    <Button type="submit" className="w-100 mt-3" style={{backgroundColor:"#00bd56"}}>
                      ADD
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </Col>
      </Row>
    </Container>
    </div>
    </>

  );
}
export default Addpet;
