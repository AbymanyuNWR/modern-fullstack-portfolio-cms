<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Resume extends Model
{
    use HasFactory;

    protected $casts = [
        'is_active' => 'boolean',
    ];

    protected static function booted()
    {
        static::saving(function ($resume) {
            if ($resume->is_active) {
                static::where('id', '!=', $resume->id)->update(['is_active' => false]);
            }
        });
    }
}
