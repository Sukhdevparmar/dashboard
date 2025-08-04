const express = require('express');
const cors = require('cors');
require('dotenv').config();
const errorHandler = require('./middleware/errorHandler');
const ProductRoute = require('./routes/todo');
const app = express();

app.use(express.json());
app.use(cors());

app.use('', ProductRoute);

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});


app.use(errorHandler);

const port = process.env.PORT;

app.listen(port, () => {
    console.log("server connected successfully..")
});