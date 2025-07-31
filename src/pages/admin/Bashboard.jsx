import React from 'react'

const Bashboard = () => {
    return (
        <div className='bashboard'>


            <div>
                <span className='fs-5'><b>Orders</b></span>
                <button className='btn btn-light float-end'>All      <i className="fa-solid fa-caret-down"></i></button>
            </div>

            <div className='mt-4'>
                <div className="row row-cols-1 row-cols-md-4 g-2">
                    <div className="col">
                        <div className="card h-100 pt-2 ps-2 card1 ">

                            <div className="card-body">
                                <h5 className="card-title">Total Product</h5>
                                <p className="card-text fs-4">53</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card h-100 pt-2 ps-2 card2">

                            <div className="card-body">
                                <h5 className="card-title">Total users</h5>
                                <p className="card-text fs-4">1986</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card h-100 pt-2 ps-2 card3">

                            <div className="card-body">
                                <h5 className="card-title">Total orders</h5>
                                <p className="card-text fs-4">4274</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card h-100 pt-2 ps-2 card4">

                            <div className="card-body">
                                <h5 className="card-title">Total sallers</h5>
                                <p className="card-text fs-4">$597,974.59</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <div className='ps-2 pt-2 pe-2 bg-white orderstatic'>
                <span><b>Order Statistics</b></span>
                <button className='btn btn-light float-end'>All      <i className="fa-solid fa-caret-down"></i></button>
            </div>


            <div className='mt-3'>
                <div className="row row-cols-1 row-cols-md-4 g-4">
                    <div className="col">
                        <div className="card h-100 pt-1 ps-1">

                            <div className="card-body">
                                <h5 className="card-title">Order cancelled</h5>
                                <p className="card-text fs-4">296</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card h-100 pt-1 ps-1">

                            <div className="card-body">
                                <h5 className="card-title">Pending orders</h5>
                                <p className="card-text fs-4">3976</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card h-100 pt-1 ps-1">

                            <div className="card-body">
                                <h5 className="card-title">Confirmed orders</h5>
                                <p className="card-text fs-4">0</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card h-100 pt-1 ps-1">

                            <div className="card-body">
                                <h5 className="card-title">Packeg pick up</h5>
                                <p className="card-text fs-4">0</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>


            <div className='mt-3'>
                <div className="row row-cols-1 row-cols-md-2 g-4">
                    <div className="col">
                        <div className="card h-100 pt-1 ps-1">

                            <div className="card-body">
                                <h5 className="card-title">On the way</h5>
                                <p className="card-text fs-4">0</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card h-100 pt-1 ps-1">

                            <div className="card-body">
                                <h5 className="card-title">Delivered</h5>
                                <p className="card-text fs-4">0</p>
                            </div>
                        </div>
                    </div>


                </div>
            </div>


            <div className='mt-3'>
                <div className="row row-cols-1 row-cols-md-2 g-4">
                    <div className="col">
                        <div className="card h-100 pt-1 ps-1">

                            <div className="card-body">
                                <h5 className="card-title">Top category</h5>
                                <table className="table">
                                    <thead>
                                        <tr>

                                            <th scope="col">Title</th>
                                            <th scope="col">Sold</th>
                                            <th scope="col">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="table-group-divider">
                                        <tr>

                                            <td>women appravel</td>
                                            <td>2188</td>
                                            <td>$1899,34</td>
                                        </tr>
                                        <tr>

                                            <td>Tops</td>
                                            <td>1267</td>
                                            <td>$22,11</td>
                                        </tr>
                                        <tr>

                                            <td>Mens'wear</td>
                                            <td>567</td>
                                            <td>$122,23</td>
                                        </tr>
                                        <tr>

                                            <td>beauty&personal care</td>
                                            <td>2188</td>
                                            <td>$1899,34</td>
                                        </tr>
                                        <tr>

                                            <td>dresses</td>
                                            <td>1267</td>
                                            <td>$22,11</td>
                                        </tr>
                                        <tr>

                                            <td>Women's bags</td>
                                            <td>567</td>
                                            <td>$122,23</td>
                                        </tr>
                                        <tr>

                                            <td>Socked&tights</td>
                                            <td>2188</td>
                                            <td>$1899,34</td>
                                        </tr>
                                        <tr>

                                            <td>Skincare</td>
                                            <td>1267</td>
                                            <td>$22,11</td>
                                        </tr>
                                        
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card h-100 pt-1 ps-1">

                            <div className="card-body">
                                <h5 className="card-title">Top Brands</h5>
                                <table className="table">
                                    <thead>
                                        <tr>

                                            <th scope="col">Title</th>
                                            <th scope="col">Sold</th>
                                            <th scope="col">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="table-group-divider">
                                        <tr>

                                            <td>Adidas</td>
                                            <td>2188</td>
                                            <td>$1899,34</td>
                                        </tr>
                                        <tr>

                                            <td>Levi's</td>
                                            <td>1267</td>
                                            <td>$22,11</td>
                                        </tr>
                                        <tr>

                                            <td>H&M</td>
                                            <td>567</td>
                                            <td>$122,23</td>
                                        </tr>
                                        <tr>

                                            <td>Apple</td>
                                            <td>2188</td>
                                            <td>$1899,34</td>
                                        </tr>
                                        <tr>

                                            <td>Schnell</td>
                                            <td>1267</td>
                                            <td>$22,11</td>
                                        </tr>
                                        <tr>

                                            <td>Rolex</td>
                                            <td>567</td>
                                            <td>$122,23</td>
                                        </tr>
                                        <tr>

                                            <td>Gucci</td>
                                            <td>2188</td>
                                            <td>$1899,34</td>
                                        </tr>
                                        <tr>

                                            <td>Zara</td>
                                            <td>1267</td>
                                            <td>$22,11</td>
                                        </tr>
                                        
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    </div>


                </div>
                <div className="card topbrands mb-3 mt-3">

                    <div className="card-body">
                        <h5 className="card-title">Top Brands</h5>
                        <table className="table">
                            <thead>
                                <tr>

                                    <th scope="col">Title</th>
                                    <th scope="col">Sold</th>
                                    <th scope="col">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="table-group-divider">
                                <tr>

                                    <td>Andognywell women's casual tops leopard print t-shirt long sleeve soft stretchy camouflage blouse shirts</td>
                                    <td>2188</td>
                                    <td>$1899,34</td>
                                </tr>
                                <tr>

                                <td>Andognywell women's casual tops leopard print t-shirt long sleeve soft stretchy camouflage blouse shirts</td>
                                    <td>1267</td>
                                    <td>$22,11</td>
                                </tr>
                                <tr>

                                <td>Andognywell women's casual tops leopard print t-shirt long sleeve soft stretchy camouflage blouse shirts</td>
                                    <td>567</td>
                                    <td>$122,23</td>
                                </tr>
                                <tr>

                                <td>Andognywell women's casual tops leopard print t-shirt long sleeve soft stretchy camouflage blouse shirts</td>
                                    <td>2188</td>
                                    <td>$1899,34</td>
                                </tr>
                                <tr>

                                <td>Andognywell women's casual tops leopard print t-shirt long sleeve soft stretchy camouflage blouse shirts</td>
                                    <td>1267</td>
                                    <td>$22,11</td>
                                </tr>
                                <tr>

                                <td>Andognywell women's casual tops leopard print t-shirt long sleeve soft stretchy camouflage blouse shirts</td>
                                    <td>567</td>
                                    <td>$122,23</td>
                                </tr>
                                <tr>

                                <td>Andognywell women's casual tops leopard print t-shirt long sleeve soft stretchy camouflage blouse shirts</td>
                                    <td>2188</td>
                                    <td>$1899,34</td>
                                </tr>
                                <tr>

                                <td>Andognywell women's casual tops leopard print t-shirt long sleeve soft stretchy camouflage blouse shirts</td>
                                    <td>1267</td>
                                    <td>$22,11</td>
                                </tr>
                                <tr>

                                <td>Andognywell women's casual tops leopard print t-shirt long sleeve soft stretchy camouflage blouse shirts</td>
                                    <td>567</td>
                                    <td>$122,23</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                
            </div>
        </div>


    )
}

export default Bashboard
