// src/pages/ResidentsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Button,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Container,
  TextField,
  Box,
} from "@mui/material";

const ResidentsPage = () => {
  const [residents, setResidents] = useState([]);
  const [adding, setAdding] = useState(false);
  const [newResident, setNewResident] = useState({ name: "", age: "", address: "" });

  // Fetch residents
  const loadResidents = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/residents");
      if (res.data.success) setResidents(res.data.data);
    } catch (err) {
      console.error("Error fetching residents:", err);
    }
  };

  useEffect(() => {
    loadResidents();
  }, []);

  // Handle form input change
  const handleChange = (e) => {
    setNewResident({ ...newResident, [e.target.name]: e.target.value });
  };

  // Add a new resident
  const handleAdd = async () => {
    try {
      const res = await axios.post("http://localhost:4000/api/residents", newResident);
      if (res.data.success) {
        loadResidents();
        setAdding(false);
        setNewResident({ name: "", age: "", address: "" });
      }
    } catch (err) {
      console.error("Error adding resident:", err);
    }
  };

  // Delete a resident
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/api/residents/${id}`);
      loadResidents();
    } catch (err) {
      console.error("Error deleting resident:", err);
    }
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ my: 2 }}>
        Residents Information
      </Typography>

      {adding ? (
        <Box sx={{ mb: 2 }}>
          <TextField
            label="Name"
            name="name"
            value={newResident.name}
            onChange={handleChange}
            sx={{ mr: 2 }}
          />
          <TextField
            label="Age"
            name="age"
            type="number"
            value={newResident.age}
            onChange={handleChange}
            sx={{ mr: 2 }}
          />
          <TextField
            label="Address"
            name="address"
            value={newResident.address}
            onChange={handleChange}
            sx={{ mr: 2 }}
          />
          <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mr: 1 }}>
            Save
          </Button>
          <Button variant="outlined" onClick={() => setAdding(false)}>
            Cancel
          </Button>
        </Box>
      ) : (
        <Button variant="contained" sx={{ mb: 2 }} onClick={() => setAdding(true)}>
          Add Resident
        </Button>
      )}

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Age</TableCell>
            <TableCell>Address</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {residents.map((r) => (
            <TableRow key={r.id}>
              <TableCell>{r.id}</TableCell>
              <TableCell>{r.name}</TableCell>
              <TableCell>{r.age}</TableCell>
              <TableCell>{r.address}</TableCell>
              <TableCell>
                <Button color="error" onClick={() => handleDelete(r.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
};

export default ResidentsPage;
