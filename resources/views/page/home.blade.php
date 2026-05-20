@extends('layouts.app')

@section('title', 'Taru Usadha UNHI')

@section('content')

    <!-- START HOME -->
    <section id="home" class="home_bg"
        style="background-image: url('{{ asset('assets/img/bg/home-bg.jpg') }}');
               background-size: cover;
               background-position: center center;">
        <div class="container">
            <div class="row">
                <div class="col-lg-10 offset-lg-1 col-sm-12 col-xs-12 text-center">
                    <div class="hero-text">
                        <h2>
                            Jelajahi Tanaman Obat dan Pohon Besar di Universitas Hindu Indonesia
                        </h2>
                        <p>
                            Taru Usadha UNHI adalah platform virtual tour interaktif yang
                            memperkenalkan koleksi tanaman obat dan pohon besar di lingkungan
                            Universitas Hindu Indonesia melalui panorama 360° yang informatif
                            dan mudah diakses.
                        </p>

                        <div class="home_btn">
                            <a href="{{ url('/virtual-tour') }}"
                               class="app-btn wow bounceIn page-scroll home_btn_color_one"
                               data-wow-delay=".6s">
                                Mulai Virtual Tour
                            </a>

                            <a href="{{ url('/about') }}"
                               class="app-btn wow bounceIn page-scroll home_btn_color_two"
                               data-wow-delay=".8s">
                                Pelajari Lebih Lanjut
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- END HOME -->

    <!-- START ABOUT -->
    <section id="about" class="about-us section-padding">
        <div class="container">
            <div class="section-title text-center wow zoomIn">
                <h2>Taru Usadha UNHI</h2>
                <div></div>
            </div>

            <div class="row align-items-center">
                <div class="col-lg-6 col-sm-12">
                    <div class="about-us-content">
                        <h2>Mengenal Taru Usadha UNHI</h2>

                        <p>
                            Taru Usadha UNHI adalah platform virtual tour interaktif yang
                            dirancang untuk mendokumentasikan dan memperkenalkan berbagai
                            tanaman obat tradisional serta pohon-pohon besar yang terdapat
                            di lingkungan Universitas Hindu Indonesia.
                        </p>

                        <p>
                            Nama Taru Usadha berasal dari bahasa Sanskerta dan Bali,
                            di mana <strong>Taru</strong> berarti pohon atau tumbuhan,
                            sedangkan <strong>Usadha</strong> berarti obat.
                            Nama ini mencerminkan kekayaan hayati yang memiliki manfaat
                            kesehatan, nilai ekologis, dan makna budaya yang penting.
                        </p>

                        <a href="{{ url('/about') }}">Selengkapnya</a>
                    </div>
                </div>

                <div class="col-lg-6 col-sm-12">
                    <div class="about_img">
                        <img src="{{ asset('assets/img/bg/home-bg.jpg') }}"
                             class="img-fluid"
                             alt="Taru Usadha UNHI">
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- END ABOUT -->

 <!-- START GALLERY SECTION -->
