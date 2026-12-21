<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Company;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class CompanyController extends Controller
{
    
    public function show(): JsonResponse {

    	$companies = Company::paginate(1);
        $hasCompany = false;
        if(auth()->user()->company) {
            $hasCompany = true;
        }

    	return response()->json([
    		"companies" => $companies,
            "user" => auth()->user(),
            "role" => auth()->user()->role,
            "hasCompany" => $hasCompany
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

    public function getRecentCompanies(): JsonResponse {

        $companies = Company::limit(3)->get();
        return response()->json([
            "companies" => $companies
        ]);
    }
}
