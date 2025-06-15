import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './welcome.css';

const Welcome = () => {
    const navigate = useNavigate();
    const explore = () => {
        navigate('/home');
    };
    return(
        <div className="welcome-container">
            <h1>Welcome to Our Application!</h1>
            <p>We are glad to have you here. Explore our features and enjoy your experience.</p>
            <button className="explore-button" onClick={explore}>Explore Now</button>
            </div>
    );
}
export default Welcome;
