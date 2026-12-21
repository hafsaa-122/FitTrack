
const express = require('express');
const cors = require('cors');

const sessionRoutes = require('./routes/sessionRoutes');
const objectifRoutes = require('./routes/objectifRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/sessions', sessionRoutes);
app.use('/api/objectifs', objectifRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
