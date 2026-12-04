<?php

require_once __DIR__ . '/vendor/autoload.php';

use Illuminate\Http\Request;
use App\Http\Controllers\AdvancedSearchController;

// Create a mock request
$request = Request::create('/api/jobs/search', 'GET', ['search' => 'developer']);

// Create controller instance
$controller = new AdvancedSearchController();

// Call the search method
try {
    $response = $controller->search($request);
    echo "Search Response:\n";
    echo $response->getContent();
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}