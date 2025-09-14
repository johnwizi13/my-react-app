import React from 'react';
import { Container, Navbar, Nav, Card, Row, Col, Form, Button } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="secondary" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">Mon App React</Navbar.Brand>

            {/* Nav centré avec espace entre les liens */}
            <Nav className="mx-auto" style={{ gap: "2rem" }}>
              <Nav.Link href="#">Accueil</Nav.Link>
              <Nav.Link href="#">À propos</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>

            {/* Barre de recherche */}
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Recherche"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-light">Rechercher</Button>
            </Form>
          </Container>
        </Navbar>

        {/* Titre */}
        <Container className="my-4">
          <h1 className="text-center">Bienvenue sur mon projet React</h1>
        </Container>

        {/* 3 cartes */}
        <Container>
          <Row>
            <Col md={4} className="mb-3">
              <Card>
                <Card.Body>
                  <Card.Title>Carte 1</Card.Title>
                  <Card.Text>Voici le contenu de la première carte.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card>
                <Card.Body>
                  <Card.Title>Carte 2</Card.Title>
                  <Card.Text>Voici le contenu de la deuxième carte.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card>
                <Card.Body>
                  <Card.Title>Carte 3</Card.Title>
                  <Card.Text>Voici le contenu de la troisième carte.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
