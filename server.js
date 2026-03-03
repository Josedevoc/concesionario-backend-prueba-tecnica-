require('dotenv').config();
const express = require('express');
const cors = require('cors');
const vehicleRoutes = require('./src/routes/vehicleRoutes');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/vehicles', vehicleRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Concesionario API running 🚗' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});