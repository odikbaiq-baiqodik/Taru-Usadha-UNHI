@extends('layouts.admin')

@section('title', 'Dashboard Admin - Taru Usadha UNHI')

@section('content')
    <div class="container-fluid px-0">
        <!-- TOP HEADER HEADER SECTION (Gaya Minimalis Modern) -->
        <div class="d-flex justify-content-between align-items-start mb-5" style="border-bottom: 1px solid #e9ecef; padding-bottom: 25px;">
            <div>
                <p class="text-uppercase text-success mb-1 font-weight-bold" style="letter-spacing: 0.2em; font-size: 0.8rem;">
                    <i class="fa fa-th-large mr-1"></i> Dashboard Panel
                </p>
                <h1 class="admin-header-small mb-2" style="font-size: 2.5rem; font-weight: 700; color: #0c2616; letter-spacing: -0.5px;">Ringkasan Admin</h1>
                <p class="text-muted mb-0" style="max-width: 600px; line-height: 1.7; font-size: 0.95rem;">
                    Kelola konten galeri Taru Usadha UNHI dari satu tempat yang aman dan konsisten dengan tampilan utama situs.
                </p>
            </div>

            <!-- Quick Date Badge Penunjuk Waktu Aktif -->
            <div class="bg-white px-3 py-2 rounded-lg shadow-sm border text-muted small d-none d-sm-inline-block" style="border-radius: 8px;">
                <i class="fa fa-calendar-alt text-success mr-2"></i> {{ date('d M Y') }}
            </div>
        </div>

        <!-- STATS CARD GRID AREA -->
        <div class="row">
            <div class="col-xl-4 col-md-6 mb-4">
                <!-- Efek Transisi Hover Lembut & Border Khas Hijau Kampus -->
                <div class="card admin-card h-100 border-0 shadow-sm" style="border-radius: 16px; background: #ffffff; transition: all 0.3s ease; border-left: 5px solid #28a745 !important;">
                    <div class="card-body p-4">

                        <div class="d-flex align-items-center justify-content-between mb-4">
                            <div>
                                <p class="text-uppercase text-muted mb-1 font-weight-600" style="letter-spacing: 0.12em; font-size: 0.8rem;">Total Dokumentasi</p>
                                <h2 class="mb-0 font-weight-bold" style="font-size: 3rem; color: #0c2616; letter-spacing: -1px;">
                                    {{ $totalGallery }}
                                </h2>
                            </div>

                            <!-- Ikon Gradasi Mewah Hijau Taru Usadha -->
                            <div class="rounded-lg d-flex align-items-center justify-content-center shadow-sm"
                                 style="width: 60px; height: 60px; border-radius: 12px; background: linear-gradient(135deg, #28a745, #1e7e34);">
                                <i class="fa fa-images text-white" style="font-size: 1.5rem;"></i>
                            </div>
                        </div>

                        <!-- Keterangan Tambahan yang Lebih Terbaca -->
                        <div class="pt-3" style="border-top: 1px dashed #e9ecef;">
                            <p class="text-muted mb-0" style="line-height: 1.6; font-size: 0.88rem;">
                                Data galeri yang tersimpan kini dapat dikelola melalui halaman admin. Pastikan hanya akun admin resmi yang dapat mengakses area ini.
                            </p>
                        </div>

                    </div>
                </div>
            </div>

            <!-- Bantuan Shortcut Box Cepat (Saran Desain Tambahan) -->
            <div class="col-xl-4 col-md-6 mb-4">
                <div class="card h-100 border-0 shadow-sm" style="border-radius: 16px; background: linear-gradient(135deg, #0c2616, #143d24); color: #ffffff;">
                    <div class="card-body p-4 d-flex flex-column justify-content-between">
                        <div>
                            <h5 class="font-weight-bold mb-2">Akses Menu Cepat</h5>
                            <p class="text-white-50 small mb-4" style="line-height: 1.6;">Ingin memperbarui koleksi tanaman obat atau dokumentasi pohon besar kampus?</p>
                        </div>
                        <a href="{{ route('admin.gallery') }}" class="btn btn-light btn-block text-success font-weight-bold py-2 shadow-sm" style="border-radius: 10px; background: #ffffff; color: #0c2616 !important; border: none;">
                            <i class="fa fa-arrow-right mr-1"></i> Kelola Galeri Sekarang
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
@endsection
