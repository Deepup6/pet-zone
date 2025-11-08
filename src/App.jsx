import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Navbar from './components/Navbar';
import SignUp from './pages/Signup';
import Homepage from './pages/Homepage';
import SignIn from './pages/Signin';
import React from 'react';
import Footer from './components/Footer';
import Header from './components/Header';


function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path='/Navbar' element={<Navbar />} />
        <Route path='/Signup' element={<SignUp />} /> 
        <Route path='/Signin' element={<SignIn />} />
        <Route path='/Footer' element={<Footer />} />
        <Route path='/Header' element={<Header />} />
        <Route path='/ProductCard' element={<ProductCard />} />
      </Routes>
    </Router>
  );
}

export default App;