import { useState } from 'react';
import { useUpdatePostMutation } from '../../../store/admin/todo/api';
const Updatetodo = () => {
    const [updateProduct, setUpdateProduct] = useState({ currentTitle: '', currentState: '', newPrice: '', newState: '', newTitle: '' });
    const [updatePost] = useUpdatePostMutation();

    const handleUpdateChange = (e) => {
        const { name, value } = e.target;
        setUpdateProduct(prev => ({ ...prev, [name]: value }));
    };
    const updateProductSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await updatePost({
                currentTitle: updateProduct.currentTitle,
                currentState: updateProduct.currentState,

                newTitle: updateProduct.newTitle,
                newState: updateProduct.newState,
                newPrice: updateProduct.newPrice
            }).unwrap();
            if (response?.success) {
                alert('Product updaeted successfully!');
                setUpdateProduct({ currentTitle: '', currentState: '', newState: '', newTitle: '', newPrice: '' });
            }
            else {
                alert("product not matched");
            }
        } catch (error) {
            alert('Failed to update product. Please try again.');
            console.error(error);
        }

    };

    return (
        <div>

            <div className='mt-5 todo form'>
                <h2>Update Product</h2>
                <form className="product-form mb-3 me-5" onSubmit={updateProductSubmit}>
                    <input type="text"  className='form-control' name="currentTitle" placeholder="Current Title" value={updateProduct.currentTitle} onChange={handleUpdateChange} />
                    <input type="text"  className='form-control' name="currentState" placeholder="Current state" value={updateProduct.currentState} onChange={handleUpdateChange} />

                    <input type="text"  className='form-control' name="newTitle" placeholder="New Title" value={updateProduct.newTitle} onChange={handleUpdateChange} />
                    <input type="text"  className='form-control' name="newState" placeholder="New State" value={updateProduct.newState} onChange={handleUpdateChange} />
                    <input type="text"  className='form-control' name="newPrice" placeholder="New Price" value={updateProduct.newPrice} onChange={handleUpdateChange} />
                    <br />
                    <button className='btn' type="submit">Update Product</button>
                </form>
            </div>
        </div>
    )
}

export default Updatetodo;
