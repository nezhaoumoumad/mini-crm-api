<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    use HasFactory;

    protected $fillable = ['client_id', 'title', 'due_date', 'is_done'];

    protected function casts(): array
    {
        return ['due_date' => 'date', 'is_done' => 'boolean'];
    }

    public function client() { return $this->belongsTo(Client::class); }
}
