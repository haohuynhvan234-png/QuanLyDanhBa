import React, { useEffect, useState } from "react";
import { User, Phone } from "lucide-react";

const AddContactSection = ({ contactToEdit, onSaveContact, onCancelEdit, darkMode }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (contactToEdit) {
      setName(contactToEdit.name);
      setPhone(contactToEdit.phone);
      return;
    }
    setName("");
    setPhone("");
  }, [contactToEdit]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName || !trimmedPhone) return;

    onSaveContact?.({
      id: contactToEdit?.id,
      name: trimmedName,
      phone: trimmedPhone,
    });
    setName("");
    setPhone("");
  };

  return (
    <section className={`${darkMode ? 'rounded-[32px] border border-slate-600 bg-[#101828] p-6 shadow-sm' : 'rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm'}`}>
      <div className="mb-6">
        <h2 className={`${darkMode ? 'text-xl font-semibold text-white' : 'text-xl font-semibold text-slate-900'}`}>Thêm liên hệ</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Tên
          </label>
          <div className={`${darkMode ? 'flex items-center gap-3 rounded-3xl border border-slate-600 bg-[#030712] px-4 py-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100' : 'flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100'}`}>
            <User className="h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập tên..."
              required
              className={`${darkMode ? 'w-full bg-transparent text-white placeholder:text-slate-400' : 'w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400'}`}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Số điện thoại
          </label>
          <div className={`${darkMode ? 'flex items-center gap-3 rounded-3xl border border-slate-600 bg-[#030712] px-4 py-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100' : 'flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100'}`}>
            <Phone className="h-5 w-5 text-slate-400" />
            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Nhập số điện thoại..."
              required
              className={`${darkMode ? 'w-full bg-transparent text-white placeholder:text-slate-400' : 'w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400'}`}
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-3xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {contactToEdit ? "Lưu thay đổi" : "+ Thêm vào danh bạ"}
          </button>
          {contactToEdit ? (
            <button
              type="button"
              onClick={onCancelEdit}
              className="inline-flex w-full items-center justify-center rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Hủy
            </button>
          ) : null}
        </div>
      </form>
    </section >
  );
};

export default AddContactSection;
