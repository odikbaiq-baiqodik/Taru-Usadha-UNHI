<!-- START MOBILE MENU -->
<div class="site-mobile-menu site-navbar-target">
    <div class="site-mobile-menu-header">
        <div class="site-mobile-menu-close mt-3">
            <span class="icon-close2 js-menu-toggle"></span>
        </div>
    </div>
    <div class="site-mobile-menu-body"></div>
</div>
<!-- END MOBILE MENU -->

<!-- START NAVBAR -->
<header class="site-navbar js-sticky-header site-navbar-target" role="banner">
    <div class="container">
        <div class="row align-items-center">

            <!-- Logo -->
            <div class="col-6 col-xl-3">
                <h1 class="mb-0 site-logo">
                    <a href="{{ url('/') }}" class="d-flex align-items-center text-decoration-none">
                        <img src="{{ asset('assets/img/logo-taruh-usadha-unhi.png') }}"
                             alt="Taru Usadha UNHI"
                             class="img-fluid"
                             style="max-height: 60px; width: auto;">

                        <span class="ml-2"
                              style="font-size: 22px; font-weight: 700; color: #28a745; line-height: 1.2;">
                            Taru Usadha UNHI
                        </span>
                    </a>
                </h1>
            </div>

            <!-- Desktop Menu -->
            <div class="col-12 col-md-9 d-none d-xl-block">
                <nav class="site-navigation position-relative text-right" role="navigation">
                    <ul class="site-menu main-menu js-clone-nav mr-auto d-none d-lg-block">

                        <li>
                            <a href="{{ url('/') }}">Beranda</a>
                        </li>

                        <li>
                            <a href="{{ url('/about') }}">Tentang</a>
                        </li>

                        <li>
                            <a href="{{ url('/virtual-tour') }}">Virtual Tour</a>
                        </li>

                        <li>
                            <a href="{{ url('/gallery') }}">Galeri</a>
                        </li>

                        <li>
                            <a href="{{ url('/team') }}">Tim</a>
                        </li>

                        <li>
                            <a href="{{ url('/contact') }}">Kontak</a>
                        </li>

                    </ul>
                </nav>
            </div>

            <!-- Mobile Toggle Button -->
            <div class="col-6 d-inline-block d-xl-none ml-md-0 py-3"
                 style="position: relative; top: 3px;">
                <a href="#"
                   class="site-menu-toggle js-menu-toggle float-right">
                    <span class="icon-menu h3"></span>
                </a>
            </div>

        </div>
    </div>
</header>
<!-- END NAVBAR -->
