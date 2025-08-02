import React, { useState } from 'react';
import { useAddPostMutation } from '../../../store/admin/todo/api';

const TodoApp = () => {
    const [addPost] = useAddPostMutation();
    const [title, setTitle] = useState('');
    const [forms, setForms] = useState([{ state: '', price: '' }]);

    const handleInputChange = (e) => {
        setTitle(e.target.value)
    };

    const handleFormChange = (index, e) => {
        const { name, value } = e.target;
        const updatedForms = [...forms];
        updatedForms[index][name] = value;
        setForms(updatedForms);
    };

    const addstate = () => {
        setForms([...forms, { state: '', price: '' }]);
    };

    const addProduct = async (e) => {
        e.preventDefault();

        try {
            await addPost({
                title: title,
                prices: forms.map(p => ({
                    state: p.state,
                    price: parseFloat(p.price)
                }))
            }
            );
            alert('Product added successfully!');
            setTitle('');
            setForms([{ state: '', price: '' }]);
        } catch (error) {
            alert('Failed to add product. Please try again.');
            console.error(error);
        }

    };

    return (
        <div>
            <div className='mt-5 todo form'>
                <h2>Add New Product</h2>
                <form className="product-form" onSubmit={addProduct}>
                    <input type="text" name="title" placeholder="Product Title" value={title} onChange={handleInputChange} required />
                    {forms.map((newproduct, index) => (
                        <div key={index} className="form-block">
                            <input type="text" name="state" placeholder="Product state" value={newproduct.state} onChange={(e) => handleFormChange(index, e)} required />
                            <input type="number" name="price" placeholder="Product Price" value={newproduct.price} onChange={(e) => handleFormChange(index, e)} required />
                        </div>
                    ))}
                    <button className='btn' type="submit">Add Product</button>
                    <button className='btn ms-3' onClick={addstate}>add state</button>
                </form>
            </div>
        </div>
    );
};

export default TodoApp;
