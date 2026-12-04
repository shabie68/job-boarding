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
        // Add missing columns with appropriate defaults
        Schema::table('board_jobs', function (Blueprint $table) {
            $table->boolean('status')->default(true)->after('salary');
            $table->string('search_index')->nullable()->after('status');
        });

        // Update existing records to have proper values
        DB::table('board_jobs')->update([
            'status' => true,
            'search_index' => DB::raw('CONCAT(title, " ", description)')
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('board_jobs', function (Blueprint $table) {
            $table->dropColumn(['status', 'search_index']);
        });
    }
};