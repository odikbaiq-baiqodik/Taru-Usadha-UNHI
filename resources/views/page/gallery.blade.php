{{-- resources/views/gallery.blade.php --}}
@extends('layouts.app')

@section('title', 'Galeri - Taru Usadha UNHI')

@section('content')

    <!-- START SECTION TOP -->
    <section class="section-top"
             style="background-image: url('{{ asset('assets/img/bg/home-bg.jpg') }}');
                    background-size: cover;
                    background-position: center center;
                    background-repeat: no-repeat;
                    position: relative;">

        <!-- Overlay Gelap Utama untuk Background Header -->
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

                    <h1 style="color: #ffffff;">Galeri</h1>

                    <p class="mt-3"
                       style="color: #ffffff; font-size: 18px;">
                        Dokumentasi tanaman obat, tanaman hias, dan pohon besar
                        di lingkungan Universitas Hindu Indonesia.
                    </p>
                </div>
            </div>
        </div>
    </section>
    <!-- END SECTION TOP -->

    <!-- START GALLERY -->
    <section id="gallery" class="works_area section-padding">
        <div class="container">

            <!-- Section Title -->
            <div class="section-title text-center wow zoomIn">
                <h2>Galeri Taru Usadha UNHI</h2>
                <p class="mt-3">
                    Lihat koleksi foto tanaman obat, tanaman hias, dan pohon besar
                    di lingkungan kampus yang asri dan hijau.
                </p>
                <div></div>
            </div>

            <!-- Filter Kategori -->
            <div class="col-lg-12 text-center mb-5">
                <ul class="portfolio-filters">
                    <li class="filter active" data-filter="all">Semua</li>
                    <li class="filter" data-filter="tanaman-obat">Tanaman Obat</li>
                    <li class="filter" data-filter="tanaman-hias">Tanaman Hias</li>
                    <li class="filter" data-filter="pohon-besar">Pohon Besar</li>
                </ul>
            </div>

            <!-- Gallery Items -->
            <div class="row portfolio-items-list">

                @forelse ($galleries as $item)
                    <div class="col-lg-4 col-md-6 col-sm-12 mb-4 mix {{ $item->category }}">
                        <div class="card shadow-sm h-100">
                            <img src="{{ asset('storage/portfolio/' . $item->image) }}"
                                 class="card-img-top"
                                 alt="{{ $item->title }}"
                                 style="height: 220px; object-fit: cover;">

                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title font-weight-bold mb-1">{{ $item->title }}</h5>
                                <p class="text-muted mb-2"><i class="fa fa-map-marker-alt text-warning mr-2"></i>{{ $item->location }}</p>

                                <p class="card-text text-muted mb-3">{{ \Illuminate\Support\Str::limit($item->description, 120) }}</p>

                                <div class="mt-auto">
                                    <a href="{{ route('gallery.show', $item->id) }}" class="btn btn-link p-0 font-weight-bold">Baca selengkapnya <i class="fa fa-arrow-right ml-2"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                @empty
                    <!-- Tampilan Terbuka Jika Data Galeri di Database Kosong -->
                    <div class="col-12 text-center py-5 text-muted">
                        <div class="py-4" style="background: #f8f9fa; border-radius: 8px; border: 1px dashed #dee2e6;">
                            <i class="fa fa-image fa-3x text-muted mb-3" style="opacity: 0.5;"></i>
                            <p class="mb-0 font-weight-bold">Belum ada dokumentasi foto tanaman yang diunggah.</p>
                            <small class="text-muted">Silakan menambahkan data baru melalui panel admin.</small>
                        </div>
                    </div>
                @endforelse

            </div>
            <!-- END GALLERY ITEMS -->

        </div>
    </section>
    <!-- END GALLERY -->

@endsection
