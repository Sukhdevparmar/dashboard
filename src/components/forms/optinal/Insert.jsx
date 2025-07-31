import { useEffect, useState } from 'react';

const Insert = ({fetchAllProducts}) => {
    const [newProduct, setNewProduct] = useState({ title: '', price: '' });
    useEffect(() => {
        fetchAllProducts();
    }, []);
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewProduct(prev => ({ ...prev, [name]: value }));
    };

    const addProduct = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/insert', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: newProduct.title,
                    price: parseFloat(newProduct.price)
                })
            });

            const result = await res.json();
            alert(result.message || 'Product added successfully');
            setNewProduct({ title: '', price: '' });

            await fetchAllProducts();
            setCurrentPage(Math.ceil((allProducts.length + 1) / 10));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <div className="todolist">
                <h2>Add New Product</h2>
                <form className="product-form" onSubmit={addProduct}>
                    <input type="text" name="title" placeholder="Product Title" value={newProduct.title} onChange={handleInputChange} required />
                    <input type="number" name="price" placeholder="Product Price" value={newProduct.price} onChange={handleInputChange} required />
                    <button type="submit">Add Product</button>
                </form>
            </div>

        </div>
    )
}

export default Insert
