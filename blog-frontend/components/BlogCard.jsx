import React from "react";

const BlogCard = ({ blog }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Image */}
      <img
        src={blog.image ? `http://127.0.0.1:8000/storage/${blog.image}` : "https://placehold.co/600x400"}
        alt={blog.title}
        className="w-full h-48 object-cover"
      />

      {/* Card Body */}
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-2">{blog.title}</h2>
        <p className="text-gray-600 mb-4">{blog.shortDesc || "No short description"}</p>

        {/* Actions */}
        <div className="flex justify-between items-center">
          <a
            href={`/blogs/${blog.id}`}
            className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            Details
          </a>

          <span className="text-gray-500 text-sm">✍️ {blog.author}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
