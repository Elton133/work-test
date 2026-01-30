"use client";

import { useState, useEffect } from "react";
import { X, Camera, Upload } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: string;
  description: string;
  image?: string;
}

interface EditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: {
    id: number;
    name: string;
    price: string;
    description: string;
    image?: File;
  }) => void;
  product: Product | null;
}

export default function EditProductModal({
  isOpen,
  onClose,
  onSave,
  product,
}: EditProductModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        description: product.description,
      });
      setImagePreview(product.image || null);
    }
  }, [product]);

  if (!isOpen || !product) return null;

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
      id: product.id,
      ...formData,
      image: fileInput.files?.[0],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-[16px] border border-[#d9d9d9] w-full max-w-[729px] max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-[40px] py-[30px] border-b border-[#e5e5e5]">
          <h2 className="text-[26px] font-bold text-black">Edit Product</h2>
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
                className="w-full h-[45px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#242424] outline-none focus:border-[#600fd7]"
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
                className="w-full h-[45px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#242424] outline-none focus:border-[#600fd7]"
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
                rows={4}
                className="w-full px-3 py-2 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#242424] outline-none focus:border-[#600fd7] resize-y"
              />
            </div>

            {/* Product Image */}
            <div>
              <label className="text-[14px] font-medium text-black mb-2 block">
                Product image
              </label>
              <div className="border border-[#d9d9d9] rounded-[8px] relative">
                {imagePreview ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Product"
                      className="w-full h-[247px] object-cover rounded-[8px]"
                    />
                    <label
                      htmlFor="product-image"
                      className="absolute bottom-4 right-4 bg-black/55 px-2 py-1 rounded-[12px] flex items-center gap-1.5 cursor-pointer hover:bg-black/70"
                    >
                      <Camera className="w-[15px] h-[15px] text-white" />
                      <span className="text-[12px] text-white">Change image</span>
                    </label>
                    <input
                      id="product-image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </>
                ) : (
                  <div className="p-6 flex flex-col items-center gap-2">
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
                  </div>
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
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

