<?php

use App\Http\Controllers\Api\BookingController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Landing');
})->name('home');



Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

Route::apiResource('bookings', BookingController::class);

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
