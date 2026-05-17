<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'slug', 'category', 'thumbnail', 'description', 
        'problem', 'action', 'result', 'results_badge', 'tools', 
        'is_featured', 'sort_order'
    ];

    protected $casts = [
        'tools' => 'json',
        'is_featured' => 'boolean',
    ];

    public function experience()
    {
        return $this->belongsTo(Experience::class);
    }
}
