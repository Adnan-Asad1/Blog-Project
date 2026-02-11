import React, { useEffect, useState } from "react";
import BlogCard from "./BlogCard";

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch blogs from backend
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/AllBlog"); // ✅ Laravel API endpoint
        const data = await res.json();

        if (data.success) {
          setBlogs(data.data); 
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">Loading blogs...</div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Header Row */}
      <div className="flex justify-between items-center pt-8 mb-6">
        <h4 className="text-lg font-semibold">Blogs</h4>
        <a
          href="/create"
          className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          Create
        </a>
      </div>

      {/* Grid for Blog Cards */}
      {blogs.length === 0 ? (<p className="text-gray-500">No blogs found.</p>) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogPage;
