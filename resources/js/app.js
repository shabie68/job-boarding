require('./bootstrap');

import React from 'react';
import ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client';

import Example from './components/Example'
import Login from './components/Login'
import Register from './components/Register'
import ShowJobFixed from './components/ShowJobFixed'
import JobSearch from './components/JobSearch'
import { BrowserRouter } from 'react-router-dom';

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
    } else if (currentPath.includes('/search')) {
        // /search, /search-new, ... – the React page owns the whole layout
        componentToRender = <JobSearch />;
    }
    
    const root = createRoot(container);

    root.render(
        <BrowserRouter>
            {componentToRender}
        </BrowserRouter>
    );
}