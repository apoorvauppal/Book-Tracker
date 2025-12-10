const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({limit: '10mb'}));

connectDB();

app.use('/api/books', bookRoutes);
app.get('/', (req, res) => {
    res.send({ api: 'BookTracker API Running' });
});

const PORT = process.env.PORT || 3000; 
app.listen(PORT, "0.0.0.0", () => console.log(`Server running on port ${PORT}`));

