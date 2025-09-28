import './App.css';
import React from 'react';
import Navbar from './components/navbar/Navbar';
import Hero from './components/Hero/Hero';
import AOS from 'aos';
import 'aos/dist/aos.css';
import About from './components/About/About';
import Services from './components/Services/Services';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CarList from './components/CarList/CarList';
import Testmonial from './components/Testmonial/Testmonial';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Booking from './components/Booking/Booking';





const App = () => {
  const [theme , setTheme] = React.useState(localStorage.getItem('theme') ? localStorage.getItem('theme') :'light');
  const elements = document.documentElement;
  React.useEffect(() => {
    if (theme === 'dark') {
      elements.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }else {
      elements.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  },[theme]);
  //aos initialization
  React.useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: 'ease-in-out',
      delay: 100,
    });
    AOS.refresh();
  },[])
  return (
    <div>
      <Router>
        <Navbar theme={theme} setTheme={setTheme}/>
        <Routes>
          <Route path='/about' element={<About/>} />
          <Route path='/CarList' element={<CarList/>} />
          <Route path='/Booking' element={<Booking/>} />
          <Route path='/Contact' element={<Contact/>} />      
         </Routes> 
      </Router>
      <Hero theme={theme}/>
      <About/>
      <Services/>
      <CarList/>
      <Testmonial/>
      <Booking/>
      <Contact/>
      <Footer/>
    </div>
  );
};


export default App;

