"use client";
import Image from "next/image";
import { useState } from "react";
import { useDrop } from "react-dnd";

export default function Home() {
  const [image, setImage] = useState([]);

  const handleImageUpload = async (e) => {
    e.preventDefault();
    const fd = new FormData()
    fd.append('myfile', image[0])

    console.log(fd)
    let res = await fetch("/api/upload", {
      method: 'POST',
      body: fd,
    })
    console.log(res)

  }

  return (
    <>
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <h1 className="text-2xl p-4 bg-blue-300 rounded-xl">MEDIA UPLOAD SERVICE</h1>
        <div className="bg-gray-400 w-full h-50 items-center justify-center text-xl font-bold text-white gap-4 p-4 rounded-xl flex flex-col">
          <input className="bg-amber-700 w-80 p-4 rounded-xl" type="file" accept="image/*" onChange={(e) => setImage([...e.target.files])} />
          <button className="hover:bg-amber-700 bg-amber-300 p-3 rounded-xl" onClick={handleImageUpload}>Upload</button>
        </div>
      </div>
      <div className="bg-blue-300 w-full h-screen flex items-center justify-center text-4xl font-bold text-white">
        Gallery
      </div>
    </>
  );
}
