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
    const [jobTitle, setJobTitle] = useState('');
    const [isRemote, setIsRemote] = useState(false);
    const [jobType, setJobType] = useState('');
    const [locationFilter, setLocationFilter] = useState('');
    const [minSalary, setMinSalary] = useState('');
    const [maxSalary, setMaxSalary] = useState('');

    useEffect(() => {
        getJobs();
    }, [currentPage]);

    const getJobs = (search = false) => {
        setLoading(true);
        let params = new URLSearchParams();
        
        if (search) {
            if (jobTitle) params.append('search', jobTitle);
            if (isRemote) params.append('is_remote', 'true');
            if (jobType) params.append('job_type', jobType);
            if (locationFilter) params.append('location', locationFilter);
            if (minSalary) params.append('min_salary', minSalary);
            if (maxSalary) params.append('max_salary', maxSalary);
            setCurrentPage(1);
        }
        
        if (currentPage) params.append('page', currentPage);
        
        let getJobsUrl = `/api/jobs/search?${params.toString()}`;
        
        fetch(getJobsUrl)
            .then(response => response.json())
            .then(data => {
                if(data.jobs) {
                    setJobs(data.jobs.data || []);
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

    const performAdvancedSearch = () => {
        getJobs(true);
    };

    const clearFilters = () => {
        setJobTitle('');
        setIsRemote(false);
        setJobType('');
        setLocationFilter('');
        setMinSalary('');
        setMaxSalary('');
        getJobs();
    };

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-lg-8">
                    <h2 className="text-center mb-4">Job Search</h2>
                    
                    {/* Basic Search */}
                    <div className="row mb-4">
                        <div className="col-md-8">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search jobs by title..."
                                value={jobTitle}
                                onChange={(e) => setJobTitle(e.target.value)}
                            />
                        </div>
                        <div className="col-md-4">
                            <div className="d-flex gap-2">
                                <button 
                                    className="btn btn-primary"
                                    onClick={performAdvancedSearch}
                                >
                                    {loading ? (
                                        <span className="spinner-border spinner-border-sm" role="status"></span>
                                    ) : 'Search'}
                                </button>
                                <button 
                                    className="btn btn-outline-secondary"
                                    onClick={clearFilters}
                                >
                                    Clear
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Advanced Filters */}
                    <div className="card mb-4">
                        <div className="card-header">
                            <h5 className="mb-0">
                                <button 
                                    className="btn btn-link text-decoration-none" 
                                    type="button" 
                                    data-bs-toggle="collapse" 
                                    data-bs-target="#advancedFilters"
                                >
                                    <span className="me-2">Advanced Filters</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-chevron-down" viewBox="0 0 16 16">
                                        <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
                                    </svg>
                                </button>
                            </h5>
                        </div>
                        <div id="advancedFilters" className="collapse">
                            <div className="card-body">
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Job Type</label>
                                        <select 
                                            className="form-control" 
                                            value={jobType}
                                            onChange={(e) => setJobType(e.target.value)}
                                        >
                                            <option value="">All Types</option>
                                            <option value="full-time">Full Time</option>
                                            <option value="part-time">Part Time</option>
                                            <option value="contract">Contract</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Remote Work</label>
                                        <div className="form-check">
                                            <input 
                                                className="form-check-input" 
                                                type="checkbox"
                                                checked={isRemote}
                                                onChange={(e) => setIsRemote(e.target.checked)}
                                                id="remoteWork"
                                            />
                                            <label className="form-check-label" htmlFor="remoteWork">
                                                Remote Work Only
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Location</label>
                                        <input 
                                            type="text" 
                                            className="form-control"
                                            value={locationFilter}
                                            placeholder="City, State"
                                            onChange={(e) => setLocationFilter(e.target.value)}
                                        />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Salary Range (₹)</label>
                                        <div className="row">
                                            <div className="col-6">
                                                <input 
                                                    type="number" 
                                                    className="form-control"
                                                    placeholder="Min"
                                                    value={minSalary}
                                                    onChange={(e) => setMinSalary(e.target.value)}
                                                />
                                            </div>
                                            <div className="col-6">
                                                <input 
                                                    type="number" 
                                                    className="form-control"
                                                    placeholder="Max"
                                                    value={maxSalary}
                                                    onChange={(e) => setMaxSalary(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : jobs.length === 0 ? (
                        <div className="text-center py-5">
                            <p>No jobs found. Try adjusting your search criteria.</p>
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
                                                <p className="card-text">
                                                    <small className="text-muted">
                                                        Location: {job.location || 'N/A'} | 
                                                        Type: {job.job_type || 'N/A'} | 
                                                        Salary: {job.min_salary && job.max_salary ? `₹${job.min_salary} - ₹${job.max_salary}` : 'N/A'}
                                                    </small>
                                                </p>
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