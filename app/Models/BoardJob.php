<?php

namespace App\Models;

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