<section id="gallery" class="works_area section-padding" style="padding: 80px 0;">
    <div class="container">

        <!-- Section Title -->
        <div class="section-title text-center wow zoomIn" data-wow-duration="1s" data-wow-delay="0.1s">
            <h2>Galeri Taru Usadha UNHI</h2>
            <p class="mt-3 text-muted" style="max-width: 600px; margin: 0 auto;">
                Lihat cuplikan koleksi foto tanaman obat, tanaman hias, dan pohon besar
                di lingkungan kampus Universitas Hindu Indonesia yang asri.
            </p>
            <div style="width: 50px; height: 3px; background: #28a745; margin: 15px auto 0;"></div>
        </div>

        <!-- Filter Buttons -->
        <div class="row">
            <div class="col-lg-12 text-center mb-5 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s">
                <ul class="portfolio-filters" style="list-style: none; padding: 0; display: inline-flex; gap: 10px;">
                    <li class="filter active" data-filter="all" style="cursor: pointer; padding: 8px 20px; border-radius: 4px; transition: all 0.3s;">Semua</li>
                    <li class="filter" data-filter="tanaman-obat" style="cursor: pointer; padding: 8px 20px; border-radius: 4px; transition: all 0.3s;">Tanaman Obat</li>
                    <li class="filter" data-filter="tanaman-hias" style="cursor: pointer; padding: 8px 20px; border-radius: 4px; transition: all 0.3s;">Tanaman Hias</li>
                    <li class="filter" data-filter="pohon-besar" style="cursor: pointer; padding: 8px 20px; border-radius: 4px; transition: all 0.3s;">Pohon Besar</li>
                </ul>
            </div>
        </div>

        <!-- Gallery Items (Mengambil Maksimal 6 Gambar Terbaru dari Database) -->
        <div class="row portfolio-items-list">

            @forelse ($galleries as $item)

                <!-- Item Grid Box -->
                <div class="col-lg-4 col-md-6 col-sm-12 mb-4 mix {{ $item->category }} wow uk-scrollspy-inview fadeInUp" data-wow-duration="1s" data-wow-delay="0.3s">
                    <div class="grid" style="position: relative; overflow: hidden; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.08);">
                        <figure class="effect-apollo" style="margin: 0; position: relative; background: #0c2616;">

                            <!-- Image Source Mengarah ke Symlink Storage -->
                            <img src="{{ asset('storage/portfolio/' . $item->image) }}"
                                 class="img-fluid"
                                 alt="{{ $item->title }}"
                                 style="width: 100%; height: 250px; object-fit: cover; display: block; transition: opacity 0.35s;">

                            <!-- FIGCAPTION: Penyesuaian Gradient Dark Overlay Bawah Tengah -->
                            <figcaption style="
                                position: absolute;
                                inset: 0;
                                padding: 1.5em;
                                color: #fff;
                                text-align: center;
                                background: linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.85) 100%);
                            ">
                                <!-- Zoom Link (PrettyPhoto/MagnificPopup) -->
                                <a class="prettyPhoto image_zoom"
                                   href="{{ asset('storage/portfolio/' . $item->image) }}"
                                   style="position: absolute; inset: 0; z-index: 10;"></a>

                                <!-- Container Gabungan Judul & Lokasi dalam Satu Baris di Bawah Tengah -->
                                <p style="
                                    position: absolute;
                                    bottom: 15px;
                                    left: 0;
                                    right: 0;
                                    margin: 0 auto;
                                    font-size: 14.5px;
                                    text-align: center;
                                    width: 92%;
                                    z-index: 5;
                                    font-weight: 600;
                                    letter-spacing: 0.3px;
                                    display: inline-flex;
                                    align-items: center;
                                    justify-content: center;
                                    flex-wrap: wrap;
                                    gap: 8px;
                                    transform: translateY(5px);
                                    transition: transform 0.35s, opacity 0.35s;
                                ">
                                    <!-- Nama Tanaman -->
                                    <span style="color: #ffffff; text-shadow: 0 1px 3px rgba(0,0,0,0.5);">
                                        {{ $item->title }}
                                    </span>

                                    <!-- Garis Pembatas Vertikal -->
                                    <span style="color: rgba(255, 255, 255, 0.4); font-weight: 300;">|</span>

                                    <!-- Lokasi Tanaman -->
                                    <span style="color: rgba(255, 255, 255, 0.9); font-weight: 400; font-size: 13px; text-shadow: 0 1px 2px rgba(0,0,0,0.5);">
                                        <i class="fa fa-map-marker-alt" style="color: #ffc107; margin-right: 3px; font-size: 11px;"></i>{{ $item->location }}
                                    </span>
                                </p>
                            </figcaption>
                        </figure>
                    </div>
                </div>

            @empty
                <!-- Tampilan jika database masih kosong -->
                <div class="col-12 text-center py-5 text-muted">
                    <p class="mb-0">Belum ada dokumentasi foto yang diunggah.</p>
                </div>
            @endforelse

        </div>

        <!-- Redirect Button to Full Gallery Page -->
        <div class="row">
            <div class="col-12 text-center mt-5 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.4s">
                <a href="{{ url('/gallery') }}" class="btn btn-success px-4 py-2" style="border-radius: 4px; font-weight: 600; letter-spacing: 0.5px; box-shadow: 0 4px 12px rgba(40, 167, 69, 0.2);">
                    <i class="fa fa-images mr-2"></i> Lihat Semua Galeri
                </a>
            </div>
        </div>

    </div>
