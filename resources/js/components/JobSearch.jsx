import React, { useEffect, useState } from 'react';
import SearchFilters, { DEFAULT_FILTERS } from './SearchFilters';
import SearchResults from './SearchResults';

const TRUTHY = ['1', 'true', 'on', 'yes'];

/**
 * Allows deep-linking to a filtered search, e.g. /search-new?search=php&is_remote=1
 */
const filtersFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    const initial = { ...DEFAULT_FILTERS };

    Object.keys(initial).forEach((key) => {
        if (!params.has(key)) return;

        const value = params.get(key);
        initial[key] = key === 'is_remote' ? TRUTHY.includes(String(value).toLowerCase()) : value;
    });

    return initial;
};

const JobSearch = () => {
    const [filters, setFilters] = useState(filtersFromUrl);
    const [debouncedFilters, setDebouncedFilters] = useState(filters);
    const [page, setPage] = useState(1);
    const [categories, setCategories] = useState([]);

    // Debounce so typing in the keyword/location fields does not fire a request per keystroke.
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedFilters(filters), 400);
        return () => clearTimeout(timer);
    }, [filters]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('/api/jobs/search?per_page=1');
                const data = await response.json();

                if (data.success && data.filters?.categories) {
                    setCategories(data.filters.categories);
                }
            } catch (error) {
                console.error('Unable to load job categories:', error);
            }
        };

        fetchCategories();
    }, []);

    const handleFiltersChange = (nextFilters) => {
        setFilters(nextFilters);
        setPage(1);
    };

    return (
        <div className="job-search-page">
            <div className="text-center py-4">
                <h1 className="display-6 fw-bold mb-2">Find Your Dream Job</h1>
                <p className="text-muted mb-0">Search through thousands of opportunities with advanced filters</p>
            </div>

            <div className="row g-4 pb-5">
                <div className="col-lg-4">
                    <div className="job-search-filters">
                        <SearchFilters
                            filters={filters}
                            categories={categories}
                            onFiltersChange={handleFiltersChange}
                        />
                    </div>
                </div>
                <div className="col-lg-8">
                    <SearchResults filters={debouncedFilters} page={page} onPageChange={setPage} />
                </div>
            </div>
        </div>
    );
};

export default JobSearch;
