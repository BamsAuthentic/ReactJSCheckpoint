import React from 'react';
import { Container, Nav, Navbar, Card, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
    return (
        <>
            <div className="App">
                <Navbar bg="light" expand="lg">
                    <Navbar.Brand href="#home">My App</Navbar.Brand>
                    <Nav className="me-auto">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#features">Fonctionnalities</Nav.Link>
                    </Nav>
                </Navbar>

                <h1 style={{ textAlign: 'center' }}>Welcome</h1>

                <Container>
                    <Row>
                        <Col>
                            <Card>
                                <Card.Body>
                                    <Card.Title>Card 1</Card.Title>
                                    <Card.Text>
                                        Casamance.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col>
                            <Card>
                                <Card.Body>
                                    <Card.Title>Cards 2</Card.Title>
                                    <Card.Text>
                                        Saint Louis.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col>
                            <Card>
                                <Card.Body>
                                    <Card.Title>Cards 3</Card.Title>
                                    <Card.Text>
                                        Dakar.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    );
};

export default App;