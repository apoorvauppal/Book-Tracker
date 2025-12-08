const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/bookRoutes');
const bookRoutes = require('./routes/bookRoutes');

dotenv.configure();
const app = express();

app.use(cors());
app.use(express.json({limit: '10mb'}));

connectDB();

app.use('/api/books', bookRoutes);
app.get('/', (req, res) => {
    res.send({ api: 'BookTracker API Running' });
});

const PORT = process.env.PORT || 4000; 
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

