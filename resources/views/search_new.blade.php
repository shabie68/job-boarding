@extends('layouts.app')

{{--
    The search UI is rendered by React (resources/js/components/JobSearch.jsx),
    which app.js mounts into #app for every /search* URL.

    NOTE: never put JSX ({{ ... }}) directly in a Blade file – Blade would treat
    it as an echo statement and compile it into PHP ("Unknown named parameter $search").
--}}

@section('styles')
<style>
    .job-search-filters {
        position: sticky;
        top: 1rem;
    }

    @media (max-width: 991.98px) {
        .job-search-filters {
            position: static;
        }
    }

    .job-card {
        transition: box-shadow .2s ease;
        cursor: pointer;
    }

    .job-card:hover {
        box-shadow: 0 .5rem 1rem rgba(0, 0, 0, .15) !important;
    }
</style>
@endsection
