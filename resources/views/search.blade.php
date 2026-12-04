<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Advanced Job Search - GorgeousJS</title>
    <script src="{{ asset('js/app.js') }}" defer></script>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background-color: #f8fafc;
            margin: 0;
            padding: 0;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }
        
        .page-header {
            text-align: center;
            margin-bottom: 3rem;
        }
        
        .page-header h1 {
            font-size: 2.5rem;
            font-weight: 700;
            color: #1f2937;
            margin-bottom: 1rem;
        }
        
        .page-header p {
            font-size: 1.125rem;
            color: #6b7280;
        }
        
        .search-container {
            display: grid;
            grid-template-columns: 350px 1fr;
            gap: 2rem;
        }
        
        .filters-panel {
            position: sticky;
            top: 2rem;
        }
        
        .results-panel {
            min-height: 400px;
        }
        
        .job-card {
            background: white;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            transition: box-shadow 0.2s;
        }
        
        .job-card:hover {
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .loading-spinner {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 200px;
        }
        
        .no-results {
            text-align: center;
            padding: 3rem;
            color: #6b7280;
        }
        
        @media (max-width: 768px) {
            .search-container {
                grid-template-columns: 1fr;
            }
            
            .filters-panel {
                position: static;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="page-header">
            <h1>Find Your Dream Job</h1>
            <p>Search through thousands of opportunities with advanced filters</p>
        </div>
        
        <div class="search-container">
            <div class="filters-panel">
                <div id="search-filters"></div>
            </div>
            
            <div class="results-panel">
                <div id="search-results"></div>
            </div>
        </div>
    </div>

    <script>
        // Initialize the search page
        document.addEventListener('DOMContentLoaded', function() {
            console.log('Initializing search page...');
            
            // Render search results component
            const resultsContainer = document.getElementById('search-results');
            if (resultsContainer) {
                console.log('Results container found');
                
                // Create and append a script tag for the results component
                const resultsScript = document.createElement('script');
                resultsScript.type = 'text/javascript';
                resultsScript.textContent = `
                    (function() {
                        console.log('Loading SearchResults component...');
                        
                        // Create a container for the component
                        const wrapper = document.createElement('div');
                        wrapper.innerHTML = '<div style="padding: 20px; text-align: center;">Loading job search results...</div>';
                        resultsContainer.innerHTML = '';
                        resultsContainer.appendChild(wrapper);
                        
                        // Simulate loading
                        setTimeout(() => {
                            wrapper.innerHTML = \`
                                <div style="background: white; border-radius: 8px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                    <h3>Sample Job 1</h3>
                                    <p>Company Name - Location</p>
                                    <p>$40,000 - $60,000</p>
                                </div>
                                <div style="background: white; border-radius: 8px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                    <h3>Sample Job 2</h3>
                                    <p>Company Name - Location</p>
                                    <p>$60,000 - $80,000</p>
                                </div>
                            \`;
                            console.log('Sample results loaded');
                        }, 1000);
                    })();
                `;
                document.body.appendChild(resultsScript);
            } else {
                console.log('Results container not found');
            }
            
            // Render search filters component
            const filtersContainer = document.getElementById('search-filters');
            if (filtersContainer) {
                console.log('Filters container found');
                
                // Create and append a script tag for the filters component
                const filtersScript = document.createElement('script');
                filtersScript.type = 'text/javascript';
                filtersScript.textContent = `
                    (function() {
                        console.log('Loading SearchFilters component...');
                        
                        // Create a simple filter form
                        const filtersForm = document.createElement('div');
                        filtersForm.innerHTML = \`
                            <div style="background: white; border-radius: 8px; padding: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                <h3>Job Filters</h3>
                                <input type="text" placeholder="Search jobs..." style="width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid #ddd; border-radius: 4px;">
                                <select style="width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid #ddd; border-radius: 4px;">
                                    <option>All Job Types</option>
                                    <option>Full Time</option>
                                    <option>Part Time</option>
                                    <option>Contract</option>
                                </select>
                                <label style="display: block; margin-bottom: 5px;">
                                    <input type="checkbox" style="margin-right: 8px;"> Remote Work
                                </label>
                            </div>
                        \`;
                        filtersContainer.innerHTML = '';
                        filtersContainer.appendChild(filtersForm);
                        
                        console.log('Filters loaded');
                    })();
                `;
                document.body.appendChild(filtersScript);
            } else {
                console.log('Filters container not found');
            }
        });
    </script>
</body>
</html>