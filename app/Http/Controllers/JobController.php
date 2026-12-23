<?php

namespace App\Http\Controllers;

use App\Models\BoardJob;
use App\Models\Company;
use Illuminate\Http\Request;

class JobController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = BoardJob::with('company')->where('status', 1);
        
        // Search functionality
        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function($q) use ($search) {
                $q->where('title', 'like', '%' . $search . '%')
                  ->orWhere('description', 'like', '%' . $search . '%')
                  ->orWhereHas('company', function($companyQuery) use ($search) {
                      $companyQuery->where('name', 'like', '%' . $search . '%');
                  });
            });
        }
        
        // Filter by category
        if ($request->has('category')) {
            $query->where('category', $request->input('category'));
        }
        
        // Filter by location
        if ($request->has('location')) {
            $query->where('location', 'like', '%' . $request->input('location') . '%');
        }
        
        // Filter by job type
        if ($request->has('job_type')) {
            $query->where('job_type', $request->input('job_type'));
        }
        
        $jobs = $query->latest()->paginate(10);
        
        // Get unique categories for filter dropdown
        $categories = BoardJob::where('status', 1)
                        ->whereNotNull('category')
                        ->where('category', '<>', '')
                        ->distinct()
                        ->pluck('category')
                        ->sort()
                        ->values();
        
        return view('jobs.index', compact('jobs', 'categories'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $job = BoardJob::with('company', 'skills')->findOrFail($id);
        return view('jobs.show', compact('job'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}