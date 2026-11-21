require('./bootstrap');

import React from 'react';
import ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client';

import Example from './components/Example'
import Login from './components/Login'
import Register from './components/Register'
import ShowJobFixed from './components/ShowJobFixed'

const container = document.getElementById('app');

if (container) {
    const currentPath = window.location.pathname;
    
    let componentToRender = <Example />;
    
    if (currentPath.includes('/login')) {
        componentToRender = <Login />;
    } else if (currentPath.includes('/register')) {
        componentToRender = <Register />;
    } else if (currentPath.includes('/job')) {
        componentToRender = <ShowJobFixed />;
    }
    
    const root = createRoot(container);
    root.render(componentToRender);
}