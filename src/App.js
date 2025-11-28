import React from 'react';
import { Route ,Routes} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.js';
import Home from './components/Home';
import Navbar from './components/Navbar';
import OurClient from './components/OurClient';
import OurProducts from './components/OurProducts';
import Contact from './components/Contact';
import About from './components/About';
import OurServices from './components/OurServices';
import Footer from './components/Footer';
import FireAid from './components/ourservices/oursec/FireAid';
import FireAlarm from './components/ourservices/oursec/FireAlarm';
import FireFight from './components/ourservices/oursec/FireFight';
import FireHyd from './components/ourservices/oursec/FireHyd';
// import Comman from './components/ourproducts/comman';
function App() {
  return (
    <>
    <Navbar />
    {/* <Comman/> */}
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/client' element={<OurClient/>}/>
      <Route path='/product' element={<OurProducts/>}/>
       <Route path='/firehyd' element={<FireHyd/>}/>
      <Route path='/firefight' element={<FireFight/>}/>
      <Route path='/firealarm' element={<FireAlarm/>}/> 
       <Route path='/fireaid' element={<FireAid/>}/>
      
      <Route path='/contact' element={<Contact/>}/>
    </Routes>
    <Footer/>
    </>
  );
}

export default App;
