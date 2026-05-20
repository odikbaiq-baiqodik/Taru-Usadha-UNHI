<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{
    // Daftarkan kolom mana saja yang boleh diisi lewat form admin
    // Ditambahkan 'description' agar dapat di-mass-assign dari form admin
    protected $fillable = ['title', 'location', 'image', 'category', 'description'];
}
