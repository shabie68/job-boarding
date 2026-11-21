import {Link, useLocation} from "react-router-dom";
import {useState, useEffect, useContext} from 'react'
import SingleJob from './SingleJob'
import apiClient from '../services/apiClient';
import MessageContext from '../contexts/MessageContext';

function ShowJobFixed(props) {
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const [jobs, setJobs] = useState([]);
    const [role, setRole] = useState(0);
    const [companies, setCompanies] = useState([]);
    const [users, setUsers] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    useEffect(() => {
        getJobs();
    }, [currentPage]);

    const getJobs = () => {
        setLoading(true);
        let getJobsUrl = `?page=${currentPage}`;
        
        fetch(getJobsUrl)
            .then(response => response.json())
            .then(data => {
                if(data.jobs) {
                    setJobs(data.jobs);
                    setRole(data.role);
                    setUsers(data.users || []);
                    setCompanies(data.companies || []);
                    setLastPage(data.jobs.last_page || 1);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching jobs:', error);
                setLoading(false);
            });
    }

    const next = () => {
        setCurrentPage(currentPage + 1);
    };

    const prev = () => {
        setCurrentPage(currentPage - 1);
    };

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-lg-8">
                    <h2 className="text-center mb-4">Job Listings</h2>
                    
                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="row">
                                {jobs?.data?.map(job => (
                                    <div key={job.id} className="col-md-6 mb-4">
                                        <div className="card h-100">
                                            <div className="card-body">
                                                <h5 className="card-title">{job.title}</h5>
                                                <h6 className="card-subtitle mb-2 text-muted">{job.company?.title || 'Company'}</h6>
                                                <p className="card-text">{job.description?.substring(0, 100)}...</p>
                                                <p className="card-text"><small className="text-muted">Salary: ₹{job.salary}</small></p>
                                                <Link to={`/job/${job.id}`} className="btn btn-primary">View Details</Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="d-flex justify-content-between">
                                <button 
                                    className="btn btn-outline-primary" 
                                    onClick={prev} 
                                    disabled={currentPage <= 1}
                                >
                                    Previous
                                </button>
                                <span>Page {currentPage} of {lastPage}</span>
                                <button 
                                    className="btn btn-outline-primary" 
                                    onClick={next} 
                                    disabled={currentPage >= lastPage}
                                >
                                    Next
                                </button>
                            </div>
                        </>
                    )}
                </div>

                <div className="col-lg-4">
                    <div className="card mb-4">
                        <div className="card-header">
                            <h5>Quick Actions</h5>
                        </div>
                        <div className="card-body">
                            <Link to="/add-job" className="btn btn-primary w-100 mb-2">Post a Job</Link>
                            <Link to="/companies" className="btn btn-secondary w-100">View Companies</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShowJobFixed;