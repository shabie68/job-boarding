
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Populate missing search indexes for existing jobs.
     */
    public function up(): void
    {
        DB::table('board_jobs')
            ->where(function ($query) {
                $query->whereNull('search_index')
                    ->orWhere('search_index', '');
            })
            ->update([
                'search_index' => DB::raw(
                    "CONCAT(COALESCE(title, ''), ' ', COALESCE(description, ''))"
                ),
            ]);
    }

    /**
     * No destructive rollback: preserve existing search data.
     */
    public function down(): void
    {
        // Intentionally left empty.
    }
};
