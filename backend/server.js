const express = require('express');
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv')
const bodyparser = require('body-parser');
const { Result } = require('postcss');
const cors = require('cors');



dotenv.config()
    // Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';

const app = express();

const port = 3000;
app.use(bodyparser.json())
app.use(cors())

async function connectDB() {
    try {
        await client.connect();
        console.log("Connected to MongoDB");
    } catch (err) {
        console.log(err);
    }
}

connectDB();

app.get("/", async(req, res) => {
    const db = client.db("passop");
    const collection = db.collection("documents");

    const passwords = await collection.find({}).toArray();
    res.json(passwords);
});

app.post('/', async(req, res) => {
    console.log(req.body);

    const db = client.db("passop");
    const collection = db.collection("documents");

    const result = await collection.insertOne(req.body);

    console.log(result);

    res.send(result);
});

//Delete password
const { ObjectId } = require("mongodb");

app.delete("/", async(req, res) => {
    const db = client.db("passop");
    const collection = db.collection("documents");

    const result = await collection.deleteOne({
        _id: new ObjectId(req.body.id)
    });

    res.json(result);
});
//edit
app.put("/", async(req, res) => {
    const db = client.db("passop");
    const collection = db.collection("documents");

    const { id, site, username, password } = req.body;

    const result = await collection.updateOne({ _id: new ObjectId(id) }, {
        $set: {
            site,
            username,
            password
        }
    });

    res.json(result);
});

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`);
});