@extends('layouts.app')

@section('title', 'Kontak - Taru Usadha UNHI')

@section('content')

    <!-- START SECTION TOP -->
    <section class="section-top"
             style="background-image: url('{{ asset('assets/img/bg/home-bg.jpg') }}');
                    background-size: cover;
                    background-position: center center;
                    background-repeat: no-repeat;
                    position: relative;">

        <!-- Overlay -->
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
                    <h1 style="color: #ffffff;">Kontak</h1>
                    <p class="mt-3"
                       style="color: #ffffff; font-size: 18px;">
                        Hubungi tim <strong>Taru Usadha UNHI</strong> untuk informasi,
                        kerja sama, dan pertanyaan terkait virtual tour tanaman obat.
                    </p>
                </div>
            </div>
        </div>
    </section>
    <!-- END SECTION TOP -->

    <!-- START CONTACT FORM -->
    <section class="contact-area section-padding">
        <div class="container">

            <!-- Section Title -->
            <div class="section-title text-center wow zoomIn">
                <h2>Hubungi Kami</h2>
                <p class="mt-3">
                    Silakan kirim pesan kepada kami jika Anda memiliki pertanyaan,
                    saran, atau ingin bekerja sama dalam pengembangan media edukasi digital.
                </p>
                <div></div>
            </div>

            <div class="row">

                <!-- FORM -->
                <div class="col-lg-8 col-md-7 col-sm-12">
                    <div class="single_contact_one">
                        <div class="contact">

                            @if(session('success'))
                                <div class="alert alert-success alert-dismissible fade show" role="alert">
                                    {{ session('success') }}
                                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                                </div>
                            @endif

                            @if(session('error'))
                                <div class="alert alert-danger alert-dismissible fade show" role="alert">
                                    {{ session('error') }}
                                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                                </div>
                            @endif

                            @if($errors->any())
                                <div class="alert alert-danger">
                                    <ul class="mb-0">
                                        @foreach($errors->all() as $error)
                                            <li>{{ $error }}</li>
                                        @endforeach
                                    </ul>
                                </div>
                            @endif

                            <form action="{{ route('contact.send') }}" method="POST">
                                @csrf

                                <div class="row">

                                    <div class="form-group col-md-6">
                                        <input type="text"
                                               name="name"
                                               class="form-control"
                                               placeholder="Nama Lengkap"
                                               required>
                                    </div>

                                    <div class="form-group col-md-6">
                                        <input type="email"
                                               name="email"
                                               class="form-control"
                                               placeholder="Alamat Email"
                                               required>
                                    </div>

                                    <div class="form-group col-md-12">
                                        <input type="text"
                                               name="subject"
                                               class="form-control"
                                               placeholder="Subjek"
                                               required>
                                    </div>

                                    <div class="form-group col-md-12">
                                        <textarea rows="6"
                                                  name="message"
                                                  class="form-control"
                                                  placeholder="Tuliskan pesan Anda..."
                                                  required></textarea>
                                    </div>

                                    <div class="col-md-12 text-center">
                                        <button type="submit"
                                                class="btn btn-contact-bg">
                                            Kirim Pesan
                                        </button>
                                    </div>

                                </div>
                            </form>

                        </div>
                    </div>
                </div>
                <!-- END FORM -->

                <!-- CONTACT INFO -->
                <div class="col-lg-4 col-md-5 col-sm-12">
                    <div class="single_contact_two">

                        <div class="single_address">
                            <i class="fa fa-university color-one"></i>
                            <h4>Lokasi Kampus</h4>
                            <p>
                                Universitas Hindu Indonesia (UNHI)<br>
                                Jl. Sangalangit, Tembau,<br>
                                Denpasar Timur, Bali
                            </p>
                        </div>

                        <div class="single_address">
                            <i class="fa fa-phone color-two"></i>
                            <h4>Telepon</h4>
                            <p>(0361) 464700</p>
                        </div>

                        <div class="single_address">
                            <i class="fa fa-envelope color-three"></i>
                            <h4>Email</h4>
                            <p>info@unhi.ac.id</p>
                        </div>

                        <div class="single_address single_address_mbnone">
                            <i class="fa fa-globe color-four"></i>
                            <h4>Website</h4>
                            <p>www.unhi.ac.id</p>
                        </div>

                    </div>
                </div>
                <!-- END CONTACT INFO -->

            </div>
        </div>
    </section>
    <!-- END CONTACT FORM -->

    <!-- START MAP -->
    <div class="map">
        <iframe
            src="https://www.google.com/maps?q=Universitas%20Hindu%20Indonesia%20Denpasar&output=embed"
            style="border:0; width:100%; height:450px;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade">
        </iframe>
    </div>
    <!-- END MAP -->

@endsection
