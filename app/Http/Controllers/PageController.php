<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Mail;
use Illuminate\Http\RedirectResponse;

class PageController extends Controller
{
    public function about(): Response
    {
        return Inertia::render('about/index');
    }

    public function contact(): Response
    {
        return Inertia::render('contact/index');
    }

    public function sendContact(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'subject' => ['required', 'string', 'max:255'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        Mail::raw("Mensaje de contacto\n\nNombre: {$validated['name']}\nEmail: {$validated['email']}\n\nMensaje:\n{$validated['message']}", function ($message) use ($validated) {
            $message->to(config('mail.from.address'))
                ->subject("Contacto CulturaViva: {$validated['subject']}")
                ->replyTo($validated['email'], $validated['name']);
        });

        return redirect()->back()->with('success', 'Mensaje enviado correctamente');
    }
}
