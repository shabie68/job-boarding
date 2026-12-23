<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BoardJob extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $guarded = [];

    public function skills() {
    	return $this->hasMany(Skill::class);
    }

    public function submissions() {
    	return $this->hasMany(Submission::class);
    }

    public function company() {
    	return $this->belongsTo(Company::class);
    }

    /** Columns that may be used in ORDER BY – anything else falls back to the default. */
    public const SORTABLE = ['created_at', 'salary', 'title', 'min_experience'];

    /**
     * Advanced search filters, shared by /api/show-jobs and /api/jobs/search so both
     * endpoints behave identically.
     *
     * Accepted keys: search|title, job_type, is_remote, experience, location,
     * min_salary, max_salary, company_id. Empty values are ignored, so callers can
     * simply pass the request input.
     */
    public function scopeAdvancedFilter(Builder $query, array $filters): Builder
    {
        // Keyword search. "search" is the current name, "title" is kept for backwards compatibility.
        $keyword = trim((string) ($filters['search'] ?? $filters['title'] ?? ''));
        if ($keyword !== '') {
            $like = '%' . $keyword . '%';
            $query->where(function (Builder $q) use ($like) {
                $q->where('title', 'like', $like)
                    ->orWhere('description', 'like', $like)
                    ->orWhere('search_index', 'like', $like);
            });
        }

        if (! empty($filters['job_type'])) {
            $query->where('job_type', $filters['job_type']);
        }

        if (! empty($filters['category'])) {
            $query->where('category', $filters['category']);
        }

        // Only applied when explicitly sent. Normalise "true"/"false"/"1"/"0" – MySQL
        // would otherwise cast the strings "true" and "false" to 0 and turn a
        // remote-only search into an on-site one.
        if (isset($filters['is_remote']) && $filters['is_remote'] !== '') {
            $query->where('is_remote', filter_var($filters['is_remote'], FILTER_VALIDATE_BOOLEAN));
        }

        if (! empty($filters['experience'])) {
            switch ($filters['experience']) {
                case 'entry':
                    $query->where('min_experience', '<=', 2);
                    break;
                case 'mid':
                    $query->where('min_experience', '>=', 3)->where('max_experience', '<=', 5);
                    break;
                case 'senior':
                    $query->where('min_experience', '>=', 6);
                    break;
            }
        }

        if (! empty($filters['location'])) {
            $like = '%' . $filters['location'] . '%';
            $query->where(function (Builder $q) use ($like) {
                $q->where('location', 'like', $like)
                    ->orWhereHas('company', fn (Builder $company) => $company->where('address', 'like', $like));
            });
        }

        if (is_numeric($filters['min_salary'] ?? null)) {
            $query->where('salary', '>=', $filters['min_salary']);
        }

        if (is_numeric($filters['max_salary'] ?? null)) {
            $query->where('salary', '<=', $filters['max_salary']);
        }

        if (! empty($filters['company_id'])) {
            $query->where('company_id', $filters['company_id']);
        }

        return $query;
    }

    /**
     * Whitelisted sorting with a unique tie-breaker so pagination stays stable when
     * several rows share the same sort value (e.g. jobs created in the same second).
     */
    public function scopeAdvancedSort(Builder $query, ?string $sortBy, ?string $sortOrder): Builder
    {
        $sortBy = in_array($sortBy, self::SORTABLE, true) ? $sortBy : 'created_at';
        $sortOrder = strtolower((string) $sortOrder) === 'asc' ? 'asc' : 'desc';

        $query->orderBy($sortBy, $sortOrder);

        if ($sortBy !== 'id') {
            $query->orderBy('id', 'desc');
        }

        return $query;
    }

    /**
     * Get the experience level description
     */
    public function getExperienceLevelAttribute()
    {
        if (!$this->min_experience) {
            return 'Entry Level';
        }

        if ($this->min_experience <= 2) {
            return 'Entry Level';
        } elseif ($this->min_experience <= 5) {
            return 'Mid Level';
        } else {
            return 'Senior Level';
        }
    }

    /**
     * Get formatted salary display
     */
    public function getFormattedSalaryAttribute()
    {
        if (!$this->salary) {
            return 'Competitive';
        }

        return '$' . number_format($this->salary);
    }

    /**
     * Get remote work indicator
     */
    public function getRemoteIndicatorAttribute()
    {
        return $this->is_remote ? 'Remote' : 'On-site';
    }
}

/**
 * 
 * - Define Prisma schema based on Laravel models

- Set up database migrations

- Install authentication dependencies

- Create auth module

- Create auth DTOs

- Implement JWT strategy

- Create auth service and controller

- Implement API endpoints

- Set up real-time messaging (WebSockets)

- Update frontend to work with new backend

- Test the application </task_progress>

 */

