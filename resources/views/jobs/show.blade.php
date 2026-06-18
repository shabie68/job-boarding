@extends('layouts.app')

@section('content')
<div class="container py-5">
    <div class="row">
        <div class="col-lg-8">
            <div class="card mb-4">
                <div class="card-body">
                    <h2 class="card-title mb-3">{{ $job->title }}</h2>
                    <div class="d-flex flex-wrap justify-content-between align-items-center mb-3">
                        <h5 class="card-subtitle mb-0 text-muted">{{ $job->company->name }}</h5>
                        <div>
                            <span class="badge bg-primary me-2">{{ $job->job_type }}</span>
                            <span class="badge bg-secondary">{{ $job->location }}</span>
                        </div>
                    </div>
                    
                    @if($job->salary_range)
                    <div class="mb-3">
                        <strong>Salary:</strong> {{ $job->salary_range }}
                    </div>
                    @endif
                    
                    <div class="mb-3">
                        <strong>Posted:</strong> {{ \Carbon\Carbon::parse($job->created_at)->format('F d, Y') }}
                    </div>
                    
                    <hr>
                    
                    <h4 class="mb-3">Job Description</h4>
                    <div class="mb-4">
                        {{ $job->description }}
                    </div>
                    
                    @if($job->requirements)
                    <h4 class="mb-3">Requirements</h4>
                    <div class="mb-4">
                        <ul>
                            @foreach($job->requirements as $requirement)
                            <li>{{ $requirement }}</li>
                            @endforeach
                        </ul>
                    </div>
                    @endif
                    
                    @if($job->skills->count() > 0)
                    <h4 class="mb-3">Required Skills</h4>
                    <div class="mb-4">
                        @foreach($job->skills as $skill)
                        <span class="badge bg-info me-1 mb-1">{{ $skill->name }}</span>
                        @endforeach
                    </div>
                    @endif
                    
                    <div class="d-grid gap-2 d-md-flex justify-content-md-start">
                        <a href="#" class="btn btn-primary">Apply Now</a>
                        <button class="btn btn-outline-secondary">Save Job</button>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="col-lg-4">
            <div class="card mb-4">
                <div class="card-body">
                    <h4 class="card-title mb-3">About {{ $job->company->name }}</h4>
                    <p class="card-text">{{ $job->company->description }}</p>
                    
                    @if($job->company->website)
                    <a href="{{ $job->company->website }}" class="btn btn-sm btn-outline-primary" target="_blank">Visit Website</a>
                    @endif
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title mb-3">Share This Job</h5>
                    <div class="d-flex gap-2">
                        <a href="#" class="btn btn-sm btn-outline-primary"><i class="fab fa-facebook"></i></a>
                        <a href="#" class="btn btn-sm btn-outline-info"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="btn btn-sm btn-outline-success"><i class="fab fa-linkedin"></i></a>
                        <a href="#" class="btn btn-sm btn-outline-dark"><i class="fas fa-link"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection