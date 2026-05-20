@extends('layouts.admin')

@php /** @var \App\Models\Gallery $gallery */ @endphp

@section('title', 'Edit Galeri - Taru Usadha UNHI')

@section('content')
    <div class="container-fluid px-0">
        <div class="mb-4">
            <p class="text-uppercase text-success mb-2" style="letter-spacing: 0.15em; font-size: 0.85rem;">Edit Galeri</p>
            <h1 class="admin-header-small mb-1">Ubah Data Galeri</h1>
            <p class="text-muted mb-0" style="max-width: 640px; line-height: 1.7;">
                Perbarui judul, kategori, atau gambar galeri. Gambar lama akan otomatis dihapus setelah diganti.
            </p>
        </div>

        <div class="card admin-card mb-4">
            <div class="card-body p-4">
                @if ($errors->any())
                    <div class="alert alert-danger shadow-sm border-0 rounded-pill py-3 px-4 mb-4">
                        <ul class="mb-0">
                            @foreach ($errors->all() as $error)
                                <li>{{ $error }}</li>
                            @endforeach
                        </ul>
                    </div>
                @endif

                <form method="POST" action="{{ route('admin.gallery.update', $gallery) }}" enctype="multipart/form-data">
                    @csrf
                    @method('PUT')

                    <div class="form-group">
                        <label class="form-label">Nama Tanaman</label>
                        <input type="text" name="title" value="{{ old('title', $gallery->title) }}" required class="form-control rounded-pill border-success" placeholder="Masukkan nama tanaman">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Lokasi Tanaman</label>
                        <input type="text" name="location" value="{{ old('location', $gallery->location) }}" required class="form-control rounded-pill border-success" placeholder="Contoh: Depan Rektorat, Lapangan Utama, Gedung Lab">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Kategori</label>
                        <select name="category" required class="form-control rounded-pill border-success">
                            <option value="">Pilih kategori</option>
                            <option value="tanaman-obat" {{ old('category', $gallery->category) === 'tanaman-obat' ? 'selected' : '' }}>Tanaman Obat</option>
                            <option value="tanaman-hias" {{ old('category', $gallery->category) === 'tanaman-hias' ? 'selected' : '' }}>Tanaman Hias</option>
                            <option value="pohon-besar" {{ old('category', $gallery->category) === 'pohon-besar' ? 'selected' : '' }}>Pohon Besar</option>
                        </select>
                    </div>

                    <!-- Field Deskripsi: Ditambahkan pada form edit -->
                    <div class="form-group">
                        <label class="form-label">Deskripsi Tanaman</label>
                        <textarea name="description" class="form-control" rows="5" required placeholder="Masukkan deskripsi lengkap tanaman">{{ old('description', $gallery->description) }}</textarea>
                    </div>

                    <div class="form-group mb-4">
                        <label class="form-label">Gambar Saat Ini</label>
                        <div>
                            <img src="{{ asset('storage/portfolio/' . $gallery->image) }}"
                                 alt="{{ $gallery->title }}"
                                 style="max-width: 240px; max-height: 180px; object-fit: cover; border-radius: 16px;">
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Ganti Gambar</label>
                        <input type="file" name="image" accept="image/jpeg,image/png,image/jpg" class="form-control-file">
                        <small class="form-text text-muted">Kosongkan jika tidak ingin mengganti gambar.</small>
                    </div>

                    <div class="d-flex justify-content-between align-items-center mt-4">
                        <a href="{{ route('admin.gallery') }}" class="btn btn-outline-secondary rounded-pill px-4 py-2">Kembali</a>
                        <button type="submit" class="btn btn-success rounded-pill px-4 py-2">Perbarui</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
@endsection
