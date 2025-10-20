<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function index() {
        return Booking::all();
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'customer_name' => 'required|string',
            'place' => 'required|string',
            'date' => 'required|date',
            'time' => 'required',
            'people' => 'required|integer'
        ]);
        $booking = Booking::create($validated);
        return response()->json($booking, 201);
    }

    public function destroy($id) {
        Booking::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
