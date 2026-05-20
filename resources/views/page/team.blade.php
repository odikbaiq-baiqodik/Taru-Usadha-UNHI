@extends('layouts.app')

@section('title', 'Tim Pengembang - Taru Usadha UNHI')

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
                    <h1 style="color: #ffffff;">Tim Pengembang</h1>
                    <p class="mt-3"
                       style="color: #ffffff; font-size: 18px;">
                        Tim pengembang website virtual tour
                        <strong>Taru Usadha UNHI</strong>
                        sebagai media edukasi digital tanaman obat dan pohon besar.
                    </p>
                </div>
            </div>
        </div>
    </section>
    <!-- END SECTION TOP -->

    <!-- START TEAM PROFILE -->
    <section class="template_agent section-padding">
        <div class="container">
            <div class="row">
                <div class="col-lg-10 offset-lg-1 col-sm-12 col-xs-12">

                    @php
                        $teams = [
                            [
                                'name' => 'I Nyoman Hendra Pangestu',
                                'role' => 'Project Manager',
                                'image' => 'team-1.jpg',
                                'location' => 'Denpasar, Bali',
                                'description' => 'Bertanggung jawab dalam perencanaan, koordinasi, dan pengawasan seluruh tahapan pengembangan website virtual tour Taru Usadha UNHI agar berjalan sesuai tujuan, jadwal, dan target yang telah ditetapkan.',
                            ],
                            [
                                'name' => 'I Putu Angga Triyasa Putra',
                                'role' => 'Data Acquisition Specialist',
                                'image' => 'team-2.jpg',
                                'location' => 'Gianyar, Bali',
                                'description' => 'Bertugas melakukan pengumpulan data lapangan, dokumentasi foto panorama 360°, serta memastikan seluruh data visual dan informasi tanaman diperoleh secara lengkap dan akurat.',
                            ],
                            [
                                'name' => 'Ni Ketut Gayatri Kusuma Dewi',
                                'role' => 'Metadata Specialist',
                                'image' => 'team-3.jpg',
                                'location' => 'Karangasem, Bali',
                                'description' => 'Mengelola dan menyusun metadata setiap tanaman obat dan pohon besar, termasuk nama ilmiah, manfaat, klasifikasi, serta informasi pendukung lainnya agar mudah diakses dan dipahami.',
                            ],
                            [
                                'name' => 'Komang Odik Pramana',
                                'role' => 'Digital Curator & Web Developer',
                                'image' => 'team-4.jpg',
                                'location' => 'Denpasar, Bali',
                                'description' => 'Bertanggung jawab dalam pengembangan website, integrasi virtual tour, pengelolaan konten digital, serta memastikan tampilan dan fungsi sistem berjalan dengan baik.',
                            ],
                            [
                                'name' => 'Ni Kadek Anastasya Yunita Maharani',
                                'role' => 'Public Relations',
                                'image' => 'team-5.jpg',
                                'location' => 'Tabanan, Bali',
                                'description' => 'Bertugas menyusun strategi komunikasi, publikasi, dan promosi proyek Taru Usadha UNHI kepada civitas akademika dan masyarakat luas.',
                            ],
                        ];
                    @endphp

                    @foreach ($teams as $member)
                        <div class="single_agent mb-5">

                            <!-- FOTO -->
                            <div class="single_agent_image">
                                <img src="{{ asset('assets/img/team/' . $member['image']) }}"
                                     alt="{{ $member['name'] }}"
                                     class="team-photo">
                            </div>

                            <!-- DESKRIPSI -->
                            <div class="single_agent_content">
                                <h4>{{ $member['name'] }}</h4>
                                <h5>{{ $member['role'] }}</h5>

                                <h6>
                                    {{ $member['description'] }}
                                </h6>

                                <p>
                                    <i class="fa fa-university"></i>
                                    Universitas Hindu Indonesia
                                </p>

                                <p>
                                    <i class="fa fa-map-marker"></i>
                                    {{ $member['location'] }}
                                </p>
                            </div>
                            <!-- END CONTENT -->

                        </div>
                    @endforeach

                </div>
            </div>
        </div>
    </section>
    <!-- END TEAM PROFILE -->

    <!-- CUSTOM STYLE -->
    <style>
        /* Container setiap anggota */
        .single_agent {
            display: flex;
            align-items: flex-start;
            gap: 30px;
            background: #ffffff;
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            transition: all 0.3s ease;
        }

        .single_agent:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
        }

        /* Area Foto */
        .single_agent_image {
            width: 260px;
            height: 320px;
            overflow: hidden;
            border-radius: 12px;
            flex-shrink: 0;
            background: #f8f9fa;
        }

        /* Foto */
        .team-photo {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center top;
            display: block;
        }

        /* Konten di kanan */
        .single_agent_content {
            flex: 1;
        }

        .single_agent_content h4 {
            margin-bottom: 8px;
            font-weight: 700;
            font-size: 28px;
            color: #222;
        }

        .single_agent_content h5 {
            color: #28a745;
            font-weight: 600;
            margin-bottom: 20px;
            font-size: 18px;
        }

        .single_agent_content h6 {
            line-height: 1.9;
            color: #666;
            font-weight: 400;
            font-size: 16px;
            margin-bottom: 25px;
        }

        .single_agent_content p {
            margin-bottom: 10px;
            color: #555;
            font-size: 15px;
        }

        .single_agent_content p i {
            color: #28a745;
            width: 22px;
            margin-right: 6px;
        }

        /* Responsive */
        @media (max-width: 991px) {
            .single_agent {
                flex-direction: column;
                text-align: center;
            }

            .single_agent_image {
                margin: 0 auto;
                width: 100%;
                max-width: 320px;
                height: 380px;
            }

            .single_agent_content p i {
                width: auto;
                margin-right: 8px;
            }
        }
    </style>

@endsection
