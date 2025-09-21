import React, { useState, useRef, useCallback, useEffect } from "react";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "./cropImage";
import { FaUserCircle } from "react-icons/fa";

export default function ProfilePictureUpload({ initialUrl }) {
  const [image, setImage] = useState(null);
  const [uploadedUrl, setUploadedUrl] = useState(initialUrl || null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const inputRef = useRef(null);

  const onCropComplete = useCallback((croppedArea, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleUploadClick = () => inputRef.current.click();
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
    setIsModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
    setImage(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  };

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.profilePictureUrl) {
        const backendBase = "http://localhost:5028";
        const fullUrl = parsed.profilePictureUrl.startsWith("http")
          ? parsed.profilePictureUrl
          : `${backendBase}${parsed.profilePictureUrl}`;
        setUploadedUrl(fullUrl); // postavi avatar
      }
    }
  }, []); // samo jednom na mount

  const handleCropAndUpload = async () => {
    try {
      const croppedBlob = await getCroppedImg(image, croppedAreaPixels);
      const formData = new FormData();
      formData.append("File", croppedBlob, "profile.jpg");

      const res = await fetch(
        "http://localhost:5028/api/users/upload-profile-picture",
        { method: "POST", body: formData, credentials: "include" }
      );

      const data = await res.json();
      const backendBase = "http://localhost:5028";
      const fullUrl = data.url.startsWith("http")
        ? data.url
        : `${backendBase}${data.url}`;

      setUploadedUrl(`${fullUrl}?v=${Date.now()}`); // cache bust

      // dispatch event da Header update-a avatar
      window.dispatchEvent(
        new CustomEvent("profilePictureUpdated", { detail: fullUrl })
      );

      setIsModalOpen(false);
      setImage(null);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
    } catch (err) {
      console.error("Upload failed:", err);
      setUploadedUrl(null);
    }
  };

  return (
    <div>
      <div
        onClick={handleUploadClick}
        className="w-12 h-12 rounded-full overflow-hidden cursor-pointer flex items-center justify-center bg-white"
      >
        {!uploadedUrl && <FaUserCircle size={48} className="text-[#003262]" />}
        {uploadedUrl && (
          <img
            src={uploadedUrl}
            alt="Profile"
            className="w-full h-full object-cover"
            onError={() => setUploadedUrl(null)}
          />
        )}
      </div>

      <input
        type="file"
        ref={inputRef}
        className="hidden"
        onChange={handleFileChange}
        accept=".jpg,.jpeg,.png"
      />

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-white p-5 rounded-lg w-96 h-[450px] flex flex-col gap-3">
            <div className="relative flex-1 bg-black">
              <Cropper
                image={image}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={handleCancel}
                className="px-3 py-1 rounded bg-[#00264d] text-white hover:bg-blue-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleCropAndUpload}
                className="px-3 py-1 rounded bg-[#00264d] text-white hover:bg-blue-700 transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
