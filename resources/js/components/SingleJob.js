
import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';

function SingleJob(props) {
    const [appliedJobs, setAppliedJobs] = useState([]);

    function handleNavigation() {
        document.querySelector('.jb-single-job')?.classList.add('bj-d-sm-none');
        document.querySelector('.jb-jobs')?.classList.remove('jb-all-jobs');
        document.querySelector('.jb-add-job-btn')?.classList.remove('bj-d-sm-none');
    }

    useEffect(() => {
        const total = props.submissions?.filter((submission) => {
            return (
                submission.user_id == props.authenticatedUser &&
                submission.board_job_id == props.job.id
            );
        }) || [];

        setAppliedJobs(total);
    }, [props.submissions, props.authenticatedUser, props.job]);

    const hasApplied = appliedJobs.length > 0;
    const isOwnJob = props.authenticatedUser == props.job.user_id;
    const isCandidate = props.role == 2;

    const experience = props.job.min_experience !== null &&
        props.job.min_experience !== undefined
        ? `${props.job.min_experience}${
            props.job.max_experience !== null &&
            props.job.max_experience !== undefined
                ? `–${props.job.max_experience}`
                : '+'
        } years`
        : 'Not specified';

    const postedDate = props.job.created_at
        ? new Date(props.job.created_at).toLocaleDateString()
        : 'Recently';

    return (
        <div className="jb-single-job w-lg-50 bj-d-sm-none d-lg-block">

            <div
                onClick={handleNavigation}
                className="mb-3 jb-back-btn jb-back-sm-btn bj-gap-8"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleNavigation();
                    }
                }}
            >
                <i className="bi bi-arrow-left-circle-fill"></i>
                <strong>Go back to jobs</strong>
            </div>

            <div
                className="position-sticky"
                style={{ top: '80px', alignSelf: 'flex-start' }}
            >
                <div className="card bg-one job-detail-card">

                    {/* Job heading */}
                    <div className="card-body job-detail-header">
                        <div className="d-flex justify-content-between align-items-start gap-3">
                            <div>
                                <span className="job-detail-label">
                                    JOB DETAILS
                                </span>

                                <h3 className="job-detail-title mt-2">
                                    {props.job.title}
                                </h3>

                                <div className="job-detail-company">
                                    {props.company || 'Company'}
                                </div>
                            </div>

                            <span className="job-detail-icon">
                                <i className="bi bi-briefcase"></i>
                            </span>
                        </div>

                        <div className="d-flex flex-wrap gap-2 mt-3">
                            <span className="job-detail-badge">
                                <i className="bi bi-geo-alt"></i>
                                {props.job.is_remote
                                    ? 'Remote'
                                    : props.job.location || 'Location not specified'}
                            </span>

                            <span className="job-detail-badge">
                                <i className="bi bi-clock"></i>
                                {props.job.job_type || props.job.type || 'Not specified'}
                            </span>

                            <span className="job-detail-badge">
                                <i className="bi bi-briefcase"></i>
                                {experience}
                            </span>
                        </div>

                        <div className="job-detail-apply-row mt-4">
                            <div>
                                <small className="text-muted">Salary</small>
                                <h4 className="job-detail-salary mb-0">
                                    {props.job.salary
                                        ? `PKR ${Number(props.job.salary).toLocaleString()}`
                                        : 'Not specified'}
                                </h4>
                            </div>

                            {isCandidate && !isOwnJob && !hasApplied ? (
                                <Link
                                    to="/apply"
                                    state={{ job: props.job }}
                                    className="btn bj-btn-prime text-prime job-apply-btn"
                                >
                                    Apply Now
                                    <i className="bi bi-arrow-right ms-2"></i>
                                </Link>
                            ) : (
                                <button
                                    className="btn bj-btn-prime text-prime job-apply-btn"
                                    disabled
                                >
                                    {hasApplied
                                        ? 'Already Applied'
                                        : 'Apply'}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Job information */}
                    <div className="card-body job-detail-content">

                        <div className="job-detail-posted mb-4">
                            <i className="bi bi-calendar3 me-2"></i>
                            Posted on {postedDate}
                        </div>

                        <section className="job-detail-section">
                            <h5>
                                <i className="bi bi-file-text me-2"></i>
                                Job Description
                            </h5>
                            <div
                                className="job-detail-html"
                                dangerouslySetInnerHTML={{
                                    __html: props.job.description || ''
                                }}
                            />
                        </section>

                        {props.job.responsibilities && (
                            <section className="job-detail-section">
                                <h5>
                                    <i className="bi bi-list-check me-2"></i>
                                    Responsibilities
                                </h5>
                                <div
                                    className="job-detail-html"
                                    dangerouslySetInnerHTML={{
                                        __html: props.job.responsibilities
                                    }}
                                />
                            </section>
                        )}

                        {props.job.requirements && (
                            <section className="job-detail-section">
                                <h5>
                                    <i className="bi bi-check2-circle me-2"></i>
                                    Requirements
                                </h5>
                                <div
                                    className="job-detail-html"
                                    dangerouslySetInnerHTML={{
                                        __html: props.job.requirements
                                    }}
                                />
                            </section>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}

export default SingleJob;
