import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// 👇 Import your components
import Home from './Components/Pages/Home'; 
import Contact from './Components/Pages/Contact';
import About from './Components/Pages/About';
import Category from './Components/Pages/Category';
import Article from './Components/Pages/Article'


function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/category/:categorySlug" element={<Category />} />
          <Route path="/article/:articleId" element={<Article />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
