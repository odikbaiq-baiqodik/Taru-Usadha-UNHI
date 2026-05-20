{{-- resources/views/virtual-tour.blade.php --}}
@extends('layouts.app')

@section('title', 'Virtual Tour - Taru Usadha UNHI')

@section('content')

<!-- START SECTION TOP -->
<section class="section-top"
         style="background-image: url('{{ asset('assets/img/bg/home-bg.jpg') }}');
                background-size: cover;
                background-position: center center;
                background-repeat: no-repeat;
                position: relative;">

    <!-- Overlay Gelap -->
    <div style="
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.55);
        z-index: 1;
    "></div>

    <div class="container" style="position: relative; z-index: 2;">
        <div class="col-lg-10 offset-lg-1 col-xs-12 text-center">
            <div class="section-top-title wow fadeInRight"
                 data-wow-duration="1s"
                 data-wow-delay="0.3s"
                 data-wow-offset="0">

                <!-- Judul -->
                <h1 style="color: #ffffff;">Virtual Tour</h1>

                <!-- Subjudul -->
                <p class="mt-3"
                   style="color: #ffffff; font-size: 18px;">
                    Jelajahi koleksi tanaman obat dan pohon besar di lingkungan
                    <strong>Universitas Hindu Indonesia</strong> melalui pengalaman panorama 360°.
                </p>

            </div>
        </div>
    </div>
</section>
<!-- END SECTION TOP -->

<!-- START ABOUT US (VIRTUAL TOUR EXPLANATION) -->
<section id="about" class="about-us section-padding">
    <div class="container">

        <!-- Section Title -->
        <div class="section-title text-center wow zoomIn">
            <h2>Pengalaman Virtual 360°</h2>
            <p class="mt-3">
                Menjelajahi lingkungan kampus secara digital dengan informasi lengkap
                mengenai tanaman obat tradisional dan pohon-pohon besar.
            </p>
            <div></div>
        </div>

        <!-- Content -->
        <div class="row align-items-center">

            <!-- Text Content -->
            <div class="col-lg-6 col-sm-12 col-xs-12">
                <div class="about-us-content">
                    <h2>Apa Itu Virtual Tour Taru Usadha?</h2>

                    <p>
                        Virtual Tour Taru Usadha UNHI merupakan media interaktif berbasis
                        panorama 360° yang memungkinkan pengguna menjelajahi lingkungan
                        kampus secara virtual tanpa harus datang langsung ke lokasi.
                    </p>

                    <p>
                        Setiap titik pada eksplorasi digital ini dirancang khusus untuk memberikan
                        pengalaman belajar yang imersif, mudah diakses, serta dapat digunakan untuk
                        kepentingan pendidikan, penelitian, maupun pelestarian lingkungan.
                    </p>

                    <ul>
                        <li>
                            <i class="fa fa-check"></i>
                            Eksplorasi panorama 360° interaktif beresolusi tinggi.
                        </li>
                        <li>
                            <i class="fa fa-check"></i>
                            Papan informasi digital mencakup nama ilmiah dan manfaat tanaman.
                        </li>
                        <li>
                            <i class="fa fa-check"></i>
                            Dilengkapi fitur audio guide untuk penjelasan naratif.
                        </li>
                        <li>
                            <i class="fa fa-check"></i>
                            Akses fleksibel via Desktop, Smartphone, maupun VR Glasses.
                        </li>
                    </ul>

                    <!-- Tombol Navigasi Langsung ke Link Tour -->
                    <a href="{{ url('/eksplor-virtual-tour-taru-usadha-unhi') }}" class="btn btn-success mt-3">
                        Mulai Virtual Tour
                    </a>
                </div>
            </div>
            <!-- END TEXT CONTENT -->

            <!-- Image Content -->
            <div class="col-lg-6 col-sm-12 col-xs-12">
                <div class="about_img">
                    <img src="{{ asset('assets/img/virtual-tour.png') }}"
                         class="img-fluid rounded shadow"
                         alt="Virtual Tour Taru Usadha UNHI">
                </div>
            </div>
            <!-- END IMAGE CONTENT -->

        </div>
        <!-- END ROW -->

    </div>
</section>
<!-- END ABOUT US -->

<!-- START FEATURES / PANDUAN -->
<section class="section-padding bg-light">
    <div class="container">

        <div class="section-title text-center wow zoomIn">
            <h2>Cara Menggunakan</h2>
            <div></div>
        </div>

        <div class="row">

            <!-- Langkah 1 -->
            <div class="col-lg-4 col-md-12 mb-4">
                <div class="single_team p-4 h-100 text-center">
                    <h3 class="mb-3 text-success" style="font-size: 36px; font-weight: bold;">01</h3>
                    <h4 class="mb-2" style="font-weight: 600;">Buka Virtual Tour</h4>
                    <p>
                        Klik tombol <strong>"Mulai Virtual Tour"</strong> di atas atau di bawah halaman ini untuk masuk ke gerbang utama panorama 360°.
                    </p>
                </div>
            </div>

            <!-- Langkah 2 -->
            <div class="col-lg-4 col-md-12 mb-4">
                <div class="single_team p-4 h-100 text-center">
                    <h3 class="mb-3 text-success" style="font-size: 36px; font-weight: bold;">02</h3>
                    <h4 class="mb-2" style="font-weight: 600;">Eksplorasi & Navigasi</h4>
                    <p>
                        Geser layar untuk melihat sekeliling. Klik pada tanda panah atau hotspot jalan untuk berpindah klaster lingkungan kampus.
                    </p>
                </div>
            </div>

            <!-- Langkah 3 -->
            <div class="col-lg-4 col-md-12 mb-4">
                <div class="single_team p-4 h-100 text-center">
                    <h3 class="mb-3 text-success" style="font-size: 36px; font-weight: bold;">03</h3>
                    <h4 class="mb-2" style="font-weight: 600;">Pelajari Tanaman</h4>
                    <p>
                        Ketuk ikon informasi/daun yang menggantung di atas tanaman untuk memunculkan detail klasifikasi botani serta manfaat kesehatannya.
                    </p>
                </div>
            </div>

        </div>
    </div>
</section>
<!-- END FEATURES / PANDUAN -->

<!-- START CTA BOTTOM -->
<section class="section-padding bg-white text-center">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-lg-8">
                <div class="p-5 rounded shadow-sm" style="background: #f8f9fa; border-top: 4px solid #28a745;">
                    <h3 class="mb-3" style="font-weight: 700; color: #333333;">Siap Menjelajahi Taru Usadha UNHI?</h3>
                    <p class="text-muted mb-4">
                        Nikmati visualisasi interaktif keanekaragaman hayati dan warisan tradisi pengobatan usadha Bali langsung dari perangkat Anda.
                    </p>
                    <a href="{{ url('/eksplor-virtual-tour-taru-usadha-unhi') }}" class="btn btn-success btn-lg px-4" style="border-radius: 4px; font-weight: 600;">
                        <i class="fa fa-paper-plane mr-2"></i> Masuk Ruang Virtual 360°
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>
<!-- END CTA BOTTOM -->

@endsection
