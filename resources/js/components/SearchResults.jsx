import React, { useEffect, useState } from 'react';
import JobCard from './JobCard';

const PER_PAGE = 12;
const TEXT_FILTERS = ['search', 'job_type', 'category', 'experience', 'location', 'min_salary', 'max_salary', 'company_id'];

const PageItem = ({ label, disabled, onClick }) => (
    <li className={`page-item ${disabled ? 'disabled' : ''}`}>
        <button type="button" className="page-link" onClick={onClick} disabled={disabled}>
            {label}
        </button>
    </li>
);

const SearchResults = ({ filters, page = 1, onPageChange = () => {} }) => {
    const [jobs, setJobs] = useState([]);
    const [pagination, setPagination] = useState({
        current_page: 1,
        total: 0,
        per_page: PER_PAGE,
        last_page: 1,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const buildParams = () => {
        const params = new URLSearchParams({
            page,
            per_page: PER_PAGE,
            sort_by: filters.sort_by || 'created_at',
            sort_order: filters.sort_order || 'desc',
        });

        TEXT_FILTERS.forEach((key) => {
            const value = filters[key];
            if (value !== undefined && value !== null && String(value).trim() !== '') {
                params.append(key, value);
            }
        });

        // Sent as 1/0 (never the strings "true"/"false", which MySQL casts to 0).
        if (filters.is_remote) {
            params.append('is_remote', '1');
        }

        return params;
    };

    useEffect(() => {
        let cancelled = false;

        const fetchJobs = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(`/api/jobs/search?${buildParams().toString()}`);
                const data = await response.json();

                if (cancelled) return;

                if (data.success && data.jobs) {
                    setJobs(data.jobs.data || []);
                    setPagination({
                        current_page: data.jobs.current_page,
                        total: data.jobs.total,
                        per_page: data.jobs.per_page,
                        last_page: data.jobs.last_page,
                    });
                } else {
                    setJobs([]);
                    setError(data.message || 'Unable to load jobs.');
                }
            } catch (err) {
                if (!cancelled) {
                    setJobs([]);
                    setError('Unable to load jobs. Please try again.');
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        fetchJobs();

        return () => {
            cancelled = true;
        };
    }, [filters, page]);

    const handleJobClick = (job) => {
        window.location.href = `/jobs/${job.id}`;
    };

    const goToPage = (target) => {
        if (target < 1 || target > pagination.last_page || target === pagination.current_page) return;
        onPageChange(target);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const isFirstPage = pagination.current_page <= 1;
    const isLastPage = pagination.current_page >= pagination.last_page;

    return (
        <div className="job-search-results">
            <div className="d-flex justify-content-between align-items-end mb-3">
                <div>
                    <h4 className="mb-1">{pagination.total} Jobs Found</h4>
                    <p className="text-muted mb-0">Showing {jobs.length} of {pagination.total} results</p>
                </div>
            </div>

            {error && <div className="alert alert-danger" role="alert">{error}</div>}

            {loading && (
                <div className="d-flex justify-content-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            )}

            {!loading && !error && jobs.length === 0 && (
                <div className="text-center py-5 text-muted">
                    <h5 className="text-dark">No jobs found</h5>
                    <p className="mb-0">Try adjusting your filters or search terms</p>
                </div>
            )}

            {!loading && jobs.length > 0 && (
                <div className="row row-cols-1 row-cols-md-2 g-3">
                    {jobs.map((job) => (
                        <div className="col" key={job.id}>
                            <JobCard job={job} onClick={() => handleJobClick(job)} />
                        </div>
                    ))}
                </div>
            )}

            {!loading && jobs.length > 0 && pagination.last_page > 1 && (
                <nav aria-label="Job search results pages" className="mt-4">
                    <ul className="pagination justify-content-center flex-wrap mb-0">
                        <PageItem label="First" disabled={isFirstPage} onClick={() => goToPage(1)} />
                        <PageItem label="Previous" disabled={isFirstPage} onClick={() => goToPage(pagination.current_page - 1)} />
                        <li className="page-item disabled">
                            <span className="page-link text-dark">
                                Page {pagination.current_page} of {pagination.last_page}
                            </span>
                        </li>
                        <PageItem label="Next" disabled={isLastPage} onClick={() => goToPage(pagination.current_page + 1)} />
                        <PageItem label="Last" disabled={isLastPage} onClick={() => goToPage(pagination.last_page)} />
                    </ul>
                </nav>
            )}
        </div>
    );
};

export default SearchResults;
