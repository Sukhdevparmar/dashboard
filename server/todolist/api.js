const express = require('express');
const dbconnection = require('./connection');
const cors = require('cors');

const mongoose = require('mongoose');


mongoose.connect('mongodb://localhost:27017');

const app = express();

app.use(express.json());
app.use(cors());

app.get('/bashboard_products', async (req, resp) => {
    let db = await dbconnection();
    let collection = db.collection('products');

    const page = parseInt(req.query._page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const data = await collection.find().skip(skip).limit(limit).toArray();
    resp.send(data);
});

app.post('/insert', async (req, resp) => {
    let db = await dbconnection();
    let collection = db.collection('products');

    const result = await collection.insertOne(req.body);

    resp.send(result);
});

app.put('/update/_title', async (req, res) => {
    const db = await dbconnection();
    const collection = db.collection('products');

    const { currentTitle, currentState, newTitle, newState, newPrice } = req.body;

    try {
        const result = await collection.updateOne(
            {
                title: currentTitle,
                "prices.state": currentState,


            },
            {
                $set: {
                    title: newTitle,
                    "prices.$.state": newState,
                    "prices.$.price": newPrice
                }
            }
        );

        if (result.modifiedCount > 0) {
            res.json({ success: true, message: "Product updated successfully" });
        } else {
            res.json({ success: false, message: "Product not found or already has the same data" });
        }
    } catch (error) {
        console.error('Update failed:', error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
});




app.delete('/delete/_title&_state', async (req, res) => {

    const db = await dbconnection();
    const collection = db.collection('products');
    const { deleteTitle,deleteState } = req.body;
    const result = await collection.deleteOne({ title: deleteTitle,state: deleteState  });

    if (result.deletedCount > 0) {
        res.json({ success: true, message: "Product deleted successfully" });
    } else {
        res.json({ success: false, message: "Product not found" });
    }

});


// app.post('/register', (req, res) => {


//     const { email, password } = req.body;
//     FormDataModel.findOne({ email: email })
//         .then(user => {
//             if (user) {
//                 res.json("Already registered")
//             }
//             else {
//                 FormDataModel.create(req.body)
//                     .then(log_reg_form => res.json(log_reg_form))
//                     .catch(err => res.json(err))
//             }
//         })

// })


// app.post('/login', (req, res) => {
//     const { email, password } = req.body;
//     FormDataModel.findOne({ email: email })
//         .then(user => {
//             if (user) {

//                 if (user.password === password) {
//                     res.json("Success");
//                 }
//                 else {
//                     res.json("Wrong password");
//                 }
//             }

//             else {
//                 res.json("No records found! ");
//             }
//         })
// })



app.listen(5000, () => {
    console.log("server connect successful")
});