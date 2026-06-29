import React, { useState } from "react";
import Header from "@/components/Header";
import AddContactSection from "@/components/AddContactSection";
import ContactListSection from "@/components/ContactListSection";

export const Home = () => {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);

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
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Header />

        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <AddContactSection
            contactToEdit={editingContact}
            onSaveContact={handleSaveContact}
            onCancelEdit={handleCancelEdit}
          />
          <ContactListSection
            contacts={contacts}
            onEditContact={handleEditContact}
            onDeleteContact={handleDeleteContact}
          />
        </div>
      </div>
    </div>
  );
};
