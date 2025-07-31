const { MongoClient } = require('mongodb');
const url = 'mongodb://localhost:27017';
const database = 'bashboard';

async function dbconnection() {
    const client = new MongoClient(url);
    await client.connect();
    return client.db(database);

}

module.exports = dbconnection;
