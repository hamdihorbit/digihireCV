import React, { useState, useEffect } from 'react';
import { Button, Modal, Form, Table, Row, Col } from 'react-bootstrap';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Fetch users from the server
  const fetchUsers = () => {
    fetch('http://localhost:5000/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error('Error:', error));
  };

  // Fetch users on initial load
  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEdit = (id) => {
    const userToEdit = users.find((user) => user._id === id);
    setCurrentUser(userToEdit);
    setShowEditModal(true);
  };

  const handleCloseModal = () => {
    setShowEditModal(false);
    setCurrentUser(null);
  };

  const handleSubmitEdit = () => {
    const token = localStorage.getItem('authToken');
    const updatedUser = { ...currentUser };

    fetch(`http://localhost:5000/users/${currentUser._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedUser),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          fetchUsers();
          setShowEditModal(false);
        } else {
          console.error('Error updating user');
        }
      })
      .catch((error) => console.error('Error:', error));
  };

  // Handle delete
  const handleDelete = (id) => {
    const token = localStorage.getItem('authToken');
    fetch(`http://localhost:5000/users/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          fetchUsers();
        } else {
          console.error('Error deleting user');
        }
      })
      .catch((error) => console.error('Error:', error));
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center text-primary">User List</h2>

      <Table striped bordered hover responsive className="shadow-sm rounded">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Email</th>
            <th>Rôle</th>
            <th>Entreprise</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.entreprise ? user.entreprise : '-'}</td>
              <td>
                <Row className="d-flex justify-content-around">
                  <Col>
                    <Button
                      variant="outline-warning"
                      className="btn-sm rounded-pill shadow-sm"
                      onClick={() => handleEdit(user._id)}
                    >
                      <FaEdit className="mr-2" />
                    
                    </Button>
                  </Col>
                  <Col>
                    <Button
                      variant="outline-danger"
                      className="btn-sm rounded-pill shadow-sm"
                      onClick={() => handleDelete(user._id)}
                    >
                      <FaTrashAlt className="mr-2" />
                    
                    </Button>
                  </Col>
                </Row>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Edit User Modal */}
      <Modal show={showEditModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {currentUser && (
            <Form>
              <Form.Group controlId="formFirstName">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  type="text"
                  value={currentUser.firstName}
                  onChange={(e) => setCurrentUser({ ...currentUser, firstName: e.target.value })}
                />
              </Form.Group>
              <Form.Group controlId="formLastName">
                <Form.Label>Last Name</Form.Label>
                <Form.Control
                  type="text"
                  value={currentUser.lastName}
                  onChange={(e) => setCurrentUser({ ...currentUser, lastName: e.target.value })}
                />
              </Form.Group>
              <Form.Group controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={currentUser.email}
                  onChange={(e) => setCurrentUser({ ...currentUser, email: e.target.value })}
                />
              </Form.Group>
              <Form.Group controlId="formRole">
                <Form.Label>Role</Form.Label>
                <Form.Control
                  type="text"
                  value={currentUser.role}
                  onChange={(e) => setCurrentUser({ ...currentUser, role: e.target.value })}
                />
              </Form.Group>
              <Form.Group controlId="formEntreprise">
                <Form.Label>Entreprise</Form.Label>
                <Form.Control
                  type="text"
                  value={currentUser.entreprise || ''}
                  onChange={(e) => setCurrentUser({ ...currentUser, entreprise: e.target.value })}
                />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSubmitEdit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default UserList;
