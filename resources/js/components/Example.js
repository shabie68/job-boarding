import React from 'react';
import {useEffect, useState} from 'react'
import { BrowserRouter, Routes, Link, Route, useLocation } from "react-router-dom";
import { useMenuToggle } from '../hooks/useMenuToggle';
import { HomeIcon, CompaniesIcon, ProfileIcon, YourJobsIcon, LogoutIcon, MenuIcon, CloseIcon } from './Icons';
import ShowJob from './ShowJob'
import AddJob from './AddJob'
import Apply from './Apply'
import Resume from './Resume'
import Experience from './Experience'
import JobQuestions from './JobQuestions'
import UpdateProfile from './UpdateProfile'
import Company from './Company'
import AddCompany from './AddCompany'
import Profile from './Profile'
import YourJob from './YourJob'
import SingleCompany from './SingleCompany'
import Aboutme from './Aboutme'
import Contact from './Contact'
import Faqs from './Faqs'
import apiClient from '../services/apiClient';
import BoardJobContext from '../contexts/BoardJobContext.js'
import MessageContext from '../contexts/MessageContext.js';

/**
 * Routes whose pages are multi-column and therefore use the wider
 * `.bj-container-wide` container on large monitors (see app.css). Every other
 * page keeps Bootstrap's default container, which suits forms and
 * single-column content better.
 */
const WIDE_LAYOUT_PATHS = ['/home'];

/**
 * Rendered inside <BrowserRouter> so it can read the current location.
 * Chooses the container width for the active route and renders that page.
 */
function AppRoutes({ user, updateMessageContext, updateJobContext, closeMenu }) {
    const { pathname } = useLocation();
    const normalizedPath = pathname.replace(/\/+$/, '') || '/';
    const containerClass = WIDE_LAYOUT_PATHS.includes(normalizedPath)
        ? 'container bj-container-wide'
        : 'container';

    return (
        <div className={containerClass}>
            <div className="gorgeous-divider-space"></div>
            <Routes>
                <Route path="/home" element={<ShowJob user={user} updateMessageContext={updateMessageContext} updateJobContext={updateJobContext} closeMenu={closeMenu}/>} />
                <Route path="/add-job" element={<AddJob />} />
                <Route path="/companies" element={<Company closeMenu={closeMenu} />} />
                <Route path="/add-company" element={<AddCompany />} />
                <Route path="/apply" element={<Apply user={user} updateJobContext={updateJobContext} />} />
                <Route path="/resume" element={<Resume user={user} updateJobContext={updateJobContext} />} />
                <Route path="/experience" element={<Experience user={user} />} />
                <Route path="/job-questions" element={<JobQuestions user={user} updateJobContext={updateJobContext} />} /> 
                <Route path="/user-profile" element={<Profile closeMenu={closeMenu}/>} /> 
                <Route path="/update-profile" element={<UpdateProfile closeMenu={closeMenu} />} /> 
                <Route path="/your-jobs" element={<YourJob updateJobContext={updateJobContext} closeMenu={closeMenu} />} /> 
                <Route path="/companies/show-company/:id" element={<SingleCompany />} /> 
                <Route path="/about-us" element={<Aboutme closeMenu={closeMenu} />} />
                <Route path="/contact-us" element={<Contact closeMenu={closeMenu} />} />
                <Route path="/faqs" element={<Faqs closeMenu={closeMenu} />} />
            </Routes>
        </div>
    );
}

function Example() {

    const [user, setUser] = useState(null)
    const [boardJob, setBoardJob] = useState({user_id: null, board_job_id: null, submission: null, message: null});
    const [messageContext, setMessageContext] = useState([])
    
    const { isMenuOpen, showMenu, closeMenu } = useMenuToggle();

    const updateJobContext = (newContextValue) => {
        setBoardJob(newContextValue);
    };

    const updateMessageContext = (context) => {
        setMessageContext(context)
    }
    
    const logout = () => {
        apiClient.post('http://127.0.0.1:8000/logout').then(response => {
            if (response.status === 204) {
                window.location = '/login'
            }
        })
    };

    const addBackgroundGradient = () => {
        const body = document.querySelector('body');
        if(body && body.classList.contains('bj-gradient')){
            body.classList.remove('bj-gradient')
        }
    }

    useEffect(() => {
        addBackgroundGradient()
    }, [])

    return (
        <BoardJobContext.Provider value={boardJob} >
            <MessageContext.Provider value={messageContext}>
                <BrowserRouter>
                    <div className={`gorgeous-position d-flex bj-gradient-footer w-100 top-0 bj-px-16 mb-3 text-light menubar-links bj-space-between bj-align-items-center ${isMenuOpen ? 'menu-open' : ''}`}>
                        <a href="/home" className="bj-place-self-start">
                            <strong className="bj-font-logo text-prime">Gorgeous</strong>
                        </a>                 
                        
                        <div className="bj-back-mb bj-text-align bj-d-responsive bj-menubar-selector d-md-flex flex-column">
                            <span><HomeIcon /></span>
                            <Link className="text-decoration-none text-light" to="/home">Home</Link>
                        </div>

                        <div className="bj-back-mb bj-text-align bj-d-responsive bj-menubar-selector d-md-flex flex-column">
                            <span><CompaniesIcon /></span>
                            <Link className="text-decoration-none text-light" to="/companies">Companies</Link>
                        </div>
                        
                        <div className="bj-back-mb bj-text-align bj-d-responsive bj-menubar-selector d-md-flex flex-column">
                            <span><ProfileIcon /></span>
                            <Link className="text-decoration-none text-light" to="/user-profile">Profile</Link>
                        </div>

                        <div className="bj-back-mb bj-text-align  bj-d-responsive bj-menubar-selector d-md-flex flex-column">
                            <span><YourJobsIcon /></span>
                            <Link className="text-decoration-none text-light" to="/your-jobs">Your jobs</Link>
                        </div>
                        
                        <div className="bj-back-mb bj-d-responsive bj-text-align bj-menubar-selector d-md-flex flex-column">
                            <span><LogoutIcon /></span>
                            <div onClick={logout} className=" text-light" style={{ cursor: 'pointer'}}>
                                Logout
                            </div>
                        </div>

                        <div className="bj-menubar-icon gorgeous-cursor-pointer" onClick={showMenu}>
                            <MenuIcon />
                        </div>

                        <span className={`gorgeous-cursor-pointer position-absolute ${isMenuOpen ? '' : 'd-none'}`} onClick={closeMenu}>
                            <CloseIcon />
                        </span>
                    </div>
                
                    <AppRoutes user={user} updateMessageContext={updateMessageContext} updateJobContext={updateJobContext} closeMenu={closeMenu} />

                    <section className="bj-gradient-footer gorgeous-footer bj-p-10 bj-footer position-relative w-100 bottom-0">
                        <div className="d-flex justify-content-evenly align-items-center">
                            <div className=" ">
                                <strong className="bj-font-logo text-prime">Gorgeous</strong>
                            </div>
                            <Link className="text-decoration-none text-light" to="/about-us">About</Link>
                            <Link className="text-decoration-none text-light" to="/contact-us">Contact us</Link>
                            <Link className="text-decoration-none text-light" to="/faqs">Faq's</Link>
                        </div>

                        <div className="text-prime text-center">
                            ©2024 Gorgeous All Rights Reserved
                        </div>
                    </section>
                </BrowserRouter>
            </MessageContext.Provider>
        </BoardJobContext.Provider>
    );
}

export default Example;