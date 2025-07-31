import { useState,useEffect } from 'react';
import '../../../pages/admin/Todo';

const Delete =({fetchAllProducts}) => {
    
     const [deleteTitle, setDeleteTitle] = useState([]);
         useEffect(() => {
          fetchAllProducts();
         }, []);
    const deleteProductSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:5000/delete/${deleteTitle}`, {
                method: 'DELETE'
            });

            const result = await res.json();
            alert(result.message || 'Delete operation completed');
            if (result.success) {
                setDeleteTitle('');
                await fetchAllProducts();
                const updatedLength = allProducts.length - 1;
                const lastPage = Math.max(1, Math.ceil(updatedLength / 10));
                setCurrentPage(prev => Math.min(prev, lastPage));
            }
        } catch (err) {
            console.error(err);
        }
    };
    
    const handleDeleteChange = (e) => {
        setDeleteTitle(e.target.value);
    };
    
  return (
    <div>
        <div className="todolist">
                <h2>Delete Product</h2>
                <form className="product-form delete-form" onSubmit={deleteProductSubmit}>
                    <div className="form-group">
                        <label htmlFor="deleteTitle">Enter Product Title to delete:</label>
                        <input type="text" id="deleteTitle" placeholder="e.g., iPhone" value={deleteTitle} onChange={handleDeleteChange} required />
                        <button type="submit" className="delete-button">Delete Product</button>
                    </div>
                </form>
            </div>
    </div>
  )
}

export default Delete
