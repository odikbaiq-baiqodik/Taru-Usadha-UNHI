@extends('layouts.admin')

@section('title', 'Kelola Galeri - Taru Usadha UNHI')

@section('content')
    <div class="container-fluid px-0">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
                <p class="text-uppercase text-success mb-2" style="letter-spacing: 0.15em; font-size: 0.85rem;">Manajemen Galeri</p>
                <h1 class="admin-header-small mb-1">Daftar Galeri</h1>
                <p class="text-muted mb-0" style="max-width: 640px; line-height: 1.7;">
                    Tambah, ubah, atau hapus dokumentasi foto tanaman obat, tanaman hias, dan pohon besar di admin panel.
                </p>
            </div>

            <button type="button"
                    class="btn btn-success rounded-pill px-4 py-2"
                    data-toggle="modal"
                    data-target="#modalAddGallery"
                    style="font-weight: 700; letter-spacing: 0.3px;">
                Tambah Data
            </button>
        </div>

        @if (session('success'))
            <div class="alert alert-success shadow-sm border-0 rounded-pill py-3 px-4 mb-4">
                {{ session('success') }}
            </div>
        @endif

        @if ($errors->any())
            <div class="alert alert-danger shadow-sm border-0 rounded-pill py-3 px-4 mb-4">
                <ul class="mb-0">
                    @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <div class="card admin-card mb-4">
            <div class="card-body p-4">
                <div class="table-responsive">
                    <table class="table table-striped table-bordered mb-0">
                        <thead class="thead-light">
                            <tr>
                                <th style="width: 60px;">#</th>
                                <th>Judul</th>
                                <th>Lokasi</th>
                                <th>Kategori</th>
                                <th>Gambar</th>
                                <th>Tanggal</th>
                                <th style="width: 190px;">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            @forelse ($galleries as $index => $item)
                                <tr>
                                    <td>{{ $index + 1 }}</td>
                                    <td>{{ $item->title }}</td>
                                    <td>{{ $item->location }}</td>
                                    <td class="text-capitalize">{{ str_replace('-', ' ', $item->category) }}</td>
                                    <td>
                                        <img src="{{ asset('storage/portfolio/' . $item->image) }}"
                                             alt="{{ $item->title }}"
                                             style="max-width: 120px; max-height: 80px; object-fit: cover; border-radius: 12px;">
                                    </td>
                                    <td>{{ $item->created_at->format('d M Y') }}</td>
                                    <td>
                                        <a href="{{ route('admin.gallery.edit', $item) }}"
                                           class="btn btn-sm btn-outline-success mr-2"
                                           style="min-width: 80px;">
                                            Edit
                                        </a>

                                        <form action="{{ route('admin.gallery.destroy', $item) }}"
                                              method="POST"
                                              class="d-inline-block"
                                              onsubmit="return confirm('Apakah Anda yakin ingin menghapus data galeri ini?');">
                                            @csrf
                                            @method('DELETE')
                                            <button type="submit" class="btn btn-sm btn-danger" style="min-width: 80px;">
                                                Hapus
                                            </button>
                                        </form>
                                    </td>
                                </tr>
                            @empty
                                <tr>
                                    <td colspan="7" class="text-center text-muted py-4">
                                        Belum ada data galeri yang tersedia.
                                    </td>
                                </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Tambah Gallery -->
    <div class="modal fade" id="modalAddGallery" tabindex="-1" role="dialog" aria-labelledby="modalAddGalleryLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
            <div class="modal-content" style="border-radius: 24px; overflow: hidden;">
                <div class="modal-header bg-success text-white" style="border-bottom: none;">
                    <h5 class="modal-title" id="modalAddGalleryLabel" style="font-weight: 800;">Tambah Data Galeri</h5>
                    <button type="button" class="close text-white" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body p-4" style="background: #f8fff8;">
                    <form method="POST" action="{{ route('admin.gallery.store') }}" enctype="multipart/form-data">
                        @csrf

                        <div class="form-group">
                            <label class="form-label">Nama Tanaman</label>
                            <input type="text" name="title" value="{{ old('title') }}" required class="form-control rounded-pill border-success" placeholder="Masukkan nama tanaman">
                        </div>

                        <div class="form-group">
                            <label class="form-label">Lokasi Tanaman</label>
                            <input type="text" name="location" value="{{ old('location') }}" required class="form-control rounded-pill border-success" placeholder="Contoh: Depan Rektorat, Lapangan Utama, Gedung Lab">
                        </div>

                        <div class="form-group">
                            <label class="form-label">Kategori</label>
                            <select name="category" required class="form-control rounded-pill border-success">
                                <option value="">Pilih kategori</option>
                                <option value="tanaman-obat" {{ old('category') === 'tanaman-obat' ? 'selected' : '' }}>Tanaman Obat</option>
                                <option value="tanaman-hias" {{ old('category') === 'tanaman-hias' ? 'selected' : '' }}>Tanaman Hias</option>
                                <option value="pohon-besar" {{ old('category') === 'pohon-besar' ? 'selected' : '' }}>Pohon Besar</option>
                            </select>
                        </div>

                        <!-- Field Deskripsi: Ditambahkan sesuai permintaan -->
                        <div class="form-group">
                            <label class="form-label">Deskripsi Tanaman</label>
                            <textarea name="description" class="form-control" rows="5" required placeholder="Masukkan deskripsi lengkap tanaman">{{ old('description') }}</textarea>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Gambar</label>
                            <input type="file" name="image" accept="image/jpeg,image/png,image/jpg" required class="form-control-file">
                            <small class="form-text text-muted">Format: jpeg, png, jpg. Maksimal 2MB.</small>
                        </div>

                        <div class="text-right mt-4">
                            <button type="button" class="btn btn-secondary rounded-pill mr-2" data-dismiss="modal">Batal</button>
                            <button type="submit" class="btn btn-success rounded-pill px-4">Simpan</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
@endsection
