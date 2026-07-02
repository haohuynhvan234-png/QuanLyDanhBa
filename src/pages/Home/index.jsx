import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import AddContactSection from "@/components/AddContactSection";
import ContactListSection from "@/components/ContactListSection";

export const Home = () => {
  const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem("contacts");
    return savedContacts ? JSON.parse(savedContacts) : [];
  });
  const [editingContact, setEditingContact] = useState(null);
  //tạo state darkMode, mặc định là false (light mode), nếu có localStorage thì lấy ra
  const [darkMode, setDarkMode] = useState(() => {
    const savedDarkMode = localStorage.getItem("darkMode");
    return savedDarkMode ? JSON.parse(savedDarkMode) : false;
  });

  const clickDarkMode = () => {
    setDarkMode((current) => !current);
    //lưu localStorage
    localStorage.setItem("darkMode", JSON.stringify(!darkMode));
  };
  
  // Lưu contacts vào localStorage mỗi khi contacts thay đổi
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    if (darkMode === true) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);
  const handleSaveContact = (contact) => {
    if (contact.id) {
      setContacts((currentContacts) =>
        currentContacts.map((item) =>
          item.id === contact.id
            ? { ...item, name: contact.name, phone: contact.phone }
            : item,
        ),
      );
      setEditingContact(null);
      return;
    }

    setContacts((currentContacts) => [
      ...currentContacts,
      { id: Date.now().toString(), ...contact },
    ]);
  };

  const handleEditContact = (contact) => {
    setEditingContact(contact);
  };

  const handleDeleteContact = (id) => {
    setContacts((currentContacts) =>
      currentContacts.filter((item) => item.id !== id),
    );
    if (editingContact?.id === id) {
      setEditingContact(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingContact(null);
  };

  return (
    <div className={`${darkMode ? 'min-h-screen bg-[#030712] py-10' : 'min-h-screen bg-slate-50 py-10'} `}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Header darkMode={darkMode} onClickDarkMode={clickDarkMode} />

        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <AddContactSection
            contactToEdit={editingContact}
            onSaveContact={handleSaveContact}
            onCancelEdit={handleCancelEdit}
            darkMode={darkMode}
          />
          <ContactListSection
            contacts={contacts}
            onEditContact={handleEditContact}
            onDeleteContact={handleDeleteContact}
            darkMode={darkMode}
          />
        </div>
      </div>
    </div>
  );
};
