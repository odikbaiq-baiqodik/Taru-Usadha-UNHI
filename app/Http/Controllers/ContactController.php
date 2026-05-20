<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use App\Mail\ContactMail;

class ContactController extends Controller
{
    /**
     * Handle contact form submission and send email.
     */
    public function sendMail(Request $request)
    {
        // Validasi data input dari tamu publik
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string|min:5|max:5000',
        ]);

        try {
            // Kirim email ke admin menggunakan data tervalidasi
            Mail::to('odikpramana08@gmail.com')
                ->send(new ContactMail($validated));

            Log::info('Contact form email sent successfully', [
                'sender_email' => $validated['email'],
                'sender_name' => $validated['name'],
            ]);

            return redirect()->back()->with('success', 'Pesan Anda telah terkirim. Terima kasih!');
        } catch (\Exception $e) {
            Log::error('Contact form email error: ' . $e->getMessage(), [
                'exception' => $e,
            ]);

            return redirect()->back()->with('error', 'Gagal mengirim pesan: ' . $e->getMessage());
        }
    }
}
