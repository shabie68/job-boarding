
import React from 'react';

export const DEFAULT_FILTERS = {
    search: '',
    job_type: '',
    category: '',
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

const SearchFilters = ({ filters, categories = [], onFiltersChange }) => {
    const update = (key, value) => {
        onFiltersChange({ ...filters, [key]: value });
    };

    const clearFilters = () => {
        onFiltersChange({ ...filters, ...DEFAULT_FILTERS });
    };

    const activeFilterCount = [
        filters.search,
        filters.job_type,
        filters.category,
        filters.is_remote,
        filters.experience,
        filters.location,
        filters.min_salary,
        filters.max_salary,
        filters.company_id,
    ].filter(value => value !== '' && value !== null &&
        value !== undefined && value !== false).length;

    const hasActiveFilters = activeFilterCount > 0;

    const fieldClass = (active) =>
        `form-control ${active ? 'filter-active' : ''}`;

    const selectClass = (active) =>
        `form-select ${active ? 'filter-active' : ''}`;

    return (
        <div className="card shadow-sm search-filter-card">

            <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2">
                    <h5 className="mb-0">Advanced Filters</h5>

                    {hasActiveFilters && (
                        <span className="active-filter-count">
                            {activeFilterCount}
                        </span>
                    )}
                </div>

                <button
                    type="button"
                    className={`btn btn-sm p-0 text-decoration-none clear-filters-btn ${
                        hasActiveFilters ? 'has-active-filters' : ''
                    }`}
                    onClick={clearFilters}
                    disabled={!hasActiveFilters}
                >
                    Clear Filters
                </button>
            </div>

            <div className="card-body">

                <div className="mb-3">
                    <label htmlFor="filter-search" className="form-label">
                        Search Keywords
                    </label>
                    <input
                        id="filter-search"
                        type="text"
                        className={fieldClass(Boolean(filters.search))}
                        placeholder="Job title, skills, or keywords..."
                        value={filters.search}
                        onChange={(e) => update('search', e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="filter-job-type" className="form-label">
                        Job Type
                    </label>
                    <select
                        id="filter-job-type"
                        className={selectClass(Boolean(filters.job_type))}
                        value={filters.job_type}
                        onChange={(e) => update('job_type', e.target.value)}
                    >
                        {JOB_TYPES.map(type => (
                            <option key={type.value} value={type.value}>
                                {type.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="filter-category" className="form-label">
                        Category
                    </label>
                    <select
                        id="filter-category"
                        className={selectClass(Boolean(filters.category))}
                        value={filters.category}
                        onChange={(e) => update('category', e.target.value)}
                    >
                        <option value="">All Categories</option>
                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={`form-check mb-3 remote-filter ${
                    filters.is_remote ? 'filter-check-active' : ''
                }`}>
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
                    <label htmlFor="filter-experience" className="form-label">
                        Experience Level
                    </label>
                    <select
                        id="filter-experience"
                        className={selectClass(Boolean(filters.experience))}
                        value={filters.experience}
                        onChange={(e) => update('experience', e.target.value)}
                    >
                        {EXPERIENCE_LEVELS.map(level => (
                            <option key={level.value} value={level.value}>
                                {level.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="filter-location" className="form-label">
                        Location
                    </label>
                    <input
                        id="filter-location"
                        type="text"
                        className={fieldClass(Boolean(filters.location))}
                        placeholder="City, state, or country..."
                        value={filters.location}
                        onChange={(e) => update('location', e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="filter-min-salary" className="form-label">
                        Salary Range
                    </label>
                    <div className="row g-2">
                        <div className="col-6">
                            <input
                                id="filter-min-salary"
                                type="number"
                                min="0"
                                className={fieldClass(Boolean(filters.min_salary))}
                                placeholder="Min"
                                aria-label="Minimum salary"
                                value={filters.min_salary}
                                onChange={(e) => update('min_salary', e.target.value)}
                            />
                        </div>
                        <div className="col-6">
                            <input
                                id="filter-max-salary"
                                type="number"
                                min="0"
                                className={fieldClass(Boolean(filters.max_salary))}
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
                        <label htmlFor="filter-sort-by" className="form-label">
                            Sort By
                        </label>
                        <select
                            id="filter-sort-by"
                            className="form-select"
                            value={filters.sort_by}
                            onChange={(e) => update('sort_by', e.target.value)}
                        >
                            {SORT_OPTIONS.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="col-5">
                        <label htmlFor="filter-sort-order" className="form-label">
                            Order
                        </label>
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
