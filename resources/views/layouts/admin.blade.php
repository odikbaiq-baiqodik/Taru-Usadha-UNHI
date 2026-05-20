<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>@yield('title', 'Dashboard Admin - Taru Usadha UNHI')</title>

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

        .admin-shell {
            min-height: 100vh;
            display: flex;
            background: #f3faf3;
        }

        .admin-sidebar {
            width: 280px;
            background: #1d3b29;
            color: #ffffff;
            border-right: 1px solid rgba(255, 255, 255, 0.08);
            display: flex;
            flex-direction: column;
        }

        .admin-sidebar a {
            color: #ffffff;
            transition: background 0.25s ease, color 0.25s ease;
        }

        .admin-sidebar a:hover,
        .admin-sidebar .active {
            background: rgba(255, 255, 255, 0.08);
            color: #ffffff;
        }

        .admin-sidebar .sidebar-title {
            color: #b2dfbb;
            letter-spacing: 0.6px;
            text-transform: uppercase;
            font-size: 0.85rem;
            margin-top: 1.5rem;
            margin-bottom: 0.75rem;
        }

        .admin-content {
            flex: 1;
            padding: 32px 32px 48px;
        }

        .admin-card {
            border-radius: 24px;
            border: 0;
            box-shadow: 0 16px 40px rgba(16, 52, 19, 0.08);
        }

        .admin-badge {
            background: rgba(40, 167, 69, 0.12);
            color: #1d3b29;
        }

        .admin-header-small {
            color: #1f3d2d;
            font-weight: 700;
        }
    </style>

    @stack('styles')
</head>

<body>
    <div class="admin-shell">
        <aside class="admin-sidebar p-4">
            <div class="mb-5">
                <a href="{{ url('/') }}" class="d-flex align-items-center text-decoration-none mb-4">
                    <img src="{{ asset('assets/img/logo-taruh-usadha-unhi.png') }}"
                         alt="Taru Usadha UNHI"
                         style="max-height: 52px; width: auto;">
                    <div class="ml-3">
                        <h4 class="mb-0" style="font-weight: 800; color: #ffffff;">Taru Usadha</h4>
                        <small style="color: #b2dfbb;">Admin Panel</small>
                    </div>
                </a>
                <div class="sidebar-title">Navigasi</div>
            </div>

            <nav class="nav flex-column mb-auto">
                <a href="{{ route('admin.dashboard') }}"
                   class="nav-link px-3 py-2 rounded {{ request()->routeIs('admin.dashboard') ? 'active' : '' }}"
                   style="font-weight: 600;">
                    <i class="fa fa-tachometer mr-2"></i> Dashboard
                </a>
                <a href="{{ route('admin.gallery') }}"
                   class="nav-link px-3 py-2 rounded {{ request()->routeIs('admin.gallery') ? 'active' : '' }}"
                   style="font-weight: 600;">
                    <i class="fa fa-images mr-2"></i> Galeri
                </a>
            </nav>

            <div class="mt-auto pt-4">
                <form method="POST" action="{{ route('admin.logout') }}">
                    @csrf
                    <button type="submit"
                            class="btn btn-outline-light btn-block rounded-pill w-100 py-2"
                            style="border-color: rgba(255,255,255,.35); font-weight: 600;">
                        Keluar
                    </button>
                </form>
            </div>
        </aside>

        <main class="admin-content">
            @yield('content')
        </main>
    </div>

    <script src="{{ asset('assets/js/jquery-1.12.4.min.js') }}"></script>
    <script src="{{ asset('assets/bootstrap/js/bootstrap.min.js') }}"></script>
    <script src="{{ asset('assets/js/menu.js') }}"></script>
    @stack('scripts')
</body>

</html>
