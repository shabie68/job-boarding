import React from 'react';

const formatSalary = (salary) => {
    if (salary === null || salary === undefined || salary === '') return null;
    const amount = Number(salary);
    return Number.isNaN(amount) ? String(salary) : amount.toLocaleString();
};

const experienceLabel = (min, max) => {
    if (min && max) return `${min}-${max} yrs`;
    if (min) return `${min}+ yrs`;
    if (max) return `Up to ${max} yrs`;
    return null;
};

const JobCard = ({ job, onClick }) => {
    if (!job) return null;

    const { title, company, location, salary, min_experience, max_experience, is_remote, job_type, created_at } = job;
    const formattedSalary = formatSalary(salary);
    const experience = experienceLabel(min_experience, max_experience);

    return (
        <div className="card h-100 shadow-sm border-0 job-card" onClick={onClick} role="button" tabIndex={0}>
            <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <div className="me-2">
                        <h5 className="card-title mb-1">{title}</h5>
                        {company?.title && (
                            <h6 className="card-subtitle text-muted">{company.title}</h6>
                        )}
                    </div>
                    {formattedSalary !== null && (
                        <div className="text-end flex-shrink-0">
                            <div className="fw-bold text-success">{formattedSalary}</div>
                            {job_type && <small className="text-muted text-capitalize">{job_type}</small>}
                        </div>
                    )}
                </div>

                <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className={`badge ${is_remote ? 'bg-success' : 'bg-secondary'}`}>
                        {is_remote ? 'Remote' : 'On-site'}
                    </span>
                    {experience && <span className="badge bg-light text-dark border">{experience}</span>}
                    {job_type && <span className="badge bg-light text-dark border text-capitalize">{job_type}</span>}
                </div>

                {location && (
                    <div className="text-muted small mb-3">
                        <span aria-hidden="true">📍 </span>{location}
                    </div>
                )}

                <div className="mt-auto d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                        {created_at ? new Date(created_at).toLocaleDateString() : ''}
                    </small>
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={(e) => {
                            e.stopPropagation();
                            onClick?.();
                        }}
                    >
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
