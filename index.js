const express = require('express');
const mongoose = require('mongoose');
const app = express();
const path = require('path');
const UserModel = require(path.join(__dirname, '/models/User.js'));

const PORT = process.env.PORT || 8081;
app.use(express.json());

const connectDB = async() => {
    try{
        console.log(`Attempting to connect to DB`);
        const DB_NAME = "lab4_users_database"
        const DB_USER_NAME = "sa"
        const DB_PASSWORD = 'iEqf-KiV-z4P5.s'
        const CLUSTER_ID = 'dwo0a6z'
        const DB_CONNECTION = `mongodb+srv://${DB_USER_NAME}:${DB_PASSWORD}@cluster0.${CLUSTER_ID}.mongodb.net/${DB_NAME}?retryWrites=true&w=majority&appName=Cluster0`

        mongoose.connect(DB_CONNECTION).then( () => {
            console.log(`MongoDB connected`)
        }).catch( (err) => {
            console.log(`Error while connecting to MongoDB : ${JSON.stringify(err)}`)
        });
    }catch(error){
        console.log(`Unable to connect to DB : ${error.message}`);

    }
}

app.post('/users', async (req, res) => {
    const user = new UserModel(req.body);

    try {
        await user.save();
        res.status(201).json(user);
    } catch(err) {
        res.status(500).json({
            message: `Error creating user: ${err}`
        })
    }
});

const server = app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on http://localhost:${PORT}`);
});