import { Col, Container, Row } from "react-bootstrap"
import SummaryCards from "./SummaryCards"

function Dashboard(){
    return(
        <>
        <Container fluid className="p-4">
        <h2 className="mb-4">Admin Dashboard</h2>
            <Row>
                <Col>
                <SummaryCards/>
                </Col>
            </Row>
        </Container>
        </>
    )
}
export default Dashboard