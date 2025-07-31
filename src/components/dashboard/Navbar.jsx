import React from 'react'
import { useState } from 'react';
import '../../style/Admin.css'
import { Link } from 'react-router';
const Navbar = () => {

    const [isVisible, setIsVisible] = useState(false);

    const toggleParagraph = () => {
        setIsVisible(prev => !prev);
    };


    return (
        <div>
            <nav className="navbar navbar-expand-lg  bg-white">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">
                        <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxIHBhUTEhATFRUWFRgZFxcYFRoWGhsYFRoXFxgVHRUYHSogIBwlHhgYIT0mJS0sLjEuIiEzODMsNyktLisBCgoKDg0OGhAQGzcjICUvNTErMi0vLTctLzc1MDIvNS0vNy0rLTUvLTcyLS81LSsrKy0wLS0tKy8wLSstLS0tLf/AABEIANoA5wMBIgACEQEDEQH/xAAcAAEAAwADAQEAAAAAAAAAAAAABQYHAwQIAQL/xABCEAABAwIEAwYDBQUFCQEAAAABAAIDBBEFBhIhBzFREyJBYXGBMpGxFCNScqFCYoKSshVDosHhFjNTdIOTs8LSCP/EABkBAQEAAwEAAAAAAAAAAAAAAAADAQIFBP/EACcRAQACAgICAAQHAAAAAAAAAAABAgMRITEEEhRBYbETMlKBkaHw/9oADAMBAAIRAxEAPwDcUREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBEX4lmbC27nBo8yB9UH7RfGuDm3BuF9QEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREHFVOcymcWAFwaS0HkXAGw+ayej4VTZnb9pxeslM79+zZptGDvou8OAt0aAB1PNa6qHmfibDhWJmlpYJKypFwWRfCHDm0uAJJHiGg28SEFek4fYjkw9thNa6Rrd3U0lgHDme6CGOPsw9HK6ZDzkzNlI8GN0NRDYTQuBu0m4uLgGxIOx3BBB86tJxQrMKs6uwWeGE85GuJtfrrY1vzcFd8uVFFjANbS6HGZrWvkAs49nezHjmHN1Hnvy8LIJtERAREQEREBERAREQEREBERAREQEREBERAREQEREBERBWuJGMvwHJdRNGS14aGMcObXSubGHDzGq/so3hbl2LLmUI5S0CWaJss0h52cNYZq/C0H53PMqWz/gjsw5QqKdnxuaHMHK743CRov5loHuq1w8x+LNOSzQSP7OoZA6nkYdn6Q0xCQA2JNrX8Q69/C4V7FuNmurc2GhZJBuLyPLS9vInRpIaCPA32525Lg4YYvDS8QHRUmptLWxF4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9uXLnfTNXx61mYnc/LnbNZtK7oiLnqCIiAiIgIiICIiD5ZLL6iAiIgrecc4RZU7LtI3vMpdYMtcBlru7xHi4BQ0XFigeN2VDfWNp/pcVG8acHlqIoahjS5kYe2SwuWhxaQ8j8OxBPhssjBuuj4/jY8mOJnsbkeKuHgf35/6f+q4JeLdC0bRVLv4GD6vWKE2Xcw/Cp8TP3MEsnmxhcPdwFh7qvweKOZ+40+q4xRgfd0T3fnlaz+lrlD1fFyrkH3dPAz82uQ/Vv0XUwnhbXVtjL2cDf3na3fyM2+bgrxg3CyioSDMX1Dv3jpZ/I3mPJxKlb4Wn1/38Cgx50xjG59EMkjj+GGFpt6kNJA8yVM0eTcbxU6p62SEHmHVD3H2jjdp/ULWqSkjooAyONjGjk1rQ0fILmUbeV+isQPM2Y8OdhOOywPkMjo3WLyCC64BvYk9epXcy3hslZQ1U0NS6F9PG2SzXOYXt7+oB7XAgiw63JttzU7xewZ9FmU1Fj2c4b3vASMaGFvuGh3nv0VEXRpP4mOJiRrHCzOc+IYl9kqXmS7C6N7viBZzYT+0CLm5328b7amsV4NYS+pzA6ot93Cxzb9ZH7Bo9G6iel29VtS5nl1rGSYqCIi8wIiICIiAiIgIiICIiAiIgIiICIiAoipytQ1cup9FTuceZMTbn1Nt1LosxMx0Iuky5R0brx0dOw9REwH52upMCwX1EmZnsERFgEREHXr6GPEaUxyxtex3NrhcH/VVUcMcNE2rsZLX+HtX6frf9VckW9clq/lnQ69DRR4fStjijaxjRYNaLAey7CItAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQf/Z" className="img-fluid" alt="..."></img>
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarScroll">
                        <ul className="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll">
                            <button className='btn .bg-body-secondary ms-5 d-contain'>Clear cache</button>
                        </ul>
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                english
                            </a>
                            <ul className="dropdown-menu">
                                <li><a className="dropdown-item" href="#">Hindi</a></li>
                                <li><a className="dropdown-item" href="#">Gujarti</a></li>


                            </ul>

                        </li>
                        <ul className='d-flex pt-3'>

                            <li className='me-3'><i className="fa-solid fa-envelope"></i>Message</li>

                            <li className='me-3'><i className="fa-solid fa-user"></i>Profile</li>
                            <li className='me-3'><i className="fa-solid fa-arrow-right-from-bracket"></i>Log out</li>


                        </ul>
                        <ul className='itemsofdasboard'>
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



                </div >
            </nav >
        </div>
    )
}

export default Navbar
