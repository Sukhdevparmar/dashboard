import { useState } from 'react'
import { useListPostsQuery } from '../../store/admin/todo/api'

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
        <thead>
          <tr>
            <th>Title</th>
            {/* <th>state</th> */}
            <th>Price ($)</th>
          </tr>
        </thead>
        <tbody>
          {productList.map((product, index) => (
            <tr key={index}>

              <td>{product.title}</td>
              {/* <td>{product.price?.state}</td> */}
              <td>{product.price?.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination-buttons" style={{ marginTop: '10px' }}>
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1 || isFetching}
        >
          Previous
        </button>

        <span>Page: {page}</span>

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