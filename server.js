// Import the Express module
const express = require('express');
const app = express();
const port = 3000;
 
app.use(express.json());
 
// GET - retrieve users
app.get('/users', (req, res) => {
  res.json({ message: 'Returning list of users' });
});
 
// POST - create a user
app.post('/users', (req, res) => {
  const newUser = req.body;
  res.json({ message: 'User created', user: newUser });
});
 
// PUT - update a user
app.put('/users/:id', (req, res) => {
  const userId = req.params.id;
  const updatedUser = req.body;
  res.json({ message: `User with ID ${userId} updated`, updatedUser });
});
 
// DELETE - remove a user
app.delete('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ message: `User with ID ${userId} deleted` });
});
 
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
