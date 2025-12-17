import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink } from 'react-router-dom'; 
import '../NavComp.css'; // Custom CSS for styling

function NavComp() {
  return (
    <Navbar expand="lg" className="navbar-custom position-fixed top-0 w-100 py-3 shadow-sm">
      <Container fluid>
        <Navbar.Brand href="#" className="fw-bold text-white fs-2">DigiHire</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0 navbar-links">
            <Nav.Link as={NavLink} to="/" exact activeClassName="active">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" exact activeClassName="active">
              About
            </Nav.Link>
            <Nav.Link as={NavLink} to="/services" exact activeClassName="active">
              Services
            </Nav.Link>
            <Nav.Link as={NavLink} to="/portfolio" exact activeClassName="active">
              Portfolio
            </Nav.Link>
            <NavDropdown title="More" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Blog</NavDropdown.Item>
              <NavDropdown.Item href="#action4">Contact</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">FAQs</NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link as={NavLink} to="/login" exact activeClassName="active">
              <Button variant="outline-light" className="me-3 rounded-pill">Sign In</Button>
            </Nav.Link>
            <Nav.Link as={NavLink} to="/signin" exact activeClassName="active">
              <Button variant="primary" className="rounded-pill">Sign Up</Button>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavComp;
