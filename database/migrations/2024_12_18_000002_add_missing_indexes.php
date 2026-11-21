<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddMissingIndexes extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        // Add indexes to users table (only if they don't exist)
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasIndex('users', 'users_email_index')) {
                $table->index('email', 'users_email_index');
            }
            if (!Schema::hasIndex('users', 'users_role_index')) {
                $table->index('role', 'users_role_index');
            }
        });

        // Add indexes to companies table (only if they don't exist)
        Schema::table('companies', function (Blueprint $table) {
            // Check if user_id column exists before adding index
            if (Schema::hasColumn('companies', 'user_id')) {
                if (!Schema::hasIndex('companies', 'companies_user_id_index')) {
                    $table->index('user_id', 'companies_user_id_index');
                }
            }
        });

        // Add indexes to board_jobs table (only if they don't exist)
        Schema::table('board_jobs', function (Blueprint $table) {
            $indexesToAdd = [
                'status' => 'board_jobs_status_index',
                'location' => 'board_jobs_location_index',
                'type' => 'board_jobs_type_index',
                'title' => 'board_jobs_title_index',
                'salary' => 'board_jobs_salary_index',
                'created_at' => 'board_jobs_created_at_index'
            ];

            foreach ($indexesToAdd as $column => $indexName) {
                if (!Schema::hasIndex('board_jobs', $indexName)) {
                    $table->index($column, $indexName);
                }
            }
        });

        // Add indexes to submissions table (only if they don't exist)
        Schema::table('submissions', function (Blueprint $table) {
            $indexesToAdd = [
                'email' => 'submissions_email_index',
                'accept_candidate' => 'submissions_accept_candidate_index',
                'created_at' => 'submissions_created_at_index'
            ];

            foreach ($indexesToAdd as $column => $indexName) {
                if (!Schema::hasIndex('submissions', $indexName)) {
                    $table->index($column, $indexName);
                }
            }

            // Add composite indexes for common queries (only if they don't exist)
            if (!Schema::hasIndex('submissions', 'user_job_unique')) {
                $table->index(['user_id', 'board_job_id'], 'user_job_unique');
            }
            if (!Schema::hasIndex('submissions', 'company_status')) {
                $table->index(['company_id', 'accept_candidate'], 'company_status');
            }
        });

        // Add full-text search index for job titles and descriptions (only if it doesn't exist)
        Schema::table('board_jobs', function (Blueprint $table) {
            if (!Schema::hasIndex('board_jobs', 'board_jobs_title_description_location_fulltext')) {
                $table->fullText(['title', 'description', 'location'], 'board_jobs_title_description_location_fulltext');
            }
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        // Remove indexes from users table
        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasIndex('users', 'users_email_index')) {
                $table->dropIndex('users_email_index');
            }
            if (Schema::hasIndex('users', 'users_role_index')) {
                $table->dropIndex('users_role_index');
            }
        });

        // Remove indexes from companies table
        Schema::table('companies', function (Blueprint $table) {
            if (Schema::hasIndex('companies', 'companies_user_id_index')) {
                $table->dropIndex('companies_user_id_index');
            }
        });

        // Remove indexes from board_jobs table
        Schema::table('board_jobs', function (Blueprint $table) {
            $indexesToRemove = [
                'board_jobs_status_index',
                'board_jobs_location_index',
                'board_jobs_type_index',
                'board_jobs_title_index',
                'board_jobs_salary_index',
                'board_jobs_created_at_index',
                'board_jobs_title_description_location_fulltext'
            ];

            foreach ($indexesToRemove as $indexName) {
                if (Schema::hasIndex('board_jobs', $indexName)) {
                    $table->dropIndex($indexName);
                }
            }
        });

        // Remove indexes from submissions table
        Schema::table('submissions', function (Blueprint $table) {
            $indexesToRemove = [
                'submissions_email_index',
                'submissions_accept_candidate_index',
                'submissions_created_at_index',
                'user_job_unique',
                'company_status'
            ];

            foreach ($indexesToRemove as $indexName) {
                if (Schema::hasIndex('submissions', $indexName)) {
                    $table->dropIndex($indexName);
                }
            }
        });
    }
}