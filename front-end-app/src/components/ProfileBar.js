import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { FaBell } from 'react-icons/fa';
import { FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // For React Router v6

 // For bell icon

function ProfileBar() {

  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear user-related data (e.g., auth token)
    localStorage.removeItem('authToken'); // or sessionStorage if used
    // Redirect to home page
    navigate('/');
  };
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary position-fixed top-0 w-100 py-3 shadow-sm" style={{ zIndex: 1040 }}>
        <Container className="mx-5" fluid>
          {/* App Logo */}
          <Navbar.Brand href="#" className="fw-bold fs-4">
            <img
              src="https://img.freepik.com/free-psd/3d-icon-social-media-app_23-2150049601.jpg?t=st=1734269438~exp=1734273038~hmac=0d34bf444cca1690429c5024f16beb8ad6303f1d20513142d2ff79229793093d&w=740" // Replace with your logo path
              alt="App Logo"
              style={{ height: '40px', marginRight: '10px' }}
            />
          <span style={{ color: '#00BFFF' }}>DigiHire</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll" className="justify-content-end">
            <Nav className="d-flex align-items-center">
              {/* Bell Notification */}
              <Nav.Link href="#notifications" className="me-3 position-relative">
                <FaBell size={20} />
                {/* Notification Badge */}
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: '0.7rem' }}
                >
                  3
                </span>
              </Nav.Link>

              {/* Profile Picture */}
              <Nav.Link href="#profile" className="me-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-richtext-image/10-profile-picture-ideas-to-make-you-stand-out.jpg " // Replace with your profile picture path
                  alt="Profile"
                  className="rounded-circle"
                  style={{ height: '40px', width: '40px', objectFit: 'cover' }}
                />
              </Nav.Link>

              {/* Logout Button */}
              <Button variant="outline-danger" className="rounded-pill" onClick={handleLogout}>
      <FaSignOutAlt className="mr-2" />
      Logout
    </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Add spacing below the profile bar */}
      <div style={{ marginTop: '80px' }}></div>
    </>
  );
}

export default ProfileBar;
