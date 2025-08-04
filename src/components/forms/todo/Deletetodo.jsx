import { useState } from 'react'
import { useDeletePostMutation } from '../../../store/admin/todo/api'
const Deletetodo = () => {
    const [deleteTitle, setDeleteTitle] = useState('');
    const [deletePost] = useDeletePostMutation();

    const deleteProductSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await deletePost({ deleteTitle }).unwrap();
            if (response?.success) {
                alert("delete succusfully");
                setDeleteTitle('');
            }
            else {
                alert("product not matched");
            }
        }
        catch (error) {
            alert("error generate delete time");
            console.error(error);
        }

    }

    const handleDeleteChange = (e) => {
        setDeleteTitle(e.target.value);
    };


    return (
        <div>
            <div className='mt-5 todo form'>
                <h2>Delete Product</h2>
                <form className="product-form delete-form" onSubmit={deleteProductSubmit}>
                    <div className="form-group mb-3 me-5">
                        <label htmlFor="deleteTitle">Enter Product Title to delete:</label>
                        <input type="text" id="deleteTitle"  className='form-control' placeholder="e.g. belt" value={deleteTitle} onChange={handleDeleteChange} required /><br />
                        <button type="submit"  className="delete-button btn">Delete Product</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Deletetodo
