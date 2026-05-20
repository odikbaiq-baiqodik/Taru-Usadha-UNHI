<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\Request;

class PageController extends Controller
{
    public function home()
    {
        $galleries = Gallery::orderBy('created_at', 'desc')->take(6)->get();

        return view('page.home', compact('galleries'));
    }

    public function about()
    {
        return view('page.about');
    }
    public function gallery()
    {
        $galleries = Gallery::orderBy('created_at', 'desc')->get();

        return view('page.gallery', compact('galleries'));
    }
    public function virtualtour()
    {
        return view('page.virtual-tour');
    }

    public function team()
    {
        return view('page.team');
    }

    public function contact()
    {
        return view('page.contact');
    }

    public function eksplorVt()
    {
        return view('page.eksplor-vt');
    }
}
