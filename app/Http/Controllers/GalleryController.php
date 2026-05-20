<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Str;

class GalleryController extends Controller
{
    /**
     * Display a listing of the gallery items.
     */
    public function index()
    {
        $galleries = Gallery::orderBy('created_at', 'desc')->get();

        return view('admin.gallery.index', compact('galleries'));
    }

    /**
     * Display the specified gallery item for public detail page.
     */
    public function show($id)
    {
        $gallery = Gallery::findOrFail($id);

        return view('page.gallery-detail', compact('gallery'));
    }

    /**
     * Store a newly created gallery item in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'location' => ['required', 'string', 'max:255'],
            'category' => ['required', 'in:tanaman-obat,tanaman-hias,pohon-besar'],
            // Menambahkan validasi untuk field deskripsi
            'description' => ['required', 'string'],
            'image' => ['required', 'image', 'mimes:jpeg,png,jpg', 'max:2048'],
        ]);

        $file = $request->file('image');
        $filename = now()->format('YmdHis') . '_' . Str::slug($request->title) . '.' . $file->getClientOriginalExtension();
        $file->storeAs('public/portfolio', $filename);

        Gallery::create([
            'title' => $request->title,
            'location' => $request->location,
            'category' => $request->category,
            // Simpan deskripsi yang dikirim dari form
            'description' => $request->description,
            'image' => $filename,
        ]);

        return Redirect::route('admin.gallery')->with('success', 'Data galeri berhasil ditambahkan.');
    }

    /**
     * Show the form for editing the specified gallery item.
     */
    public function edit(Gallery $gallery)
    {
        return view('admin.gallery.edit', compact('gallery'));
    }

    /**
     * Update the specified gallery item in storage.
     */
    public function update(Request $request, Gallery $gallery)
    {
        $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'location' => ['required', 'string', 'max:255'],
            'category' => ['required', 'in:tanaman-obat,tanaman-hias,pohon-besar'],
            // Menambahkan validasi untuk field deskripsi pada update
            'description' => ['required', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg', 'max:2048'],
        ]);

        $data = [
            'title' => $request->title,
            'location' => $request->location,
            'category' => $request->category,
            // Sertakan deskripsi pada data yang diupdate
            'description' => $request->description,
        ];

        if ($request->hasFile('image')) {
            if ($gallery->image && Storage::exists('public/portfolio/' . $gallery->image)) {
                Storage::delete('public/portfolio/' . $gallery->image);
            }

            $file = $request->file('image');
            $filename = now()->format('YmdHis') . '_' . Str::slug($request->title) . '.' . $file->getClientOriginalExtension();
            $file->storeAs('public/portfolio', $filename);
            $data['image'] = $filename;
        }

        $gallery->update($data);

        return Redirect::route('admin.gallery')->with('success', 'Data galeri berhasil diperbarui.');
    }

    /**
     * Remove the specified gallery item from storage.
     */
    public function destroy(Gallery $gallery)
    {
        if ($gallery->image && Storage::exists('public/portfolio/' . $gallery->image)) {
            Storage::delete('public/portfolio/' . $gallery->image);
        }

        Gallery::destroy($gallery->id);

        return Redirect::route('admin.gallery')->with('success', 'Data galeri berhasil dihapus.');
    }
}
