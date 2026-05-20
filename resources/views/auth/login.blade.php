<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Admin Login - Taru Usadha UNHI</title>
    <link rel="stylesheet" href="{{ asset('assets/bootstrap/css/bootstrap.min.css') }}">
    <link href="https://fonts.googleapis.com/css2?family=Exo:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('assets/fonts/font-awesome.min.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/fonts.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/style.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/responsive.css') }}">
    <style>
        body {
            font-family: 'Exo', sans-serif;
            background: #f3faf3;
        }

        .form-label {
            font-weight: 700;
            color: #1d3b29;
            display: block;
            margin-bottom: 0.75rem;
        }
    </style>
</head>

<body>
    <section class="section-padding" style="min-height: 100vh; background: #f3faf3;">
        <div class="container">
            <div class="row justify-content-center align-items-center" style="min-height: 100vh;">
                <div class="col-lg-5 col-md-7">
                    <div class="card shadow-sm border-0" style="border-radius: 24px; overflow: hidden;">
                        <div class="card-body p-5" style="background: #ffffff;">
                            <div class="text-center mb-4">
                                <img src="{{ asset('assets/img/logo-taruh-usadha-unhi.png') }}"
                                     alt="Taru Usadha UNHI"
                                     class="img-fluid"
                                     style="max-height: 70px; width: auto;">

                                <h2 class="mt-3" style="font-weight: 800; color: #28a745; letter-spacing: 0.5px;">Admin Login</h2>
                                <p class="text-muted mb-0">
                                    Masuk untuk mengelola koleksi galeri Taru Usadha UNHI.
                                </p>
                            </div>

                            @if ($errors->any())
                                <div class="alert alert-danger py-3" role="alert">
                                    {{ $errors->first() }}
                                </div>
                            @endif

                            <form method="POST" action="{{ route('admin.login.submit') }}">
                                @csrf

                                <div class="form-group mb-4">
                                    <label class="form-label">Email</label>
                                    <input type="email"
                                           name="email"
                                           value="{{ old('email') }}"
                                           required
                                           autofocus
                                           class="form-control rounded-pill border-success"
                                           placeholder="masukan email admin">
                                </div>

                                <div class="form-group mb-4">
                                    <label class="form-label">Kata Sandi</label>
                                    <input type="password"
                                           name="password"
                                           required
                                           class="form-control rounded-pill border-success"
                                           placeholder="masukan kata sandi">
                                </div>

                                <button type="submit"
                                        class="btn btn-success btn-block rounded-pill py-3"
                                        style="font-weight: 700; letter-spacing: 0.3px;">
                                    Masuk
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <script src="{{ asset('assets/js/jquery-1.12.4.min.js') }}"></script>
    <script src="{{ asset('assets/bootstrap/js/bootstrap.min.js') }}"></script>
</body>

</html>
