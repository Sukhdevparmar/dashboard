import React from 'react'
import { useEffect, useState } from 'react';

const Update = ({fetchAllProducts}) => {


    const [updateProduct, setUpdateProduct] = useState({ currentTitle: '', newTitle: '', newPrice: '' });

    useEffect(() => {
        fetchAllProducts();
    }, []);
    const handleUpdateChange = (e) => {
        const { name, value } = e.target;
        setUpdateProduct(prev => ({ ...prev, [name]: value }));
    };

    const updateProductSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:5000/update/${updateProduct.currentTitle}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    newtitle: updateProduct.newTitle,
                    newprice: parseFloat(updateProduct.newPrice)
                })
            });

            const result = await res.json();
            alert(result.message || 'Update operation completed');
            if (result.success) {
                setUpdateProduct({ currentTitle: '', newTitle: '', newPrice: '' });
                await fetchAllProducts();
            }
        } catch (err) {
            console.error(err);
        }
    };
    return (
        <div>

            <div className="todolist">
                <h2>Update Product</h2>
                <form className="product-form" onSubmit={updateProductSubmit}>
                    <input type="text" name="currentTitle" placeholder="Current Title" value={updateProduct.currentTitle} onChange={handleUpdateChange} required />
                    <input type="text" name="newTitle" placeholder="New Title" value={updateProduct.newTitle} onChange={handleUpdateChange} required />
                    <input type="number" name="newPrice" placeholder="New Price" value={updateProduct.newPrice} onChange={handleUpdateChange} required />
                    <button type="submit">Update Product</button>
                </form>
            </div>
        </div>
    )
}

export default Update
