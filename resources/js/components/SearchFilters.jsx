import React from 'react';

/**
 * Single source of truth for the filter shape. Shared by JobSearch (/search-new)
 * and ShowJob (/home) so both pages send the same parameters to the API.
 */
export const DEFAULT_FILTERS = {
    search: '',
    job_type: '',
    is_remote: false,
    experience: '',
    location: '',
    min_salary: '',
    max_salary: '',
    company_id: '',
    sort_by: 'created_at',
    sort_order: 'desc',
};

const JOB_TYPES = [
    { value: '', label: 'All Types' },
    { value: 'full-time', label: 'Full Time' },
    { value: 'part-time', label: 'Part Time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' },
];

const EXPERIENCE_LEVELS = [
    { value: '', label: 'Any Level' },
    { value: 'entry', label: 'Entry Level (0-2 years)' },
    { value: 'mid', label: 'Mid Level (3-5 years)' },
    { value: 'senior', label: 'Senior Level (6+ years)' },
];

const SORT_OPTIONS = [
    { value: 'created_at', label: 'Date Posted' },
    { value: 'salary', label: 'Salary' },
    { value: 'title', label: 'Job Title' },
    { value: 'min_experience', label: 'Experience' },
];

/**
 * Fully controlled by the parent (JobSearch / ShowJob). `onFiltersChange` receives the
 * complete next filters object and is only invoked from event handlers, so an
 * inline callback from the parent can never cause a re-render loop.
 */
const SearchFilters = ({ filters, onFiltersChange }) => {
    const update = (key, value) => {
        onFiltersChange({ ...filters, [key]: value });
    };

    const clearFilters = () => {
        // Spread first so parents may keep extra keys of their own in the filters object.
        onFiltersChange({ ...filters, ...DEFAULT_FILTERS });
    };

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Advanced Filters</h5>
                <button
                    type="button"
                    className="btn btn-link btn-sm p-0 text-decoration-none"
                    onClick={clearFilters}
                >
                    Clear Filters
                </button>
            </div>

            <div className="card-body">
                <div className="mb-3">
                    <label htmlFor="filter-search" className="form-label">Search Keywords</label>
                    <input
                        id="filter-search"
                        type="text"
                        className="form-control"
                        placeholder="Job title, skills, or keywords..."
                        value={filters.search}
                        onChange={(e) => update('search', e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="filter-job-type" className="form-label">Job Type</label>
                    <select
                        id="filter-job-type"
                        className="form-select"
                        value={filters.job_type}
                        onChange={(e) => update('job_type', e.target.value)}
                    >
                        {JOB_TYPES.map((type) => (
                            <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                    </select>
                </div>

                <div className="form-check mb-3">
                    <input
                        id="filter-remote"
                        className="form-check-input"
                        type="checkbox"
                        checked={Boolean(filters.is_remote)}
                        onChange={(e) => update('is_remote', e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="filter-remote">
                        Remote work only
                    </label>
                </div>

                <div className="mb-3">
                    <label htmlFor="filter-experience" className="form-label">Experience Level</label>
                    <select
                        id="filter-experience"
                        className="form-select"
                        value={filters.experience}
                        onChange={(e) => update('experience', e.target.value)}
                    >
                        {EXPERIENCE_LEVELS.map((level) => (
                            <option key={level.value} value={level.value}>{level.label}</option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="filter-location" className="form-label">Location</label>
                    <input
                        id="filter-location"
                        type="text"
                        className="form-control"
                        placeholder="City, state, or country..."
                        value={filters.location}
                        onChange={(e) => update('location', e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="filter-min-salary" className="form-label">Salary Range</label>
                    <div className="row g-2">
                        <div className="col-6">
                            <input
                                id="filter-min-salary"
                                type="number"
                                min="0"
                                className="form-control"
                                placeholder="Min"
                                aria-label="Minimum salary"
                                value={filters.min_salary}
                                onChange={(e) => update('min_salary', e.target.value)}
                            />
                        </div>
                        <div className="col-6">
                            <input
                                type="number"
                                min="0"
                                className="form-control"
                                placeholder="Max"
                                aria-label="Maximum salary"
                                value={filters.max_salary}
                                onChange={(e) => update('max_salary', e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="row g-2">
                    <div className="col-7">
                        <label htmlFor="filter-sort-by" className="form-label">Sort By</label>
                        <select
                            id="filter-sort-by"
                            className="form-select"
                            value={filters.sort_by}
                            onChange={(e) => update('sort_by', e.target.value)}
                        >
                            {SORT_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>{option.label}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-5">
                        <label htmlFor="filter-sort-order" className="form-label">Order</label>
                        <select
                            id="filter-sort-order"
                            className="form-select"
                            value={filters.sort_order}
                            onChange={(e) => update('sort_order', e.target.value)}
                        >
                            <option value="desc">Descending</option>
                            <option value="asc">Ascending</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchFilters;
