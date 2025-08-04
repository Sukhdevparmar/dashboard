const { MongoClient } = require('mongodb');

require('dotenv').config();

const url = process.env.MONGO_URI;
const database = process.env.DB_NAME;

async function dbconnection() {
    const client = new MongoClient(url);
    await client.connect();
    return client.db(database);

}

module.exports = dbconnection;
