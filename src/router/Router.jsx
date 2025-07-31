import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Bashboard from "../pages/admin/Bashboard";
import Navbar from "../components/dashboard/Navbar";
import Sidebar from "../components/dashboard/Sidebar";
import Product from '../pages/admin/Product';
import Todo from "../pages/admin/Todo";
const Router = () => {
    return (
        <div>
            <BrowserRouter>
                <div className="bg-light">
                    <Navbar />
                    <div className="d-flex">
                        <Sidebar />
                        <div className="flex-grow-1 p-3 rootdiv">
                            <Routes>
                                <Route path="/" element={<Bashboard />} />
                                <Route path="product" element={<Product />} />
                                <Route path="todolist" element={<Todo />} />
                            </Routes>
                        </div>
                    </div>
                </div>
            </BrowserRouter>
        </div>
    )
}

export default Router
