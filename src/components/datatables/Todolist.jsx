import { useState } from 'react'
import { useListPostsQuery } from '../../store/admin/todo/api'
import '../../style/Admin.css'
const PostList = () => {
  const [page, setPage] = useState(1)
  const { data: posts, isLoading, isFetching } = useListPostsQuery(page)


  if (isLoading) {
    return <div>Loading</div>
  }

  const productList = Array.isArray(posts) ? posts : posts?.data;
  const totalpages = posts.length / 10;

  if (!productList || productList.length === 0) {
    return <div>No posts found.</div>;
  }

  return (
    <div className="post-container">
      <h2>Product List</h2>
      <table className="tableclass">
        <tbody>
          <tr>
            <td className='fw-bolder'>title</td>
            <td className='fw-bolder'>state</td>
            <td className='fw-bolder'>price</td>
          </tr>
          {productList.map((product, productIndex) =>
            product.prices?.map((prices, priceIndex) => (
              <tr key={`${productIndex}-${priceIndex}`}>
                <td>{priceIndex === 0 ? product.title : ''}</td>
                <td>{prices.state}</td>
                <td>{prices.price}</td>
              </tr>
            ))
          )}

        </tbody>
      </table>

      <div className="pagination-buttons" style={{ marginTop: '10px', float: 'right', marginRight: '50px' }}>
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1 || isFetching}
        >
          Previous
        </button>

        <span>Page:{page}</span>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page > totalpages}
        >
          Next
        </button>

      </div >
    </div >
  )
}
export default PostList