import React from "react";
import { Users, Edit3, Trash2, Phone } from "lucide-react";

const ContactListSection = ({
  contacts = [],
  onEditContact,
  onDeleteContact,
  darkMode,

}) => {
  const [inputValue, setInputValue] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== "") {
      addTask(inputValue.trim());
      setInputValue("");
    }
  };
  
  return (
    <section className="rounded-[32px] p-6 ">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className={`${darkMode ? 'text-xl font-semibold text-white' : 'text-xl font-semibold text-slate-900'}`}>
          Danh sách liên hệ
        </h2>
        <span className={`${darkMode ? 'inline-flex items-center rounded-full border border-slate-600 bg-[#1e2939] px-4 py-2 text-sm font-semibold text-slate-400' : 'inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600'}`}>
          {contacts.length} người
        </span>
      </div>

      {contacts.length === 0 ? (
        <div className={`${darkMode ? 'flex min-h-[320px] flex-col items-center justify-center rounded-[32px] border border-dashed border-slate-600 bg-[#1e2939] px-8 py-16 text-center text-slate-400' : 'flex min-h-[320px] flex-col items-center justify-center rounded-[32px] border border-dashed border-slate-200 bg-[#ffffff] px-8 py-16 text-center text-slate-500'}`}>
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl  ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <circle cx="12" cy="8" r="2" />
                <path d="M15 13a3 3 0 1 0-6 0" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
              >
                <path d="M15 13a3 3 0 1 0-6 0" />
              </svg>
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
            </svg>
          </div>
          <p className={`${darkMode ? 'text-lg font-semibold text-white' : 'text-lg font-semibold text-slate-900'}`}>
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
              className={`${darkMode ? 'rounded-[24px] border border-slate-600 bg-slate-800 p-5' : 'rounded-[24px] border border-slate-200 bg-[#ffffff] p-5'}`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={`${darkMode ? 'flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-600 text-slate-300 font-semibold' : 'flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 font-semibold'}`}>
                    {contact.name?.charAt(0).toUpperCase() || "?"}
                  </div>
                  <div className="min-w-0">
                    <p className={`${darkMode ? 'truncate text-base font-semibold text-white' : 'truncate text-base font-semibold text-slate-900'}`}>
                      {contact.name}
                    </p>
                    <p className={`${darkMode ? 'mt-1 flex items-center gap-2 text-sm text-slate-400' : 'mt-1 flex items-center gap-2 text-sm text-slate-500'}`}>
                      <Phone className="h-4 w-4" />
                      {contact.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEditContact?.(contact)}
                    className={`${darkMode ? 'inline-flex h-10 w-10 items-center justify-center rounded-2xl  bg-slate-800 text-slate-500 hover:text-[#0004ff] transition hover:bg-[#333c6a]' : 'inline-flex h-10 w-10 items-center justify-center rounded-2xl  text-slate-500 transition hover:bg-[#d2ecfe] hover:text-[#0004ff]'}`}
                    aria-label="Chỉnh sửa liên hệ"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteContact?.(contact.id)}
                    className={`${darkMode ? 'inline-flex h-10 w-10 items-center justify-center rounded-2xl  bg-slate-800 text-slate-500 hover:text-red-500 transition hover:bg-[#6a3333]' : 'inline-flex h-10 w-10 items-center justify-center rounded-2xl  text-slate-500 hover:text-red-500 transition hover:bg-[#f9ebec]'}`}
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
