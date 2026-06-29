import React from "react";
import { Users, Edit3, Trash2, Phone } from "lucide-react";

const ContactListSection = ({
  contacts = [],
  onEditContact,
  onDeleteContact,
}) => {
  return (
    <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-semibold text-slate-900">
          Danh sách liên hệ
        </h2>
        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
          {contacts.length} người
        </span>
      </div>

      {contacts.length === 0 ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[32px] border border-dashed border-slate-200 bg-[#ffffff] px-8 py-16 text-center text-slate-500">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-white ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-8 w-8"
            >
              <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
              <path d="M12 11.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
              <path d="M7 18.5c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5" />
            </svg>
          </div>
          <p className="text-lg font-semibold text-slate-900">
            Chưa có liên hệ nào
          </p>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Danh bạ của bạn đang trống. Hãy thêm người mới ở biểu mẫu bên cạnh.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="rounded-[24px] border border-slate-200 bg-slate-50 p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 font-semibold">
                    {contact.name?.charAt(0).toUpperCase() || "?"}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-base font-semibold text-slate-900">
                      {contact.name}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                      <Phone className="h-4 w-4 text-slate-400" />
                      {contact.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEditContact?.(contact)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-100"
                    aria-label="Chỉnh sửa liên hệ"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteContact?.(contact.id)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-2xl  hover:text-red-500 text-slate-500 transition hover:bg-[#f9ebec]"
                    aria-label="Xóa liên hệ"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ContactListSection;
