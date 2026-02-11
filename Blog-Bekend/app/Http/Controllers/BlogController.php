<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class BlogController extends Controller
{
  public function index()
    {
        // Get all blogs in descending order by created_at
        $blogs = Blog::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Blogs fetched successfully!',
            'data'    => $blogs
        ], 200);
    }


   public function show(){
    
   }

   public function store(Request $request)
    {
        $request->validate([
            'title'     => 'required|string|min:5',
            'author'    => 'required|string|min:3',
            'description' => 'required|string',
        ]);

        $path = null;
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('blogs', 'public');
        }

        $blog = Blog::create([
            'title'       => $request->title,
            'shortDesc'   => $request->shortDesc, 
            'image'       => $path,
            'description' => $request->description,
            'author'      => $request->author,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Blog created successfully!',
            'data'    => $blog
        ], 201);
    }


   public function update(){
    
   }

   public function destroy(){
    
   } 


}
