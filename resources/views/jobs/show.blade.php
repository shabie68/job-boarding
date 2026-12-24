@extends('layouts.app')

@section('content')
<div class="container py-5">
    <div class="row">
        <div class="col-lg-8">
            <div class="card mb-4">
                <div class="card-body">
                    <h2 class="card-title mb-3">{{ $job->title }}</h2>
                    <div class="d-flex flex-wrap justify-content-between align-items-center mb-3">
                        <h5 class="card-subtitle mb-0 text-muted">{{ $job->company->title }}</h5>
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
                            <p>{{ $job->requirements }}</p>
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
                    <h4 class="card-title mb-3">About {{ $job->company->title }}</h4>
                    <div class="card-text">
                        {!! $job->company->description !!}
                    </div>
                    
                    @if($job->company->website)
                    <a href="{{ $job->company->website }}" class="btn btn-sm btn-outline-primary" target="_blank">Visit Website</a>
                    @endif
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title mb-3">Share This Job</h5>
                    <div class="d-flex flex-wrap gap-2">
                        <a href="https://www.facebook.com/sharer/sharer.php?u={{ urlencode(request()->fullUrl()) }}"
                        target="_blank" rel="noopener noreferrer"
                        class="btn btn-sm btn-outline-primary">Facebook</a>

                        <a href="https://twitter.com/intent/tweet?url={{ urlencode(request()->fullUrl()) }}&text={{ urlencode($job->title) }}"
                        target="_blank" rel="noopener noreferrer"
                        class="btn btn-sm btn-outline-info">X / Twitter</a>

                        <a href="https://www.linkedin.com/sharing/share-offsite/?url={{ urlencode(request()->fullUrl()) }}"
                        target="_blank" rel="noopener noreferrer"
                        class="btn btn-sm btn-outline-success">LinkedIn</a>

                        <button type="button" class="btn btn-sm btn-outline-secondary"
                                onclick="navigator.clipboard.writeText(window.location.href).then(() => this.textContent = 'Copied!')">
                            Copy Link
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection