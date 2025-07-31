import { useEffect, useState } from 'react';
import '../style/Admin.css';
import Delete from './Delete';
import Insert from './Insert';
import Update from './Update';

const Todo = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [paginatedProducts, setPaginatedProducts] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchAllProducts = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch('http://localhost:5000/bashboard_products');
            const data = await res.json();
            if (Array.isArray(data)) {
                setAllProducts(data);
            } else {
                setAllProducts([]);
            }
        } catch (err) {
            console.error('Fetch error:', err);
            setError('Failed to load products. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const skip = (currentPage - 1) * 10;
        setPaginatedProducts(allProducts.slice(skip, skip + 10));
    }, [currentPage, allProducts]);

    const totalPages = Math.ceil(allProducts.length / 10);

    return (
        <>
            <div className="todolist">
                {loading ? (
                    <div className="loading">Loading products...</div>
                ) : error ? (
                    <div className="error">{error}</div>
                ) : (
                    <table className="tableclass">
                        <thead>
                            <tr>
                                <th>No.</th>
                                <th>Title</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedProducts.map((product, index) => (
                                <tr key={product.id || index}>
                                    <td>{(currentPage - 1) * 10 + index + 1}</td>
                                    <td>{product.title}</td>
                                    <td>${product.price}</td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                )}
                <div className="pagination">
                    <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1}>
                        Previous
                    </button>
                    <span> Page {currentPage} of {totalPages} </span>
                    <button
                        onClick={() => setCurrentPage(prev => (prev < totalPages ? prev + 1 : prev))}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
            <Insert fetchAllProducts={fetchAllProducts} />
            <Update fetchAllProducts={fetchAllProducts} />
            <Delete fetchAllProducts={fetchAllProducts} />
        </>
    );
};

export default Todo;