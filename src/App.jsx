import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Welcome from './components/welcome/Welcome';
import Home from './components/home/Home';
import TVShows from './components/tvshows/TVShows'; // ✅ List of shows
import TVShowDetails from './components/tvshows/TVShowDetails'; // ✅ Single show detail
import Subscription from './components/subscription/Subscription';
import Pricing from './components/pricing/Pricing';
import About from './components/about/About'; 
import Genre from './components/genre/Genre'; 
import Language from './components/language/Language'; // ✅ Language filter
import './index.css';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/tvshows" element={<TVShows />} />
        <Route path="/tv/:id" element={<TVShowDetails />} /> 
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/genre" element={<Genre />} />
        <Route path="/language" element={<Language />} />

      </Routes>
      
    </BrowserRouter>
  );
};

export default App;
