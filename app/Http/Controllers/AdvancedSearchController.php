<?php

namespace App\Http\Controllers;

use App\Models\BoardJob;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\JsonResponse;

class AdvancedSearchController extends Controller
{
    /**
     * Search jobs with advanced filtering
     */
    public function search(Request $request): JsonResponse
    {
        try {
            $query = BoardJob::with(['company'])
                ->where('status', 1) // 1 = active status
                ->whereNull('deleted_at');

            // Keyword / job type / remote / experience / location / salary / company filters.
            // Implemented once on the BoardJob model and shared with /api/show-jobs.
            $query->advancedFilter($request->only([
                'search', 'title', 'job_type', 'category', 'is_remote', 'experience',
                'location', 'min_salary', 'max_salary', 'company_id',
            ]));

            // Apply sorting (only whitelisted columns may be used in ORDER BY)
            $query->advancedSort($request->get('sort_by'), $request->get('sort_order'));

            // Get paginated results
            $perPage = $request->get('per_page', 12);
            $jobs = $query->paginate($perPage);

            $categories = BoardJob::where('status', 1)
                            ->whereNull('deleted_at')
                            ->whereNotNull('category')
                            ->where('category', '<>', '')
                            ->distinct()
                            ->orderBy('category')
                            ->pluck('category')
                            ->values();

            return response()->json([
                'success' => true,
                'jobs' => $jobs,
                'filters' => [
                    'job_types' => $this->getJobTypes(),
                    'experience_levels' => $this->getExperienceLevels(),
                    'locations' => $this->getLocations(),
                    'companies' => $this->getCompanies(),
                    'salary_range' => $this->getSalaryRange(),
                    'categories' => $categories
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error searching jobs: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get available filter options
     */
    public function getFilters(): JsonResponse
    {
        try {
            return response()->json([
                'success' => true,
                'filters' => [
                    'job_types' => $this->getJobTypes(),
                    'experience_levels' => $this->getExperienceLevels(),
                    'locations' => $this->getLocations(),
                    'companies' => $this->getCompanies(),
                    'salary_range' => $this->getSalaryRange()
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error getting filters: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all available job types
     */
    private function getJobTypes()
    {
        return [
            ['value' => 'full-time', 'label' => 'Full Time'],
            ['value' => 'part-time', 'label' => 'Part Time'],
            ['value' => 'contract', 'label' => 'Contract'],
            ['value' => 'internship', 'label' => 'Internship']
        ];
    }

    /**
     * Get all available experience levels
     */
    private function getExperienceLevels()
    {
        return [
            ['value' => 'entry', 'label' => 'Entry Level (0-2 years)'],
            ['value' => 'mid', 'label' => 'Mid Level (3-5 years)'],
            ['value' => 'senior', 'label' => 'Senior Level (6+ years)']
        ];
    }

    /**
     * Get all available locations
     */
    private function getLocations()
    {
        return BoardJob::distinct()
            ->whereNotNull('location')
            ->where('status', 1)
            ->pluck('location')
            ->map(function($location) {
                return [
                    'value' => $location,
                    'label' => $location
                ];
            })
            ->values()
            ->toArray();
    }

    /**
     * Get all companies
     */
    private function getCompanies()
    {
        return Company::select('id', 'title as label')
            ->orderBy('title')
            ->get()
            ->map(function($company) {
                return [
                    'value' => $company->id,
                    'label' => $company->title
                ];
            })
            ->toArray();
    }

    /**
     * Get salary range
     */
    private function getSalaryRange()
    {
        $minSalary = BoardJob::where('status', 1)->min('salary') ?? 0;
        $maxSalary = BoardJob::where('status', 1)->max('salary') ?? 1000000;
        
        return [
            'min' => floor($minSalary / 10000) * 10000,
            'max' => ceil($maxSalary / 10000) * 10000
        ];
    }
}