<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware(["auth:sanctum", "role"])->post('/add-job', [App\Http\Controllers\BoardJobController::class, 'store'])->name('add.job');

Route::get('get-user', function() {
	return auth()->user();
  })->name('get.user');

Broadcast::routes(['middleware' => 'auth:sanctum']);

Route::post("add-job-data/", [App\Http\Controllers\SubmissionController::class, 'addJobData'])->name('add.job.data');
Route::get("get-recent-companies", [App\Http\Controllers\CompanyController::class, 'getRecentCompanies'])->name('get.recent.companies');

Route::put("save-profile/", [App\Http\Controllers\ProfileController::class, 'saveProfile'])->name('save.profile');
Route::get("get-profile/", [App\Http\Controllers\ProfileController::class, 'getProfile'])->name('get.profile');
Route::get("show-jobs", [App\Http\Controllers\BoardJobController::class, 'show'])->name('show.jobs');
Route::get("filter-jobs", [App\Http\Controllers\BoardJobController::class, 'filterJobs'])->name('filter.jobs');
Route::put("apply/candidate/{user_id}/job/{board_id}", [App\Http\Controllers\SubmissionController::class, 'saveData'])->name('apply.candidate');
Route::get("get-submissions", [App\Http\Controllers\SubmissionController::class, 'getSubmissions'])->name('get.submissions');
Route::post('start-chat', [App\Http\Controllers\BoardJobController::class, 'startChat'])->name('start.chat');

Route::post('send-msg', [App\Http\Controllers\BoardJobController::class, 'sendMessage'])->name('send.message');

Route::post('accept/submission/{board_id}', [App\Http\Controllers\SubmissionController::class, 'acceptCandidate'])->name('accept.candidate');
Route::get('get-user-role', function() {
	return response()->json([
		"role" => auth()->user()->role
	]);
  })->name('get.user.role');

Route::middleware('auth:sanctum')->get("single-job/{id}", [App\Http\Controllers\BoardJobController::class, 'getJob'])->name('get.job');

// Advanced Search Routes
Route::get('jobs/search', [App\Http\Controllers\AdvancedSearchController::class, 'search']);
Route::get('jobs/filters', [App\Http\Controllers\AdvancedSearchController::class, 'getFilters']);

Route::group(['prefix' => 'company', 'as' => 'company'], function() {
	Route::get('show-companies', [\App\Http\Controllers\CompanyController::class, 'show'])->name('show.company');
	Route::get('show-company/{id}', [\App\Http\Controllers\CompanyController::class, 'showCompany'])
    ->name('show.single.company');
	Route::put('/store', [\App\Http\Controllers\CompanyController::class, 'store'])->name('add.company');
	Route::put('add-review/{id}', [\App\Http\Controllers\CompanyController::class, 'addReview'])->name('review.company');
});