</section>
<!-- END GALLERY SECTION -->

    <!-- START TEAM -->
    <section id="team" class="our_team section-padding bg-light">
        <div class="container">

            <div class="section-title text-center wow zoomIn" data-wow-delay="0.1s">
                <h2>Tim Pengembang</h2>
                <p class="mt-3">
                    Tim pengembang website virtual tour
                    <strong>Taru Usadha UNHI</strong>
                    sebagai media edukasi digital tanaman obat dan pohon besar.
                </p>
            </div>

            <div class="row justify-content-center">

                @php
                    $teams = [
                        [
                            'name' => 'I Nyoman Hendra Pangestu',
                            'role' => 'Project Manager',
                            'image' => 'team-1.jpg',
                        ],
                        [
                            'name' => 'I Putu Angga Triyasa Putra',
                            'role' => 'Data Acquisition Specialist',
                            'image' => 'team-2.jpg',
                        ],
                        [
                            'name' => 'Ni Ketut Gayatri Kusuma Dewi',
                            'role' => 'Metadata Specialist',
                            'image' => 'team-3.jpg',
                        ],
                        [
                            'name' => 'Komang Odik Pramana',
                            'role' => 'Digital Curator & Web Developer',
                            'image' => 'team-4.jpg',
                        ],
                        [
                            'name' => 'Ni Kadek Anastasya Yunita Maharani',
                            'role' => 'Public Relations',
                            'image' => 'team-5.jpg',
                        ],
                    ];
                @endphp

                @foreach ($teams as $team)
                    <div class="col-lg-4 col-md-6 col-sm-6 mb-4">
                        <div class="single_team text-center">
                            <div class="team-img">
                                <img src="{{ asset('assets/img/team/' . $team['image']) }}"
                                     alt="{{ $team['name'] }}">
                            </div>

                            <div class="team-content">
                                <h3>{{ $team['name'] }}</h3>
                                <p>{{ $team['role'] }}</p>

                            <!--    <ul class="list-inline social-team">
                                    <li class="list-inline-item">
                                        <a href="#" class="st-instagram">
                                            <i class="fa fa-instagram"></i>
                                        </a>
                                    </li>
                                </ul>
                            -->
                            </div>
                        </div>
                    </div>
                @endforeach

            </div>
        </div>
    </section>
    <!-- END TEAM -->

@endsection

@push('styles')
<style>
.single_team {
    background: #fff;
    border-radius: 15px;
    overflow: hidden;
    padding: 25px 20px;
    transition: 0.3s ease;
    height: 100%;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

.single_team:hover {
    transform: translateY(-8px);
}

.team-img {
    width: 100%;
    height: 320px;
    overflow: hidden;
    border-radius: 12px;
}

.team-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: 0.3s ease;
}

.single_team:hover .team-img img {
    transform: scale(1.05);
}

.team-content h3 {
    font-size: 20px;
    margin-top: 20px;
    font-weight: 700;
    color: #222;
}

.team-content p {
    color: #28a745;
    font-size: 15px;
    margin-bottom: 15px;
}

.social-team {
    margin-top: 10px;
}

.social-team a {
    display: inline-block;
    width: 40px;
    height: 40px;
    line-height: 40px;
    border-radius: 50%;
    background: #28a745;
    color: #fff;
    transition: 0.3s;
}

.social-team a:hover {
    background: #1e7e34;
}
</style>
@endpush
