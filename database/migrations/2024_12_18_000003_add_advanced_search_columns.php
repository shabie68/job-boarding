<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('board_jobs', function (Blueprint $table) {
            $table->integer('min_experience')->default(0)->after('salary');
            $table->integer('max_experience')->nullable()->after('min_experience');
            $table->boolean('is_remote')->default(false)->after('max_experience');
            $table->enum('job_type', ['full-time', 'part-time', 'contract', 'internship'])->default('full-time')->after('is_remote');
            $table->text('search_index')->nullable()->after('job_type');
        });

        // Add full-text search index
        DB::statement('ALTER TABLE board_jobs ADD FULLTEXT(search_index, title, description)');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('board_jobs', function (Blueprint $table) {
            $table->dropColumn(['min_experience', 'max_experience', 'is_remote', 'job_type', 'search_index']);
        });

        DB::statement('ALTER TABLE board_jobs DROP INDEX board_jobs_search_index_fulltext');
    }
};