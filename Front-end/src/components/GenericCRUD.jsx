import React, { useState, useEffect } from 'react';
import { Table, Form, Button, Alert, Row, Col, Spinner } from 'react-bootstrap';
import api from '../services/api';

const GenericCRUD = ({ title, apiEndpoint, fields, placeholder }) => {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await api.get(apiEndpoint);
      setItems(res.data);
    } catch {
      setMessage({ type: 'danger', text: 'Erreur chargement' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, [apiEndpoint]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        await api.put(`${apiEndpoint}/${editingId}`, formData);
        setMessage({ type: 'success', text: 'Modifié' });
      } else {
        await api.post(apiEndpoint, formData);
        setMessage({ type: 'success', text: 'Ajouté' });
      }
      setFormData({});
      setEditingId(null);
      fetchItems();
    } catch {
      setMessage({ type: 'danger', text: 'Erreur' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData(item);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ?')) {
      setLoading(true);
      try {
        await api.delete(`${apiEndpoint}/${id}`);
        fetchItems();
        setMessage({ type: 'success', text: 'Supprimé' });
      } catch {
        setMessage({ type: 'danger', text: 'Erreur' });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div>
      <h2>{title}</h2>
      {message.text && <Alert variant={message.type} dismissible onClose={() => setMessage({})}>{message.text}</Alert>}
      <Form onSubmit={handleSubmit} className="mb-4 p-3 border rounded">
        <Row>
          {fields.map(f => (
            <Col md={3} key={f}>
              <Form.Control
                type="text"
                name={f}
                placeholder={placeholder[f] || f}
                value={formData[f] || ''}
                onChange={handleChange}
                required
              />
            </Col>
          ))}
          <Col md="auto">
            <Button type="submit" variant="primary">{editingId ? 'Modifier' : 'Ajouter'}</Button>
            {editingId && <Button variant="secondary" onClick={() => { setEditingId(null); setFormData({}); }} className="ms-2">Annuler</Button>}
          </Col>
        </Row>
      </Form>
      {loading && <Spinner animation="border" />}
      <Table striped bordered hover>
        <thead className="table-dark">
          <tr><th>ID</th>{fields.map(f => <th key={f}>{placeholder[f] || f}</th>)}<th>Actions</th></tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              {fields.map(f => <td key={f}>{item[f]}</td>)}
              <td>
                <Button size="sm" variant="warning" onClick={() => handleEdit(item)}>✏️</Button>
                <Button size="sm" variant="danger" onClick={() => handleDelete(item.id)} className="ms-2">🗑️</Button>
              </td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan={fields.length+2} className="text-center">Aucune donnée</td></tr>}
        </tbody>
      </Table>
    </div>
  );
};

export default GenericCRUD;