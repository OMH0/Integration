import React, { useState, useEffect } from 'react';
import { Form, Button, Alert, Spinner, Card } from 'react-bootstrap';
import api from '../../services/api';

const AjouterEtudiant = ({ onSuccess }) => {
  const [pays, setPays] = useState([]);
  const [civilites, setCivilites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [form, setForm] = useState({
    nom: '',
    prenoms: '',
    pays_id: '',
    civilites_id: '',
    dateNaissance: '',
    email: '',
    telephone: '',
  });

  // Charger les listes déroulantes (pays, civilites)
  useEffect(() => {
    const fetchOptions = async () => {
      setLoading(true);
      try {
        const [paysRes, civRes] = await Promise.all([
          api.get('/ressources/pays'),
          api.get('/ressources/civilites'),
        ]);
        setPays(paysRes.data);
        setCivilites(civRes.data);
      } catch (err) {
        setMessage({ type: 'danger', text: 'Erreur chargement des options' });
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/etudiants', form);
      setMessage({ type: 'success', text: 'Étudiant ajouté avec succès' });
      setForm({
        nom: '',
        prenoms: '',
        pays_id: '',
        civilites_id: '',
        dateNaissance: '',
        email: '',
        telephone: '',
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      setMessage({ type: 'danger', text: "Erreur lors de l'ajout" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h4 className="mb-4">Ajouter un étudiant</h4>
        {message.text && <Alert variant={message.type} dismissible onClose={() => setMessage({})}>{message.text}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Nom *</Form.Label>
            <Form.Control type="text" name="nom" value={form.nom} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Prénoms *</Form.Label>
            <Form.Control type="text" name="prenoms" value={form.prenoms} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Pays *</Form.Label>
            <Form.Select name="pays_id" value={form.pays_id} onChange={handleChange} required>
              <option value="">Sélectionner un pays</option>
              {pays.map(p => <option key={p.id} value={p.id}>{p.libelle}</option>)}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Civilité *</Form.Label>
            <Form.Select name="civilites_id" value={form.civilites_id} onChange={handleChange} required>
              <option value="">Sélectionner une civilité</option>
              {civilites.map(c => <option key={c.id} value={c.id}>{c.libelle}</option>)}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Date de naissance</Form.Label>
            <Form.Control type="date" name="dateNaissance" value={form.dateNaissance} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email *</Form.Label>
            <Form.Control type="email" name="email" value={form.email} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Téléphone</Form.Label>
            <Form.Control type="tel" name="telephone" value={form.telephone} onChange={handleChange} />
          </Form.Group>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? <Spinner as="span" size="sm" animation="border" /> : 'Enregistrer'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AjouterEtudiant;