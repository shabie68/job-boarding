<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Company;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class CompanyController extends Controller
{

    public function show(): JsonResponse
    {
        $companies = Company::latest()->paginate(12);

        $user = auth()->user();

        $hasCompany = $user ? $user->company()->exists() : false;

        return response()->json([
            "companies" => $companies,
            "user" => $user,
            "role" => $user?->role,
            "hasCompany" => $hasCompany
        ]);
    }

    public function showCompany($id): JsonResponse
    {
        $company = Company::find($id);

        if (!$company) {
            return response()->json([
                'message' => 'Company not found.',
            ], 404);
        }

        return response()->json([
            'company' => $company,
        ]);
    }

    public function store(Request $request): JsonResponse {

        $logo = null;

        if ($request->hasFile('logo')) {
            $destinationPath = public_path('uploads/images');

            if (!is_dir($destinationPath)) {
                mkdir($destinationPath, 0755, true);
            }

            $logo = $request->file('logo')->getClientOriginalName();
            $request->file('logo')->move($destinationPath, $logo);
        }

    	$company = Company::create([
            "user_id" => auth()->user()->id,
            "logo" => $logo,
    		"title" => $request->title,
    		"description" => $request->description,
    		"locations" => $request->locations,
    		"total_employees" => $request->total_employees,
    		"website" => $request->website_url,
    		"contact_information" => $request->contact_information,
    		"industry" => $request->industry
    	]);

        return response()->json([
            "company" => $company,
            "user" => auth()->user()
        ]);
    }

    public function addReview(Request $request, $id) {

        $company = Company::find($id);

        $feedback = $company->feedback;

        if(!$feedback) {
            $feedback = [];
        }

        $feedback[] = json_decode($request->feedback, true);

        $company->update([
            "feedback" => $feedback
        ]);

        return response()->json([
            "company" => $company,
        ]);
    }


    public function getRecentCompanies(): JsonResponse
    {
        $companies = Company::query()
            ->latest()
            ->limit(3)
            ->get([
                'id',
                'title',
                'logo',
                'description',
                'locations',
                'industry',
            ]);

        return response()->json([
            'companies' => $companies,
        ]);
    }

}
