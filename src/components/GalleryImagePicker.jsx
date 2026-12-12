"use client";

import { useRef, useState } from "react";
import { ImagePlus, X, Loader2 } from "lucide-react";
import toast from "@/lib/toast";

const MAX_DIMENSION = 1280;
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB raw file limit

/**
 * Compresses and resizes a selected image file into a compact Data URL
 * so gallery photos can be stored reliably in MongoDB and rendered anywhere.
 */
function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read the selected image."));
    reader.onload = () => {
      const dataUrl = reader.result;
      // Keep small PNG/WebP files untouched to preserve crisp transparency
      if (
        (file.type === "image/png" || file.type === "image/webp") &&
        file.size <= 350 * 1024
      ) {
        resolve(dataUrl);
        return;
      }

      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid or unsupported image file."));
      img.onload = () => {
        let { width, height } = img;
        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          if (width >= height) {
            height = Math.round((height * MAX_DIMENSION) / width);
            width = MAX_DIMENSION;
          } else {
            width = Math.round((width * MAX_DIMENSION) / height);
            height = MAX_DIMENSION;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.84));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Reusable image picker supporting both device gallery uploads and URL/path input.
 */
export default function GalleryImagePicker({
  label = "Image (Gallery or URL)",
  value = "",
  onChange,
  placeholder = "/assest/Medicare.png or https://...",
  dark = true,
  inputName = "image",
}) {
  const fileInputRef = useRef(null);
  const [processing, setProcessing] = useState(false);

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Invalid File", "Please choose an image file from your gallery.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      toast.error("File Too Large", "Please select an image smaller than 10MB.");
      e.target.value = "";
      return;
    }

    setProcessing(true);
    try {
      const compressedDataUrl = await compressImageFile(file);
      onChange(compressedDataUrl);
      toast.success("Photo Selected", `${file.name} is ready to save.`);
    } catch (err) {
      toast.error("Upload Failed", err.message || "Could not process the selected image.");
    } finally {
      setProcessing(false);
      e.target.value = "";
    }
  };

  const isDataUrl = typeof value === "string" && value.startsWith("data:image/");

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold">{label}</label>

      {/* Gallery Upload Button + Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={processing}
        className={`w-full py-2.5 px-3.5 rounded-xl border border-dashed text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
          dark
            ? "border-purple-500/40 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 hover:border-purple-400"
            : "border-purple-300 bg-purple-50/70 text-purple-700 hover:bg-purple-100/70"
        }`}
      >
        {processing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Processing photo...</span>
          </>
        ) : (
          <>
            <ImagePlus className="w-4 h-4" />
            <span>Choose Photo from Gallery</span>
          </>
        )}
      </button>

      {/* Live Preview when an image is selected or entered */}
      {value && (
        <div
          className={`relative rounded-xl overflow-hidden border p-1.5 flex items-center gap-3 ${
            dark ? "border-white/10 bg-black/30" : "border-slate-200 bg-slate-50"
          }`}
        >
          <img
            src={value}
            alt="Selected preview"
            className="w-16 h-12 rounded-lg object-cover shrink-0 bg-slate-900"
          />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold truncate">
              {isDataUrl ? "Gallery photo attached" : value}
            </p>
            <p className={`text-[10px] ${dark ? "text-slate-400" : "text-slate-500"}`}>
              Ready to save with item
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Remove selected image"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              dark
                ? "text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                : "text-slate-500 hover:text-red-600 hover:bg-red-50"
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Optional Path / URL Input */}
      <input
        type="text"
        name={inputName}
        value={isDataUrl ? "" : value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={isDataUrl ? "Gallery photo selected (or paste URL to replace)" : placeholder}
        className={`w-full px-3.5 py-2 rounded-xl text-xs border outline-none ${
          dark
            ? "bg-white/5 border-white/10 text-white focus:border-purple-400"
            : "bg-slate-50 border-slate-200 text-slate-900 focus:border-purple-600"
        }`}
      />
    </div>
  );
}
