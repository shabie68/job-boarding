@extends('layouts.simple-layout')

@section('content')
<!-- Hero Section -->
<section class="hero">
    <div class="container">
        <h1 class="hero-title">Find Your Dream Job</h1>
        <p class="hero-subtitle mb-4">Discover thousands of opportunities from top companies</p>
        <div class="hero-search">
            <form class="d-flex justify-content-center" method="GET" action="{{ url('/jobs') }}">
                <input type="search" class="form-control me-2" style="width: 400px;" placeholder="Job title, keywords, or company" name="search">
                <button type="submit" class="btn btn-light btn-lg">Search Jobs</button>
            </form>
        </div>
    </div>
</section>

<!-- Featured Jobs -->
<section class="section">
    <div class="container">
        <h2 class="section-title mb-5">Featured Jobs</h2>
        
        <div class="row">
            <div class="col-md-6 mb-4">
                <div class="card h-100">
                    <div class="card-body">
                        <h3 class="card-title text-primary">Senior Frontend Developer</h3>
                        <p class="text-secondary mb-1">TechCorp Inc.</p>
                        <div class="d-flex gap-2 mb-2">
                            <span class="badge bg-primary">Remote</span>
                            <span class="badge bg-secondary">Full-time</span>
                            <span class="badge bg-success">₹1,200,000</span>
                        </div>
                        <p class="text-secondary mb-3">We are looking for an experienced frontend developer...</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-secondary">Posted 2 days ago</small>
                            <a href="{{ url('/jobs/1') }}" class="btn btn-primary btn-sm">View Details</a>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="col-md-6 mb-4">
                <div class="card h-100">
                    <div class="card-body">
                        <h3 class="card-title text-primary">UI/UX Designer</h3>
                        <p class="text-secondary mb-1">Design Studio</p>
                        <div class="d-flex gap-2 mb-2">
                            <span class="badge bg-primary">On-site</span>
                            <span class="badge bg-secondary">Full-time</span>
                            <span class="badge bg-success">₹900,000</span>
                        </div>
                        <p class="text-secondary mb-3">Join our creative team and design amazing user experiences...</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-secondary">Posted 1 week ago</small>
                            <a href="{{ url('/jobs/2') }}" class="btn btn-primary btn-sm">View Details</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="text-center mt-4">
            <a href="{{ url('/jobs') }}" class="btn btn-primary">View All Jobs</a>
        </div>
    </div>
</section>
@endsection

@section('scripts')
<style>
    .hero-search {
        margin-top: 2rem;
    }
    
    @media (max-width: 768px) {
        .hero-search input {
            width: 100%;
            margin-bottom: 1rem;
        }
    }
</style>
@endsection