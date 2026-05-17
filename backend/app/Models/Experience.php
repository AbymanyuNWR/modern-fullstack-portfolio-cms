<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Experience extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'company', 'company_logo', 'period', 
        'description', 'achievements', 'skills', 'sort_order'
    ];

    protected $casts = [
        'achievements' => 'json',
        'skills' => 'json',
    ];
}
