const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());


const connectDB = async () => {
    try {
        
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Comments Connecté: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Erreur: ${error.message}`);
        process.exit(1);
    }
};


const commentRoutes = require('./routes/comments');
app.use('/api/comments', commentRoutes);

app.get('/', (req, res) => {
    res.send('Comment Service est opérationnel !');
});


const PORT = process.env.PORT || 3003;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Comment Service tourne sur le port ${PORT}`);
    });
});