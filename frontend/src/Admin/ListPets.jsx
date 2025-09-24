import { Button, Col, Container, Image, Modal, Row, Table } from "react-bootstrap"
import { FaEdit } from "react-icons/fa"
import { MdDelete } from "react-icons/md"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import useToastAndNavigate from "../hooks/useToastAndNavigate"
import { useState } from "react"
import { deletePetThunk } from "../redux/petSlice"

function ListPets() {
     const dispatch = useDispatch();
    const { pets } = useSelector((state) => state.petData);
    const toastAndNavigate = useToastAndNavigate();
    const [show, setShow] = useState(false);
    const [deletePetID,setDeletePetID] = useState(null);

    const handlePetDelete = () => {

        dispatch(deletePetThunk(deletePetID))
            .unwrap()
            .then((data) => toastAndNavigate(data.success, data.message, '/listproduct'))
            .catch((error) => toastAndNavigate(false, error?.responce?.data?.message || error.message))
        setShow(false);
    }
     const handleClose = () => setShow(false);

     const handlePetDeleteModal = (petID)=>{
      setDeletePetID(petID);
      setShow(true);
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
                                    <th>Pet Photo</th>
                                    <th>Pet Name</th>
                                    <th>pet Discription</th>
                                    <th>Pet breed</th>
                                    <th>Pet gender</th>
                                    <th>Pet species</th>
                                    <th>Pet age</th>
                                    <th>Edit</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pets && pets.map((pet, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <Image src={pet.petPhoto} alt="" width={50} />
                                        </td>
                                        <td>{pet.petName}</td>
                                        <td>{pet.petDescription}</td>
                                        <td>{pet.breed}</td>
                                        <td>{pet.gender}</td>
                                        <td>{pet.species}</td>
                                        <td>{pet.age}</td>
                                        <td>
                                            <Link to={`/admin/edit-pet/${pet._id}`}><FaEdit /></Link></td>
                                        <td><Link onClick={() => handlePetDeleteModal(pet._id)}>
                                            <MdDelete />
                                        </Link></td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Col>
                </Row>
            </Container>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Delete Product</Modal.Title>
                </Modal.Header>
                <Modal.Body>Are you sure you want to delete this Product?</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="danger" onClick={handlePetDelete}>
                        Yes,Delete
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}
export default ListPets