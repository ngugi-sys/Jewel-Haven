import React, { useState } from 'react'
import {Link,useNavigate} from 'react-router-dom'
import axios from 'axios'
import './Signin.css'

const Signin = () => {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
//STATUS MESSAGES
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[success,setSuccess]=useState("")

{/*NAVIGATION */}
    const navigate = useNavigate()
    {/*SUBMIT */}
    const handleSubmit = async(e)=>{
      e.preventDefault();
      setLoading("Please wait...");
      try{
{/*RETRIEVING USER DATA */}
        const formData = new FormData();
        formData.append("email",email)
        formData.append("password",password)
        const response = await axios.post("http://ngugihyrax.alwaysdata.net/api/signin",formData);
        
        if(response.data.user){
           setSuccess(response.data.message)
           setLoading("")

{/*NAVIGATION ON SUCESSFUL LOG IN */}
           navigate("/")
{/*SETS USER DATA INTO THE BROWSER DIRECTLY */}
           localStorage.setItem("USER",JSON.stringify(response.data.user))
         }
      }     
      catch(error){
        setError(error.message)
      }
    }



  return (
    <div className='signin-container' >
      <div className='signin-card'>
        <h1>SIGN IN</h1>

{/*BINDING VARIABLES */}
      {loading && <div className='status-loading'>{loading}</div>}
      {error && <div className='status-error'>{error}</div>}
      {success && <div className='status-success'>{success}</div>}

        <form onSubmit={handleSubmit} className='signin-form'>
          <input 
            type="email" 
            placeholder='Enter your email'
            className='form-input'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" 
            placeholder='Enter your password'
            className='form-input'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input type="submit" value="Submit" className='btn-submit' />
          <Link to='/signup' className='form-link'>Don't have an account? Sign up</Link>
        </form>
      </div>
    </div>
  )
}

export default Signin