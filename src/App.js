import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
// import TextForms from './components/TextForms';
// import About from './components/About';
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => {
    setDarkMode(!darkMode);
    document.body.style.backgroundColor = darkMode ? 'white' : '#2f417aff';
    document.body.style.color = darkMode ? 'black' : 'white';
  };

  return (
     
      <Navbar
        title="TextUtils"
        About_TextUtils="About TextUtils"
        darkMode={darkMode}
        toggleMode={toggleMode}
      />

      // <div className="container my-3">
      //   {/* <Routes> */}
      //     {/* <Route exact path="/about" element={<About />} /> */}
      //     {/* <Route path="/" element={<TextForms heading="Enter the text to analyse" darkMode={darkMode} />} /> */}
       
      // </div>
   
  );
}

export default App; 