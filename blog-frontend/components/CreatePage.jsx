import React, { useState } from "react";
import Editor from "react-simple-wysiwyg";
import { useNavigate } from "react-router-dom";
import Toast from "./Toast";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [html, setHtml] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState(null);
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({}); // 👈 backend errors state

  const navigate = useNavigate();

  function onChange(e) {
    setHtml(e.target.value);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("shortDesc", shortDesc);
    formData.append("description", html);
    formData.append("author", author);
    if (image) {
      formData.append("image", image);
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/Blog", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setToast({ message: data.message || "Blog created successfully!", type: "success" });
        setErrors({}); // clear old errors

        setTimeout(() => {
          navigate("/");
        }, 1200);
      } else if (res.status === 422) {
        // 👇 Laravel validation errors
        setErrors(data.errors || {});
        setToast({ message: "Please fix the highlighted errors.", type: "error" });
      } else {
        setToast({ message: "Something went wrong", type: "error" });
      }
    } catch (err) {
      console.error(err);
      setToast({ message: "Server error, try again later", type: "error" });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 mb-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="flex justify-between items-center pt-8 mb-6">
        <h4 className="text-lg font-semibold">Create Blog</h4>
        <a href="/" className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition">
          Back
        </a>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-6" encType="multipart/form-data">
  {/* Title */}
  <div className="mb-4">
    <label className="block text-gray-700 font-medium mb-2">Title</label>
    <input
      type="text"
      placeholder="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required                // 👈 browser side required
      minLength={5}          // 👈 Laravel rule match
      className={`w-full border rounded-md px-3 py-2 focus:ring-2 focus:outline-none 
        ${errors.title ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-black"}`}
    />
    {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title[0]}</p>}
  </div>

  {/* Short Description */}
  <div className="mb-4">
    <label className="block text-gray-700 font-medium mb-2">Short Description</label>
    <input
      type="text"
      placeholder="Short description"
      value={shortDesc}
      onChange={(e) => setShortDesc(e.target.value)}
      required
      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-black focus:outline-none"
    />
  </div>

  {/* Description */}
  <div className="mb-4">
    <label className="block text-gray-700 font-medium mb-2">Description</label>
    <Editor
      containerProps={{ style: { height: "270px" } }}
      value={html}
      onChange={onChange}
    />
    {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description[0]}</p>}
  </div>

  {/* Image */}
  <div className="mb-4">
    <label className="block text-gray-700 font-medium mb-2">Image</label>
    <input
      type="file"
      onChange={(e) => setImage(e.target.files[0])}
      accept="image/*"   // 👈 sirf images
      required
      className="w-full text-gray-700 border border-gray-300 rounded-md px-3 py-2"
    />
  </div>

  {/* Author */}
  <div className="mb-4">
    <label className="block text-gray-700 font-medium mb-2">Author</label>
    <input
      type="text"
      placeholder="Author"
      value={author}
      onChange={(e) => setAuthor(e.target.value)}
      required
      minLength={3}     // 👈 Laravel rule match
      className={`w-full border rounded-md px-3 py-2 focus:ring-2 focus:outline-none 
        ${errors.author ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-black"}`}
    />
    {errors.author && <p className="text-red-500 text-sm mt-1">{errors.author[0]}</p>}
  </div>

  <button
    type="submit"
    className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition"
  >
    Create
  </button>
</form>

    </div>
  );
};

export default CreatePage;
