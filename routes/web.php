<?php

use Illuminate\Support\Facades\Route;
use App\Models\BoardJob;


/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Route::get('/', function () {
//     return view('welcome');
// });


Route::get('/', function () {
    $categories = BoardJob::query()
        ->where('status', 1)
        ->whereNotNull('category')
        ->where('category', '<>', '')
        ->select('category')
        ->selectRaw('COUNT(*) as jobs_count')
        ->groupBy('category')
        ->orderBy('category')
        ->get();

    $recentJobs = BoardJob::with('company')
        ->where('status', 1)
        ->latest()
        ->take(6)
        ->get();

    return view('welcome', compact('categories', 'recentJobs'));
});



Route::get('test', function () {
    event(new App\Events\StatusLiked('Someone'));
    return "Event has been sent!";
});
Route::get('/companies/{any?}', function () {
    return view('home');
})->where('any', '.*');

Auth::routes();

// Job routes
Route::get('/jobs', [App\Http\Controllers\JobController::class, 'index'])->name('jobs.index');
Route::get('/jobs/{id}', [App\Http\Controllers\JobController::class, 'show'])->name('jobs.show');

// Advanced search route
Route::get('/search', function () {
    return view('search');
})->name('search');

// Test route for search page
Route::get('/test-search', function () {
    return response('Search page loaded successfully')->withHeaders([
        'Content-Type' => 'text/plain'
    ]);
})->name('test.search');

// Debug route for search
Route::get('/debug-search', function () {
    return response('Search route working!')->withHeaders([
        'Content-Type' => 'text/plain'
    ]);
})->name('debug.search');

// Simple test route
Route::get('/test-simple', function () {
    return view('test_simple');
})->name('test.simple');

// Debug view route
Route::get('/debug-view', function () {
    return response('search view name')->withHeaders([
        'Content-Type' => 'text/plain'
    ]);
})->name('debug.view');

// Test new search template
Route::get('/search-new', function () {
    return view('search_new');
})->name('search.new');

// Test final search template
Route::get('/search-final', function () {
    return view('search_final');
})->name('search.final');

// Interactive search test page
Route::get('/search-interactive', function () {
    return view('test_search_interactive');
})->name('search.interactive');

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');