const dbconnection = require('../connection/connection');


exports.displayProduct = async (req, resp) => {
    let db = await dbconnection();
    let collection = db.collection('products');

    const page = parseInt(req.query._page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const data = await collection.find().skip(skip).limit(limit).toArray();
    resp.send(data);
};

exports.insertProduct = async (req, resp) => {
    let db = await dbconnection();
    let collection = db.collection('products');

    const result = await collection.insertOne(req.body);

    resp.send(result);
};

exports.updateProducts = async (req, res) => {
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
};




exports.deleteProducts = async (req, res) => {

    const db = await dbconnection();
    const collection = db.collection('products');
    const { deleteTitle } = req.body;
    const result = await collection.deleteOne({ title: deleteTitle });

    if (result.deletedCount > 0) {
        res.json({ success: true, message: "Product deleted successfully" });
    } else {
        res.json({ success: false, message: "Product not found" });
    }

};
