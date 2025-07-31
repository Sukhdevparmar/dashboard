import { useState } from 'react';
import { useUpdatePostMutation } from '../../../store/admin/todo/api';
const Updatetodo = () => {
    const [updateProduct, setUpdateProduct] = useState({ currentTitle: '', newTitle: '', newPrice: '' });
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
                newtitle: updateProduct.newTitle,
                newprice: updateProduct.newPrice,
            }).unwrap();
            if (response?.success) {
                alert('Product updaeted successfully!');
                setUpdateProduct({ currentTitle: '', newTitle: '', newPrice: '' });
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

            <div className='mt-5'>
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

export default Updatetodo;
