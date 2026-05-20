@extends('layouts.admin')

@section('title', 'Dashboard Admin - Taru Usadha UNHI')

@section('content')
    <div class="container-fluid px-0" style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">

        <!-- HEADER SECTION -->
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-5 pb-3 border-bottom" style="border-color: rgba(0,0,0,0.05) !important;">
            <div>
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb bg-transparent p-0 mb-2">
                        <li class="breadcrumb-item"><a href="#" class="text-success font-weight-semibold" style="text-decoration: none; font-size: 0.85rem; letter-spacing: 0.05em;">WORKSPACE</a></li>
                        <li class="breadcrumb-item active text-muted" aria-current="page" style="font-size: 0.85rem;">DASHBOARD</li>
                    </ol>
                </nav>
                <h1 class="admin-header-small mb-2" style="font-size: 2.25rem; font-weight: 700; color: #0c2616; letter-spacing: -0.02em;">Ringkasan Eksekutif</h1>
                <p class="text-muted mb-0" style="max-width: 600px; font-size: 0.95rem; line-height: 1.6;">
                    Selamat datang kembali. Berikut adalah ikhtisar data dan pintasan kendali operasional untuk sistem informasi tumbuhan obat Taru Usadha UNHI.
                </p>
            </div>

            <!-- Quick Action Button -->
            <div class="mt-3 mt-md-0">
                <a href="{{ route('admin.gallery') }}" class="btn btn-success px-4 py-2-5 d-inline-flex align-items-center shadow-sm" style="background: #28a745; border: none; border-radius: 8px; font-weight: 600; font-size: 0.9rem; gap: 8px; transition: all 0.3s;">
                    <i class="fa fa-plus-circle"></i> Kelola Galeri Baru
                </a>
            </div>
        </div>

        <!-- STATS & ANALYTICS CARDS -->
        <div class="row mb-4">

            <!-- Main Metric: Total Gallery -->
            <div class="col-xl-4 col-md-6 mb-4">
                <div class="card admin-card h-100 border-0 shadow-sm" style="border-radius: 14px; background: #ffffff; transition: transform 0.2s, box-shadow: 0 10px 25px rgba(12,38,22,0.03);">
                    <div class="card-body p-4 d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <div>
                                    <p class="text-uppercase text-muted font-weight-bold mb-1" style="letter-spacing: 0.08em; font-size: 0.75rem;">Total Inventaris Foto</p>
                                    <h2 class="mb-0" style="font-size: 3rem; font-weight: 800; color: #0c2616; letter-spacing: -0.03em;">{{ $totalGallery }}</h2>
                                </div>
                                <div class="rounded-xl d-flex align-items-center justify-content-center" style="width: 56px; height: 56px; background: rgba(40, 167, 69, 0.1); border-radius: 12px;">
                                    <i class="fa fa-images text-success" style="font-size: 1.5rem;"></i>
                                </div>
                            </div>
                            <div class="pt-2 border-top" style="border-color: rgba(0,0,0,0.04) !important;">
                                <span class="badge badge-soft-success px-2 py-1 mb-2" style="background: rgba(40,167,69,0.1); color: #28a745; font-weight: 600; border-radius: 4px; font-size: 0.78rem;">
                                    <i class="fa fa-check-circle mr-1"></i> Terkoneksi Database
                                </span>
                                <p class="text-muted mb-0" style="font-size: 0.88rem; line-height: 1.6;">
                                    Seluruh berkas media terintegrasi aman di dalam direktori penyimpanan publik simlink sistem.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Metric 2: Keamanan Akses -->
            <div class="col-xl-4 col-md-6 mb-4">
                <div class="card admin-card h-100 border-0 shadow-sm" style="border-radius: 14px; background: #ffffff;">
                    <div class="card-body p-4 d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <div>
                                    <p class="text-uppercase text-muted font-weight-bold mb-1" style="letter-spacing: 0.08em; font-size: 0.75rem;">Proteksi Autentikasi</p>
                                    <h2 class="mb-0" style="font-size: 1.75rem; font-weight: 700; color: #0c2616; padding-top: 10px; padding-bottom: 10px;">Strict Active</h2>
                                </div>
                                <div class="rounded-xl d-flex align-items-center justify-content-center" style="width: 56px; height: 56px; background: rgba(23, 162, 184, 0.1); border-radius: 12px;">
                                    <i class="fa fa-shield-alt text-info" style="font-size: 1.5rem;"></i>
                                </div>
                            </div>
                            <div class="pt-2 border-top" style="border-color: rgba(0,0,0,0.04) !important;">
                                <span class="badge badge-soft-info px-2 py-1 mb-2" style="background: rgba(23,162,184,0.1); color: #17a2b8; font-weight: 600; border-radius: 4px; font-size: 0.78rem;">
                                    <i class="fa fa-user-lock mr-1"></i> Admin Middleware
                                </span>
                                <p class="text-muted mb-0" style="font-size: 0.88rem; line-height: 1.6;">
                                    Hak akses disaring ketat melalui enkripsi Session Guard. Pengguna non-admin otomatis ditolak keluar panel.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Metric 3: Quick Status (Gaya Komponen Pro) -->
            <div class="col-xl-4 col-md-12 mb-4">
                <div class="card admin-card h-100 border-0 shadow-sm" style="border-radius: 14px; background: #ffffff;">
                    <div class="card-body p-4">
                        <p class="text-uppercase text-muted font-weight-bold mb-3" style="letter-spacing: 0.08em; font-size: 0.75rem;">Alokasi Data Tanaman</p>

                        <!-- Visual representation tracker bar (Bootstrap Murni) -->
                        <div class="space-tracker mb-3">
                            <div class="d-flex justify-content-between small text-muted mb-1 font-weight-semibold">
                                <span>Kerapian Data</span>
                                <span>100% Valid</span>
                            </div>
                            <div class="progress" style="height: 8px; border-radius: 10px;">
                                <div class="progress-bar bg-success" role="progressbar" style="width: 100%; border-radius: 10px;" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                        </div>

                        <p class="text-muted mb-0" style="font-size: 0.88rem; line-height: 1.6;">
                            Gunakan menu navigasi samping untuk memperbarui data katalog, memodifikasi relasi nama tanaman obat, hias, atau pohon besar kampus.
                        </p>
                    </div>
                </div>
            </div>

        </div>

        <!-- INFORMATION NOTICE BOARD -->
        <div class="row">
            <div class="col-12">
                <div class="p-4 rounded-lg d-flex flex-column flex-sm-row align-items-start align-items-sm-center border" style="background: #fafdfb; border-color: rgba(40,167,69,0.12) !important; border-radius: 10px; gap: 16px;">
                    <div class="p-2 bg-white rounded shadow-sm border d-flex align-items-center justify-content-center" style="width: 40px; height: 40px; color: #28a745;">
                        <i class="fa fa-info-circle"></i>
                    </div>
                    <div style="flex: 1;">
                        <h6 class="mb-1 font-weight-bold" style="color: #0c2616; font-size: 0.95rem;">Informasi Sinkronisasi Gambar</h6>
                        <p class="text-muted mb-0 small" style="line-height: 1.6;">
                            Jika visualisasi foto di halaman utama situs tidak muncul setelah proses unggah selesai, pastikan Anda telah menjalankan perintah tautan direktori <code class="text-danger bg-light px-1 py-0-5 rounded">php artisan storage:link</code> pada terminal server lokal Anda.
                        </p>
                    </div>
                </div>
            </div>
        </div>

    </div>
@endsection
