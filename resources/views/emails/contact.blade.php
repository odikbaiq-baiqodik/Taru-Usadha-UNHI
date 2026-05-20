<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Pesan Kontak</title>
</head>
<body style="font-family: Arial, Helvetica, sans-serif; background-color: #f8f8f8; color: #222; margin: 0; padding: 0;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f8f8; padding: 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
                    <tr>
                        <td style="padding: 24px; text-align: center; background-color: #1f7a5b; color: #ffffff;">
                            <h1 style="margin: 0; font-size: 24px;">Pesan Kontak Baru</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 24px;">
                            <p style="margin: 0 0 16px; font-size: 16px;">Anda menerima pesan baru dari formulir kontak situs.</p>

                            <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
                                <tr>
                                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5;"><strong>Nama Pengirim</strong></td>
                                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5;">{{ $name }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5;"><strong>Email Pengirim</strong></td>
                                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5;">{{ $email }}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5;"><strong>Subjek</strong></td>
                                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5;">{{ $subjectLine }}</td>
                                </tr>
                            </table>

                            <div style="margin-top: 24px; padding: 16px; background-color: #f4f4f4; border-radius: 6px;">
                                <p style="margin: 0 0 8px; font-weight: bold;">Isi Pesan:</p>
                                <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">{{ $messageText }}</p>
                            </div>

                            <p style="margin: 24px 0 0; color: #666; font-size: 14px;">Email dikirim otomatis dari situs Taru Usadha UNHI.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
