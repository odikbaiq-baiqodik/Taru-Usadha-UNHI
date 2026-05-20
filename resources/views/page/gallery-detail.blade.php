{{-- resources/views/gallery-detail.blade.php --}}
@extends('layouts.app')

@section('title', $gallery->title . ' - Detail Galeri')

@section('content')

<section class="section-padding" style="padding: 100px 0 60px 0; background: #fafafa;">
    <div class="container">

        <div class="mb-4">
            <a href="{{ url()->previous() }}" class="btn btn-light shadow-sm" style="border-radius: 8px; padding: 8px 16px; font-weight: 500;">
                <i class="fa fa-arrow-left mr-2"></i> Kembali
            </a>
        </div>

        <div class="row">
            <div class="col-lg-5 mb-4">
                <div class="card shadow-sm border-0" style="border-radius: 12px; overflow: hidden; background: #ffffff;">
                    <div style="width: 100%; height: 420px; display: flex; align-items: center; justify-content: center; background: #ffffff; padding: 15px;">
                        <img src="{{ asset('storage/portfolio/' . $gallery->image) }}"
                             class="img-fluid"
                             alt="{{ $gallery->title }}"
                             style="max-height: 100%; max-width: 100%; object-fit: contain;">
                    </div>
                </div>
            </div>

            <div class="col-lg-7 pl-lg-4">
                <div class="p-2">
                    <h2 class="font-weight-bold mb-2" style="color: #111; font-size: 2rem; letter-spacing: -0.5px;">
                        {{ $gallery->title }}
                    </h2>

                    <p class="text-success font-weight-500 mb-4" style="font-size: 15px;">
                        <i class="fa fa-map-marker-alt text-warning mr-2" style="font-size: 16px;"></i>{{ $gallery->location }}
                    </p>

                    <hr style="border-top: 1px solid #e9ecef; margin-bottom: 25px;">

                    <div class="text-justify" style="font-size: 15px; color: #444; line-height: 1.8;">
                        {!! nl2br(e($gallery->description)) !!}
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

@endsection
