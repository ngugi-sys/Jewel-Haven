import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js'
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'
import  Signin from './Components/Signin'
import Signup from './Components/Signup'
import Getproduct from './Components/Getproduct'
import Addproduct from './Components/Addproduct';
import Footer from './Components/Footer';
function App(){
  return (
    <Router>
    <div className="App">
      <div className='App-header'>
      <h1 className='text-gold'>Welcome to Jewelry Haven</h1>
      </div>
    </div>
    {/*Linking routes */}
      <nav className='m-2'>
        <Link to="/Signup"className='btn btn-outline-dark ms-2'>Signup</Link> &nbsp;
        <Link to="/Signin"className='btn btn-outline-dark ms-2 '>Signin</Link> &nbsp;
        <Link to="/Addproduct"className='btn btn-outline-dark ms-2'>Addproduct</Link>&nbsp;
        <Link to="/"className='btn btn-outline-dark ms-2'>Getproducts</Link>&nbsp;
      </nav>
    <Routes>
      <Route path='/Signup'element={<Signup/>}/>
       <Route path='/Signin'element={<Signin/>}/>
        <Route path='/'element={<Getproduct/>}/>
         <Route path='/Addproduct'element={<Addproduct/>}/>
    </Routes>
    <Footer/>
    </Router>
  );
}
export default App;