"use client";

import { useState } from "react";
import { X, Upload } from "lucide-react";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: {
    name: string;
    price: string;
    description: string;
    image?: File;
  }) => void;
}

export default function AddProductModal({
  isOpen,
  onClose,
  onSave,
}: AddProductModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fileInput = document.getElementById("product-image") as HTMLInputElement;
    onSave({
      ...formData,
      image: fileInput.files?.[0],
    });
    // Reset form
    setFormData({ name: "", price: "", description: "" });
    setImagePreview(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-[16px] border border-[#d9d9d9] w-full max-w-[729px] max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-[40px] py-[30px] border-b border-[#e5e5e5]">
          <h2 className="text-[26px] font-bold text-black">Add New Product</h2>
          <button
            onClick={onClose}
            className="w-[40px] h-[40px] rounded-full hover:bg-gray-100 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-[40px] py-[32px]">
          <div className="space-y-5">
            {/* Product Name */}
            <div>
              <label className="text-[14px] font-medium text-black mb-2 block">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., Product C"
                className="w-full h-[45px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7]"
              />
            </div>

            {/* Price */}
            <div>
              <label className="text-[14px] font-medium text-black mb-2 block">
                Price *
              </label>
              <input
                type="text"
                required
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                placeholder="e.g., $320"
                className="w-full h-[45px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7]"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-[14px] font-medium text-black mb-2 block">
                Description *
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Brief description about your product..."
                rows={4}
                className="w-full px-3 py-2 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7] resize-y"
              />
            </div>

            {/* Product Image */}
            <div>
              <label className="text-[14px] font-medium text-black mb-2 block">
                Product image
              </label>
              <div className="border border-[#d9d9d9] rounded-[8px] p-6 flex flex-col items-center gap-2">
                {imagePreview ? (
                  <div className="relative w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-[165px] object-cover rounded-[8px]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview(null);
                        const fileInput = document.getElementById(
                          "product-image"
                        ) as HTMLInputElement;
                        if (fileInput) fileInput.value = "";
                      }}
                      className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-[82px] h-[82px] text-[#b3b3b3]" />
                    <p className="text-[14px] text-black text-center">
                      Drag & Drop to upload file or
                    </p>
                    <label
                      htmlFor="product-image"
                      className="bg-[#d9d9d9] border border-[#757575] px-[10px] py-[6px] rounded-[5px] text-[12px] text-black cursor-pointer hover:bg-[#c9c9c9]"
                    >
                      Choose image
                    </label>
                    <input
                      id="product-image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-10">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-[48px] border border-[#d4d4d4] rounded-[14px] text-[16px] text-[#0a0a0a] hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-[48px] bg-[#600fd7] rounded-[14px] text-[16px] text-white hover:bg-[#4B0BAE]"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

