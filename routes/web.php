<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\ContactController;

Route::get('/admin/login', [AuthController::class, 'showLogin'])
    ->name('admin.login');

Route::post('/admin/login', [AuthController::class, 'login'])
    ->name('admin.login.submit');

Route::post('/admin/logout', [AuthController::class, 'logout'])
    ->name('admin.logout');

Route::middleware(['auth', 'is_admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/dashboard', function () {
            $totalGallery = \App\Models\Gallery::all()->count();

            return view('admin.dashboard', compact('totalGallery'));
        })->name('dashboard');

        // Admin Gallery CRUD
        Route::get('/gallery', [GalleryController::class, 'index'])
            ->name('gallery');
        Route::post('/gallery', [GalleryController::class, 'store'])
            ->name('gallery.store');
        Route::get('/gallery/{gallery}/edit', [GalleryController::class, 'edit'])
            ->name('gallery.edit');
        Route::put('/gallery/{gallery}', [GalleryController::class, 'update'])
            ->name('gallery.update');
        Route::delete('/gallery/{gallery}', [GalleryController::class, 'destroy'])
            ->name('gallery.destroy');
    });

Route::get('/', [PageController::class, 'home']);
Route::get('/about', [PageController::class, 'about']);
Route::get('/gallery', [PageController::class, 'gallery']);
Route::get('/gallery/{id}', [GalleryController::class, 'show'])->name('gallery.show');
Route::get('/team', [PageController::class, 'team']);
Route::get('/virtual-tour', [PageController::class, 'virtualtour']);
Route::get('/contact', [PageController::class, 'contact']);
Route::post('/contact', [ContactController::class, 'sendMail'])->name('contact.send');
Route::get('/eksplor-virtual-tour-taru-usadha-unhi', [PageController::class, 'eksplorVt']);

