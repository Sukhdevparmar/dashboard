import React, { useEffect } from 'react'
import '../style/Login.css'
import { Button } from 'reactstrap'
const Loginpage = () => {

  return (
    <div id='root'>

      <div className='loginbox'>
        <h3>welcome back</h3>
        <div>
          <input className="inputfield" type="email" placeholder="name@example.com"></input>


          <input className="inputfield" type="password" placeholder="Password"></input><br />



          <div>

            <input type='checkbox' id='remember' name='remember'></input>
            <label for="remember">Remember me
              

            </label>
            <a>Forgot Password</a>

          </div>

          <Button className='signin'>Sign in</Button>
          <button>Login As Admin</button>
          <button>Login As Vendor</button>
          <br /><br /><br />

        </div>

      </div>
    </div>
  )
}

export default Loginpage
