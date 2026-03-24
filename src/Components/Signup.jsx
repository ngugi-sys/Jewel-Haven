import React from 'react'
import {useState} from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import './Signup.css'

const Signup = () => {
    {/*Declare state variables */}
const[username, setUsername]=useState("")
const[email, setEmail]=useState("")
const[phone, setPhone]=useState("")
const[password, setPassword]=useState("")


const[loading,setLoading]=useState("")
const [error,setError]=useState("")
const[success,setSuccess]=useState("")
//FUNCTION TO SUBMIT
//ASYNC COMPARES THE VALUES TO MAKE SURE THE DATA MATCHES AND RETURNS A RESPONSE
const handleSubmit=async(e)=>{
  e.preventDefault();
  setLoading("Please wait");
  try{
//RETRIEVING USER DETAILS
    const formData = new FormData();
    formData.append("username",username)
    formData.append("email",email)
    formData.append("phone",phone)
    formData.append("password",password)
//ADDING BASE URL    
//AWAIT MEANS YOU MAKE SURE THE RESPONSE IS ADDED INTO THE DATABASE BEFORE IT RETURNS A MESSAGE----AXIOS LETS YOU MAKE FASTER ACCESS TO THE DATABASE
    const response = await axios.post("http://ngugihyrax.alwaysdata.net/api/signup",formData);

    setSuccess(response.data.success)

  }catch(error){
    setError(error)

  }
}
//Status messages

  return (
    <div className='signup-container'>
        <div className='signup-card'>
        <h1>SIGN UP</h1>
          {/*Binding variables */}
    {loading && <div className='status-loading'>{loading}</div>}
    {error && <div className='status-error'>{error}</div>}
    {success && <div className='status-success'>{success}</div>}

        <form onSubmit={handleSubmit} className='signup-form'>
            <input 
              type="text"
              placeholder='Enter Username'
              className='form-input'
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input 
              type="email"
              placeholder='Enter Email'
              className='form-input'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input 
              type="tel"
              placeholder='Enter Phone number'
              className='form-input'
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <input 
              type="password"
              placeholder='Enter password'
              className='form-input'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <input type="submit" value="Sign up" className='btn-submit' /> 

            <Link to='/signin' className='form-link'>ALREADY HAVE AN ACCOUNT? SIGNIN</Link>

        </form>
        </div>
    </div>
  )
}

export default Signup