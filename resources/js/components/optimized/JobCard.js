import React, { memo, useEffect } from 'react';
import { Link } from 'react-router-dom';

const JobCard = memo(({ job, onApply, role, authenticatedUser, submissions }) => {
  const [isApplied, setIsApplied] = useState(false);
  
  useEffect(() => {
    const applied = submissions?.some(sub => 
      sub.user_id === authenticatedUser && sub.board_job_id === job.id
    );
    setIsApplied(applied);
  }, [submissions, authenticatedUser, job.id]);

  return (
    <div className="job-card card mb-4 animate-fade-in">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div className="flex-grow-1">
            <h3 className="card-title text-primary mb-2">{job.title}</h3>
            <p className="text-secondary mb-2">{job.company?.title || 'Company'}</p>
            <div className="d-flex gap-2 mb-3">
              <span className="badge badge-secondary">{job.location}</span>
              <span className="badge badge-primary">{job.type}</span>
              <span className="badge badge-success">₹{job.salary}</span>
            </div>
            <p className="card-text text-secondary">{job.description?.substring(0, 150) || ''}...</p>
          </div>
          <div className="ms-3">
            {authenticatedUser !== job.user_id && role === 2 && !isApplied ? (
              <Link to="/apply" state={{job}}>
                <button className="btn btn-primary btn-sm">Apply</button>
              </Link>
            ) : (
              <button className="btn btn-secondary btn-sm" disabled>
                {role > 1 ? 'Applied' : 'Apply'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

JobCard.displayName = 'JobCard';

export default JobCard;