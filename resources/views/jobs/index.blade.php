@extends('layouts.app')

@section('content')
<div class="container py-5">
    <h1 class="mb-4">Find Your Dream Job</h1>
    
    <!-- Search and Filter Section -->
    <div class="bg-white rounded-lg shadow-sm p-4 mb-5">
        <form method="GET" action="{{ route('jobs.index') }}" class="row g-3">
            <div class="col-md-4">
                <input type="text" name="search" class="form-control" placeholder="Search jobs..." value="{{ request('search') }}">
            </div>
            <div class="col-md-3">
                <select name="category" class="form-select">
                    <option value="">All Categories</option>
                    @foreach($categories as $category)
                    <option value="{{ $category }}" {{ request('category') == $category ? 'selected' : '' }}>
                        {{ $category }}
                    </option>
                    @endforeach
                </select>
            </div>
            <div class="col-md-3">
                <input type="text" name="location" class="form-control" placeholder="Location..." value="{{ request('location') }}">
            </div>
            <div class="col-md-2">
                <button type="submit" class="btn btn-primary w-100">Search</button>
            </div>
        </form>
    </div>
    
    <!-- Job Listings -->
    <div class="row">
        @forelse($jobs as $job)
        <div class="col-md-6 mb-4">
            <div class="card h-100">
                <div class="card-body">
                    <h5 class="card-title">
                        <a href="{{ route('jobs.show', $job->id) }}" class="text-decoration-none">
                            {{ $job->title }}
                        </a>
                    </h5>
                    <h6 class="card-subtitle mb-2 text-muted">
                        {{ $job->company->name }} • {{ $job->location }}
                    </h6>
                    <p class="card-text">{{ Str::limit($job->description, 200) }}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="badge bg-secondary">{{ $job->job_type }}</span>
                        <a href="{{ route('jobs.show', $job->id) }}" class="btn btn-sm btn-outline-primary">View Details</a>
                    </div>
                </div>
            </div>
        </div>
        @empty
        <div class="col-12">
            <div class="alert alert-info">No jobs found matching your criteria.</div>
        </div>
        @endforelse
    </div>
    
    <!-- Pagination -->
    <div class="d-flex justify-content-center mt-5">
        {{ $jobs->links() }}
    </div>
</div>
@endsection