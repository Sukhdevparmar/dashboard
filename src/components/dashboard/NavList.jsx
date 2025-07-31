import React from 'react'
import '../style/Admin.css'
import { Link } from 'react-router-dom'

const Navsidebar = () => {
  return (
    <div className=' navsidebar'>
      <ul>
      <Link to="/" className="link text-decoration-none"><li><i className="fa-solid fa-gauge"></i>DashBoard</li></Link>
        <Link to="todolist" className="link text-decoration-none"><li><i className="fa-solid fa-gauge"></i>TodoList</li></Link>
        <Link to="product" className="link text-decoration-none"><li><i className="fa-brands fa-product-hunt"></i>Product</li></Link>
      
        <Link to="sales" className="link text-decoration-none"><li><i className="fa-brands fa-salesforce"></i>Flash sales</li></Link>
        <Link to="system" className="link text-decoration-none"><li><i className="fa-solid fa-ear-listen"></i>POS System</li></Link>
        <Link to="order" className="link text-decoration-none"><li><i className="fa-solid fa-cart-plus"></i>Orders</li></Link>
        <Link to="reting" className="link text-decoration-none"><li><i className="fa-solid fa-face-smile"></i>Rating reviews</li></Link>
        <Link to="user" className="link text-decoration-none"><li><i className="fa-solid fa-user"></i>Users</li></Link>
        <Link to="subscription" className="link text-decoration-none"><li><i className="fa-solid fa-film"></i>Subscription</li></Link>
        <Link to="upload" className="link text-decoration-none"><li><i className="fa-solid fa-upload"></i>Bulk upload</li></Link>
        <Link to="permissions" className="link text-decoration-none"><li><i className="fa-solid fa-wrench"></i>Roles & permissions</li></Link>
        <Link to="admin" className="link text-decoration-none"><li><i className="fa-solid fa-user-tie"></i>Admins & vendors</li></Link>
        <Link to="withdrows" className="link text-decoration-none"><li><i className="fa-solid fa-coins"></i>Withdrows</li></Link>
        <Link to="UI" className="link text-decoration-none"><li><i className="fa-brands fa-uikit"></i>UI</li></Link>
        <Link to="store" className="link text-decoration-none"><li><i className="fa-solid fa-store"></i>Store</li></Link>
        <Link to="setting" className="link text-decoration-none"><li><i className="fa-solid fa-gears"></i>Setting</li></Link>

      </ul>
    </div>
  )
}

export default Navsidebar
