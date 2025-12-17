import React, { useState } from 'react';
import { Modal, Button, Form, InputGroup } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaLock, FaBuilding, FaFileAlt } from 'react-icons/fa';

function UserModal({ showModal, handleClose, onUserCreated }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [entreprise, setEntreprise] = useState('');
  const [cv, setCv] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = { firstName, lastName, email, password, role, entreprise, cv };

    // API call to create the user
    fetch('http://localhost:5000/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser),
    })
      .then(response => response.json())
      .then(data => {
        alert('Utilisateur créé avec succès!');
        onUserCreated();  // Refresh user list
        handleClose();  // Close modal
      })
      .catch((error) => console.error('Erreur:', error));
  };

  return (
    <Modal show={showModal} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Ajouter un nouvel utilisateur</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formFirstName">
            <Form.Label>Prénom</Form.Label>
            <InputGroup>
              <InputGroup.Text><FaUser /></InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Entrez le prénom"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formLastName">
            <Form.Label>Nom</Form.Label>
            <InputGroup>
              <InputGroup.Text><FaUser /></InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Entrez le nom"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email</Form.Label>
            <InputGroup>
              <InputGroup.Text><FaEnvelope /></InputGroup.Text>
              <Form.Control
                type="email"
                placeholder="Entrez l'email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Mot de passe</Form.Label>
            <InputGroup>
              <InputGroup.Text><FaLock /></InputGroup.Text>
              <Form.Control
                type="password"
                placeholder="Entrez le mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formRole">
            <Form.Label>Rôle</Form.Label>
            <Form.Select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Sélectionnez un rôle</option>
              <option value="recruteur">Recruteur</option>
              <option value="candidate">Candidat</option>
              <option value="admin">Admin</option>
            </Form.Select>
          </Form.Group>

          {role === 'recruteur' || role === 'admin' ? (
            <Form.Group className="mb-3" controlId="formEntreprise">
              <Form.Label>Entreprise</Form.Label>
              <InputGroup>
                <InputGroup.Text><FaBuilding /></InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Entrez l'entreprise"
                  value={entreprise}
                  onChange={(e) => setEntreprise(e.target.value)}
                />
              </InputGroup>
            </Form.Group>
          ) : null}

          {role === 'candidate' ? (
            <Form.Group className="mb-3" controlId="formCv">
              <Form.Label>CV</Form.Label>
              <InputGroup>
                <InputGroup.Text><FaFileAlt /></InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Entrez le lien vers votre CV"
                  value={cv}
                  onChange={(e) => setCv(e.target.value)}
                />
              </InputGroup>
            </Form.Group>
          ) : null}

          <Button variant="primary" type="submit" className="w-100 shadow-lg border-0 rounded-pill">
            Ajouter l'utilisateur
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default UserModal;
