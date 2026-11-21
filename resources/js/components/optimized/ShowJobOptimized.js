import {Link, useLocation} from "react-router-dom";
import {useState, useEffect, useContext, useCallback} from 'react';
import JobCard from './JobCard';
import MessageSection from './MessageSection';
import apiClient from '../services/apiClient';
import MessageContext from '../contexts/MessageContext';

function ShowJobOptimized(props) {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [role, setRole] = useState(0);
  const [users, setUsers] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [showMessage, setShowMessage] = useState(false);
  
  const msgContext = useContext(MessageContext);

  // Memoize expensive functions
  const fetchJobs = useCallback(async (search = false) => {
    try {
      setLoading(true);
      const params = search && searchQuery ? { title: searchQuery } : {};
      const response = await apiClient.get('/api/show-jobs', { params });
      
      setJobs(response.data.jobs || []);
      setRole(response.data.role || 0);
      setUsers(response.data.users || []);
      setCompanies(response.data.companies || []);
      setSubmissions(response.data.submissions || []);
      setTotalPages(response.data.jobs?.last_page || 1);
      
      if (response.data.company_id) {
        setSelectedJob(response.data.company_id);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleSearch = useCallback(() => {
    setCurrentPage(1);
    fetchJobs(true);
  }, [fetchJobs]);

  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
    fetchJobs();
  }, [fetchJobs]);

  const sendMessage = useCallback((recipientId) => {
    if (!recipientId || !msgContext?.message) return;
    
    apiClient.post('http://127.0.0.1:8000/api/send-message/', {
      id: recipientId,
      message: msgContext.message
    }).then(() => {
      // Clear message after sending
      if (msgContext.clearMessage) {
        msgContext.clearMessage();
      }
    }).catch(error => {
      console.error('Error sending message:', error);
    });
  }, [msgContext]);

  // Pagination controls
  const PaginationControls = ({ currentPage, totalPages, onPrev, onNext }) => (
    <nav className="d-flex justify-content-between align-items-center mt-4">
      <button 
        className="btn btn-outline-primary"
        onClick={onPrev}
        disabled={currentPage <= 1}
      >
        Previous
      </button>
      <span className="text-secondary">
        Page {currentPage} of {totalPages}
      </span>
      <button 
        className="btn btn-outline-primary"
        onClick={onNext}
        disabled={currentPage >= totalPages}
      >
        Next
      </button>
    </nav>
  );

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Job Listings */}
        <div className={`col-lg-8 ${selectedJob ? 'd-lg-none' : 'd-block'}`}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="text-primary">Job Listings</h2>
            <div className="d-flex gap-2">
              <input
                type="text"
                className="form-control"
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                className="btn btn-primary"
                onClick={handleSearch}
                disabled={loading}
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="loading-spinner"></div>
              <p className="mt-2 text-secondary">Loading jobs...</p>
            </div>
          ) : (
            <>
              <div className="jobs-list">
                {jobs?.data?.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    role={role}
                    authenticatedUser={props.authenticatedUser}
                    submissions={submissions}
                  />
                ))}
              </div>
              
              <PaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
                onPrev={() => handlePageChange(currentPage - 1)}
                onNext={() => handlePageChange(currentPage + 1)}
              />
            </>
          )}
        </div>

        {/* Selected Job Details */}
        {selectedJob && (
          <div className="col-lg-4 d-lg-block d-none">
            <SingleJob 
              job={selectedJob}
              role={role}
              authenticatedUser={props.authenticatedUser}
              submissions={submissions}
            />
          </div>
        )}

        {/* Messages Section */}
        <div className="col-12 mt-4">
          {showMessage && (
            <MessageSection
              role={role}
              companies={companies}
              candidates={users}
              messages={msgContext}
              sendMessage={sendMessage}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ShowJobOptimized;