<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>GorgeousJS - Job Board</title>
        
        <!-- Bootstrap CSS -->
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        
        <style>
            :root {
                --primary-color: #2c3e50;
                --secondary-color: #3498db;
                --success-color: #27ae60;
                --bg-primary: #ffffff;
                --text-primary: #2c3e50;
                --text-secondary: #7f8c8d;
            }
            
            body {
                font-family: 'Nunito', sans-serif;
                background-color: var(--bg-primary);
                color: var(--text-primary);
            }
            
            .navbar {
                background-color: var(--bg-primary) !important;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            
            .navbar-brand {
                font-weight: 700;
                color: var(--primary-color) !important;
            }
            
            .nav-link {
                color: var(--text-secondary) !important;
                transition: color 0.3s;
            }
            
            .nav-link:hover {
                color: var(--primary-color) !important;
            }
            
            .hero {
                background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                color: white;
                padding: 3rem 0;
                text-align: center;
            }
            
            .hero h1 {
                font-size: 2.5rem;
                font-weight: 800;
            }
            
            .section {
                padding: 3rem 0;
            }
            
            .footer {
                background-color: var(--primary-color);
                color: white;
                padding: 2rem 0;
                margin-top: 3rem;
            }
            
            .btn-primary {
                background-color: var(--primary-color);
                border-color: var(--primary-color);
            }
            
            .btn-primary:hover {
                background-color: #34495e;
                border-color: #34495e;
            }
        </style>
    </head>
    <body>
        <!-- Navigation -->
        <nav class="navbar navbar-expand-lg navbar-light">
            <div class="container">
                <a class="navbar-brand" href="{{ url('/') }}">
                    <i class="fas fa-briefcase me-2"></i>
                    GorgeousJS
                </a>
                
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link" href="{{ url('/') }}">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="{{ url('/jobs') }}">Jobs</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="{{ url('/companies') }}">Companies</a>
                        </li>
                        @auth
                            <li class="nav-item">
                                <a class="nav-link" href="{{ url('/dashboard') }}">Dashboard</a>
                            </li>
                        @else
                            <li class="nav-item">
                                <a class="nav-link" href="{{ url('/login') }}">Login</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="{{ url('/register') }}">Register</a>
                            </li>
                        @endauth
                    </ul>
                </div>
            </div>
        </nav>

        <!-- Main Content -->
        <main>
            @yield('content')
        </main>

        <!-- Footer -->
        <footer class="footer">
            <div class="container">
                <div class="row">
                    <div class="col-md-4">
                        <h5 class="mb-3">About GorgeousJS</h5>
                        <p>Professional job board platform.</p>
                    </div>
                    
                    <div class="col-md-4">
                        <h5 class="mb-3">Quick Links</h5>
                        <ul class="list-unstyled">
                            <li><a href="{{ url('/jobs') }}" class="text-light">Browse Jobs</a></li>
                            <li><a href="{{ url('/companies') }}" class="text-light">Companies</a></li>
                        </ul>
                    </div>
                    
                    <div class="col-md-4">
                        <h5 class="mb-3">Contact</h5>
                        <p class="text-light">
                            <i class="fas fa-envelope me-2"></i>info@gorgeousjs.com
                        </p>
                    </div>
                </div>
                
                <div class="text-center mt-3">
                    <p class="mb-0">&copy; {{ date('Y') }} GorgeousJS. All rights reserved.</p>
                </div>
            </div>
        </footer>

        <!-- Scripts -->
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    </body>
</html>