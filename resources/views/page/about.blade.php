@extends('layouts.app')

@section('title', 'Tentang - Taru Usadha UNHI')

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
                <h1 style="color: #ffffff;">Tentang Kami</h1>

                <!-- Subjudul -->
                <p class="mt-3"
                   style="color: #ffffff; font-size: 18px;">
                    Mengenal lebih dekat platform virtual tour interaktif
                    <strong>Taru Usadha UNHI</strong>.
                </p>

            </div>
        </div>
    </div>
</section>
<!-- END SECTION TOP -->

    <!-- START ABOUT US -->
    <section id="about" class="about-us section-padding">
        <div class="container">

            <!-- Section Title -->
            <div class="section-title text-center wow zoomIn">
                <h2>Taru Usadha UNHI</h2>
                <p class="mt-3">
                    Media edukasi digital untuk mendokumentasikan tanaman obat
                    tradisional dan pohon besar di lingkungan Universitas Hindu Indonesia.
                </p>
                <div></div>
            </div>

            <!-- Content -->
            <div class="row align-items-center">

                <!-- Text Content -->
                <div class="col-lg-6 col-sm-12 col-xs-12">
                    <div class="about-us-content">
                        <h2>Mengenal Taru Usadha UNHI</h2>

                        <p>
                            Taru Usadha UNHI adalah platform virtual tour interaktif
                            yang dirancang untuk mendokumentasikan dan memperkenalkan
                            berbagai tanaman obat tradisional serta pohon-pohon besar
                            yang terdapat di lingkungan Universitas Hindu Indonesia.
                        </p>

                        <p>
                            Nama <strong>Taru Usadha</strong> berasal dari bahasa Sanskerta
                            dan Bali, di mana <strong>Taru</strong> berarti pohon atau
                            tumbuhan, sedangkan <strong>Usadha</strong> berarti obat.
                            Nama ini mencerminkan kekayaan hayati yang memiliki manfaat
                            kesehatan, nilai ekologis, dan makna budaya yang penting.
                        </p>

                        <ul>
                            <li>
                                <i class="fa fa-check"></i>
                                Mendokumentasikan tanaman obat tradisional secara digital.
                            </li>
                            <li>
                                <i class="fa fa-check"></i>
                                Menyediakan virtual tour panorama 360° interaktif.
                            </li>
                            <li>
                                <i class="fa fa-check"></i>
                                Menjadi media edukasi bagi mahasiswa dan masyarakat.
                            </li>
                            <li>
                                <i class="fa fa-check"></i>
                                Mendukung pelestarian biodiversitas kampus.
                            </li>
                        </ul>

                        <a href="{{ url('/virtual-tour') }}" class="btn btn-success mt-3">
                            Mulai Virtual Tour
                        </a>
                    </div>
                </div>
                <!-- END TEXT CONTENT -->

                <!-- Image Content -->
                <div class="col-lg-6 col-sm-12 col-xs-12">
                    <div class="about_img">
                        <img src="{{ asset('assets/img/bg/home-bg.jpg') }}"
                             class="img-fluid rounded shadow"
                             alt="Taru Usadha UNHI">
                    </div>
                </div>
                <!-- END IMAGE CONTENT -->

            </div>
            <!-- END ROW -->

        </div>
    </section>
    <!-- END ABOUT US -->

    <!-- START VISI MISI -->
    <section class="section-padding bg-light">
        <div class="container">

            <div class="section-title text-center wow zoomIn">
                <h2>Visi dan Misi</h2>
                <div></div>
            </div>

            <div class="row">

                <!-- Visi -->
                <div class="col-lg-6 col-md-12 mb-4">
                    <div class="single_team p-4 h-100">
                        <h3 class="mb-3">Visi</h3>
                        <p>
                            Menjadi media digital edukatif yang inovatif dalam
                            mendokumentasikan, melestarikan, dan memperkenalkan
                            kekayaan tanaman obat tradisional serta pohon besar
                            di lingkungan Universitas Hindu Indonesia.
                        </p>
                    </div>
                </div>

                <!-- Misi -->
                <div class="col-lg-6 col-md-12 mb-4">
                    <div class="single_team p-4 h-100">
                        <h3 class="mb-3">Misi</h3>
                        <ul>
                            <li>Menyediakan informasi yang akurat dan edukatif.</li>
                            <li>Mengembangkan virtual tour panorama 360° interaktif.</li>
                            <li>Mendukung pembelajaran dan penelitian.</li>
                            <li>Melestarikan keanekaragaman hayati kampus.</li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    </section>
    <!-- END VISI MISI -->

@endsection
