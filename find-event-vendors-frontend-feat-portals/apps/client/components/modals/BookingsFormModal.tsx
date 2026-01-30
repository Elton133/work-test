"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface BookingsFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (booking: {
    eventName: string;
    eventDate: string;
    eventTime: string;
    venue: string;
    eventRequirements: string;
    customerName: string;
    phoneNumber: string;
    emailAddress: string;
    notes?: string;
  }) => void;
  vendorName?: string;
}

export default function BookingsFormModal({
  isOpen,
  onClose,
  onSubmit,
  vendorName = "Elite Catering Co. - Catering",
}: BookingsFormModalProps) {
  const [formData, setFormData] = useState({
    eventName: "",
    eventDate: "",
    eventTime: "",
    venue: "",
    eventRequirements: "",
    customerName: "",
    phoneNumber: "",
    emailAddress: "",
    notes: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Reset form
    setFormData({
      eventName: "",
      eventDate: "",
      eventTime: "",
      venue: "",
      eventRequirements: "",
      customerName: "",
      phoneNumber: "",
      emailAddress: "",
      notes: "",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-[12px] w-full max-w-[800px] max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-[40px] py-[30px] border-b border-[#e5e5e5]">
          <div>
            <h2 className="text-[26px] font-bold text-black">Book Vendor</h2>
            <p className="text-[14px] text-[#5a5a5a] mt-1">{vendorName}</p>
          </div>
          <button
            onClick={onClose}
            className="w-[40px] h-[40px] rounded-full hover:bg-gray-100 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-[40px] py-[32px]">
          {/* Event Information */}
          <div className="mb-8">
            <h3 className="text-[18px] font-bold text-black mb-5">
              Event Information
            </h3>
            <div className="space-y-5">
              <div>
                <label className="text-[14px] font-bold text-black mb-2 block">
                  Event Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.eventName}
                  onChange={(e) =>
                    setFormData({ ...formData, eventName: e.target.value })
                  }
                  placeholder="e.g., Emily & David Wedding"
                  className="w-full h-[48px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7]"
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-[14px] font-bold text-black mb-2 block">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={(e) =>
                      setFormData({ ...formData, eventDate: e.target.value })
                    }
                    className="w-full h-[48px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] outline-none focus:border-[#600fd7]"
                  />
                </div>
                <div>
                  <label className="text-[14px] font-bold text-black mb-2 block">
                    Event Time *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.eventTime}
                    onChange={(e) =>
                      setFormData({ ...formData, eventTime: e.target.value })
                    }
                    placeholder="e.g., 10:30AM - 6:00PM"
                    className="w-full h-[48px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[14px] font-bold text-black mb-2 block">
                  Venue *
                </label>
                <input
                  type="text"
                  required
                  value={formData.venue}
                  onChange={(e) =>
                    setFormData({ ...formData, venue: e.target.value })
                  }
                  placeholder="e.g., Royal Sendchi Hotel, Keta"
                  className="w-full h-[48px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7]"
                />
              </div>

              <div>
                <label className="text-[14px] font-bold text-black mb-2 block">
                  Event Requirements *
                </label>
                <textarea
                  required
                  value={formData.eventRequirements}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      eventRequirements: e.target.value,
                    })
                  }
                  placeholder="List your event requirements (one per line)"
                  rows={3}
                  className="w-full px-3 py-2 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7] resize-y"
                />
                <p className="text-[12px] text-[#5a5a5a] mt-1">
                  Enter each requirement on a new line
                </p>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="mb-8 border-t border-[#e5e5e5] pt-6">
            <h3 className="text-[18px] font-bold text-black mb-5">
              Customer Information
            </h3>
            <div className="space-y-5">
              <div>
                <label className="text-[14px] font-bold text-black mb-2 block">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) =>
                    setFormData({ ...formData, customerName: e.target.value })
                  }
                  placeholder="e.g., Sarah Johnson"
                  className="w-full h-[48px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7]"
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-[14px] font-bold text-black mb-2 block">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, phoneNumber: e.target.value })
                    }
                    placeholder="+233 24 123 4567"
                    className="w-full h-[48px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7]"
                  />
                </div>
                <div>
                  <label className="text-[14px] font-bold text-black mb-2 block">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.emailAddress}
                    onChange={(e) =>
                      setFormData({ ...formData, emailAddress: e.target.value })
                    }
                    placeholder="sarah.johnson@email.com"
                    className="w-full h-[48px] px-3 py-1 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="mb-8 border-t border-[#e5e5e5] pt-6">
            <h3 className="text-[18px] font-bold text-black mb-5">
              Additional Notes
            </h3>
            <div>
              <label className="text-[14px] font-bold text-black mb-2 block">
                Notes (Optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                placeholder="Add any special instructions or requirements..."
                rows={3}
                className="w-full px-3 py-2 bg-[#f3f3f5] border border-[#d4d4d4] rounded-[10px] text-[14px] text-[#717182] outline-none focus:border-[#600fd7] resize-y"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 border-t border-[#e5e5e5] pt-8">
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
              Submit Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

