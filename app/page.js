"use client";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [image, setImage] = useState([]);
  const [gallery, setGallery] = useState([]);

  const handleImageUpload = async (e) => {
    e.preventDefault();

    if (!image.length) {
      alert("Please select an image first");
      return;
    }

    const fd = new FormData();
    fd.append("myfile", image[0]); // ✅ matches backend "myfile"

    try {
      let res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      console.log("Upload response:", data);

      if (res.ok) {
        // ✅ add new image to gallery
        setGallery((prev) => [...prev, data.src]);
      }
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  return (
    <>
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <h1 className="text-2xl p-4 bg-blue-300 rounded-xl">
          MEDIA UPLOAD SERVICE
        </h1>
        <div className="bg-gray-400 w-full h-50 items-center justify-center text-xl font-bold text-white gap-4 p-4 rounded-xl flex flex-col">
          <input
            className="bg-amber-700 w-80 p-4 rounded-xl"
            type="file"
            accept="image/*"
            onChange={(e) => setImage([...e.target.files])}
          />
          <button
            className="hover:bg-amber-700 bg-amber-300 p-3 rounded-xl"
            onClick={handleImageUpload}
          >
            Upload
          </button>
        </div>
      </div>

      {/* ✅ Gallery Section */}
      <div className="bg-blue-300 w-full min-h-screen flex flex-col items-center justify-start text-4xl font-bold text-white p-6 gap-6">
        Gallery
        <div className="flex flex-wrap gap-4 justify-center">
          {gallery.map((src, idx) => (
            <div key={idx} className="bg-white p-2 rounded-xl shadow">
              <Image
                src={src}
                alt={`Uploaded ${idx}`}
                width={200}
                height={200}
                className="rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
