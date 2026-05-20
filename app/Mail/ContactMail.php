<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ContactMail extends Mailable
{
    use Queueable, SerializesModels;

    public $name;
    public $email;
    public $subjectLine;
    public $messageText;

    /**
     * Create a new message instance.
     *
     * @param array $data
     */
    public function __construct(array $data)
    {
        $this->name = $data['name'] ?? '';
        $this->email = $data['email'] ?? '';
        $this->subjectLine = $data['subject'] ?? '';
        $this->messageText = $data['message'] ?? '';
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject('Kontak dari: ' . $this->name . ' — ' . $this->subjectLine)
                    ->view('emails.contact')
                    ->with([
                        'name' => $this->name,
                        'email' => $this->email,
                        'subjectLine' => $this->subjectLine,
                        'messageText' => $this->messageText,
                    ]);
    }
}
