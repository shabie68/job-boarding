<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interactive Search Test</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background-color: #f8fafc;
            margin: 0;
            padding: 2rem;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        .search-container {
            display: grid;
            grid-template-columns: 300px 1fr;
            gap: 2rem;
        }
        .filters-panel {
            background: white;
            padding: 1.5rem;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .results-panel {
            background: white;
            padding: 1.5rem;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .job-card {
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 1.5rem;
            margin-bottom: 1rem;
        }
        .job-card h3 {
            margin: 0 0 0.5rem 0;
            color: #1f2937;
        }
        .job-card p {
            margin: 0.25rem 0;
            color: #6b7280;
        }
        .input-group {
            margin-bottom: 1rem;
        }
        .input-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
        }
        .input-group input,
        .input-group select {
            width: 100%;
            padding: 0.5rem;
            border: 1px solid #d1d5db;
            border-radius: 4px;
        }
        .btn {
            background: #3b82f6;
            color: white;
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        .btn:hover {
            background: #2563eb;
        }
    </style>
</head>
<body>
<div class="container">
        <h1>Interactive Search Test</h1>
        <p>This page tests the search functionality with API calls</p>
        
        <div class="search-container">
            <div class="filters-panel">
                <h3>Filters</h3>
                <div class="input-group">
                    <label>Search</label>
                    <input type="text" id="search-input" placeholder="Search jobs...">
                </div>
                <div class="input-group">
                    <label>Job Type</label>
                    <select id="job-type">
                        <option value="">All Types</option>
                        <option value="full-time">Full Time</option>
                        <option value="part-time">Part Time</option>
                        <option value="contract">Contract</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>
                        <input type="checkbox" id="remote-work"> Remote Work
                    </label>
                </div>
                <div class="input-group">
                    <label>Location</label>
                    <input type="text" id="location-input" placeholder="City, State">
                </div>
                <button class="btn" onclick="performSearch()">Search</button>
                <button class="btn" onclick="clearFilters()" style="background: #6b7280; margin-left: 0.5rem;">Clear</button>
            </div>
            
            <div class="results-panel">
                <h3>Search Results</h3>
                <div id="search-results">
                    <p>Search results will appear here...</p>
                </div>
            </div>
        </div>
    </div>

    <script>
        function performSearch() {
            const searchInput = document.getElementById('search-input').value;
            const jobType = document.getElementById('job-type').value;
            const isRemote = document.getElementById('remote-work').checked;
            const location = document.getElementById('location-input').value;
            
            // Build query parameters
            const params = new URLSearchParams();
            if (searchInput) params.append('search', searchInput);
            if (jobType) params.append('job_type', jobType);
            if (isRemote) params.append('is_remote', 'true');
            if (location) params.append('location', location);
            
            // Show loading state
            const resultsDiv = document.getElementById('search-results');
            resultsDiv.innerHTML = '<p>Loading results...</p>';
            
            // Make API call
            fetch(`/api/jobs/search?${params}`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .then(data => {
                    displayResults(data);
                })
                .catch(error => {
                    console.error('Error:', error);
                    resultsDiv.innerHTML = '<p style="color: #ef4444;">Error loading results. Please try again.</p>';
                });
        }
        
        function displayResults(data) {
            const resultsDiv = document.getElementById('search-results');
            
            if (!data || !data.data || data.data.length === 0) {
                resultsDiv.innerHTML = '<p style="color: #6b7280;">No results found. Try different search criteria.</p>';
                return;
            }
            
            const html = data.data.map(job => `
                <div class="job-card">
                    <h3>${job.title || 'Job Title'}</h3>
                    <p><strong>Company:</strong> ${job.company || 'N/A'}</p>
                    <p><strong>Location:</strong> ${job.location || 'N/A'}</p>
                    <p><strong>Type:</strong> ${job.job_type || 'N/A'}</p>
                    <p><strong>Salary:</strong> ${job.min_salary || 'N/A'} - ${job.max_salary || 'N/A'}</p>
                    <p><strong>Posted:</strong> ${new Date(job.created_at).toLocaleDateString()}</p>
                </div>
            `).join('');
            
            resultsDiv.innerHTML = html;
        }
        
        function clearFilters() {
            document.getElementById('search-input').value = '';
            document.getElementById('job-type').value = '';
            document.getElementById('remote-work').checked = false;
            document.getElementById('location-input').value = '';
            document.getElementById('search-results').innerHTML = '<p>Search results will appear here...</p>';
        }
        
        // Add Enter key support for search
        document.getElementById('search-input').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        document.getElementById('location-input').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    </script>
</body>
</html>>