<!-- START FOOTER -->
<footer class="footer-area">
    <div class="container">

        <!-- Footer Content -->
        <div class="row footer-padding">

            <!-- Logo & Deskripsi -->
            <div class="col-lg-4 col-md-6 col-sm-12 mb-4">
                <div class="single_footer">
                    <h4>Taru Usadha UNHI</h4>
                    <p style="color: #cccccc; line-height: 1.8; margin-top: 20px;">
                        Platform virtual tour interaktif yang memperkenalkan tanaman obat
                        dan pohon besar di lingkungan Universitas Hindu Indonesia sebagai
                        media edukasi, pelestarian, dan dokumentasi digital.
                    </p>
                </div>
            </div>

            <!-- Navigasi -->
            <div class="col-lg-2 col-md-6 col-sm-6 mb-4">
                <div class="single_footer">
                    <h4>Navigasi</h4>
                    <div class="footer_contact">
                        <ul>
                            <li><a href="{{ url('/') }}">Beranda</a></li>
                            <li><a href="{{ url('/about') }}">Tentang</a></li>
                            <li><a href="{{ url('/virtual-tour') }}">Virtual Tour</a></li>
                            <li><a href="{{ url('/gallery') }}">Galeri</a></li>
                            <li><a href="{{ url('/team') }}">Tim</a></li>
                            <li><a href="{{ url('/contact') }}">Kontak</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Kontak -->
            <div class="col-lg-3 col-md-6 col-sm-6 mb-4">
                <div class="single_footer">
                    <h4>Kontak</h4>
                    <div class="footer_contact">
                        <ul>
                            <li>
                                <i class="fa fa-map-marker"></i>
                                <span>Universitas Hindu Indonesia, Denpasar, Bali</span>
                            </li>
                            <li>
                                <i class="fa fa-envelope"></i>
                                <span>info@unhi.ac.id</span>
                            </li>
                            <li>
                                <i class="fa fa-globe"></i>
                                <a href="https://site.unhi.ac.id/id"
                                   target="_blank"
                                   rel="noopener noreferrer">
                                    <span>www.unhi.ac.id</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Media Sosial -->
            <div class="col-lg-3 col-md-6 col-sm-12 mb-4">
                <div class="single_footer">
                    <h4>Media Sosial</h4>
                    <p style="color: #cccccc; margin-top: 20px;">
                        Ikuti informasi terbaru mengenai Taru Usadha UNHI.
                    </p>

                    <div class="footer_social mt-3">
                        <a href="https://www.instagram.com/unhidenpasar/"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="social-icon">
                            <i class="fa fa-instagram"></i>
                        </a>

                        <a href="https://www.youtube.com/@UNHITV"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="social-icon">
                            <i class="fa fa-youtube"></i>
                        </a>

                        <a href="https://www.facebook.com/unhidenpasar"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="social-icon">
                            <i class="fa fa-facebook"></i>
                        </a>
<!--
                        <a href="https://www.tiktok.com/@unhidenpasar"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="social-icon">
                            <i class="fa fa-music"></i>
                        </a> -->
                    </div>
                </div>
            </div>

        </div>
        <!-- END Footer Content -->

        <!-- Footer Bottom -->
        <div class="row text-center">
            <div class="col-12">
                <div class="footer-bottom"
                     style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 25px; margin-top: 20px;">
                    <p class="footer_copyright mb-0">
                        © {{ date('Y') }} <strong>Taru Usadha UNHI</strong>. All Rights Reserved.
                        <br>
                        Developed by Tim Pengembang Universitas Hindu Indonesia.
                    </p>
                </div>
            </div>
        </div>

    </div>
</footer>
<!-- END FOOTER -->

<!-- Custom CSS Footer Social -->
<style>
.footer_social {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 15px;
}

.footer_social .social-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: 50%;
    text-decoration: none;
    color: #ffffff !important;
    font-size: 18px;
    transition: all 0.3s ease;
}

.footer_social .social-icon i {
    color: #ffffff !important;
}

.footer_social .social-icon:hover {
    background-color: #28a745;
    border-color: #28a745;
    color: #ffffff !important;
    transform: translateY(-3px);
}

.footer_social .social-icon:hover i {
    color: #ffffff !important;
}
</style>
