import React, { useState } from 'react'

function Form() {
  const [isLOGIN , setIsLOGIN ] = useState(false)
  return ( 
    <div className='container'>
      <div className='form-container'>
        <div className='form-toggle'>
          <button className={isLOGIN ? 'active' : ""}onClick={() => setIsLOGIN(true)}>LOGIN</button>
          <button className={!isLOGIN ? 'active' : ""}onClick={() => setIsLOGIN(false)}>SignUp</button>
        </div>
        {isLOGIN ? <>
          <div className='form'>
            <h2>Login Form</h2>
            <input type="email" placeholder='email'/>
            <input type="password" placeholder='enter your password'/>
            <a href="#"> Forgot Password? </a>
            <button>Login</button>
            <p> Not a member? <a href="#" onClick={() => setIsLOGIN(false)} >signup Now</a></p>
          </div>
        </> :
        <>
        <div className='form'>
          <h2>Login Form</h2>
            <input type="email" placeholder='email'/>
            <input type="password" placeholder='enter your password'/>
            <input type="password" placeholder='Confirm Password'/>
            </div>
            </>  }
        
      </div>
    </div>
  )
}

export default Form


