import { useState } from "react";
import { useTheme } from "./context/ThemeContext.jsx";
import { useContacts } from "./hooks/useContacts.js";
import Header from "./components/Header.jsx";
import ContactForm from "./components/ContactForm.jsx";
import ContactList from "./components/ContactList.jsx";

function App() {
  const { theme } = useTheme();
  const {
    contacts,
    loading,
    error,
    retry,
    addContact,
    editContact,
    deleteContact
  } = useContacts();

  const [editingContact, setEditingContact] = useState(null);

  const handleSubmitContact = (kontakData) => {
    if (editingContact) {
      editContact(kontakData);
      setEditingContact(null);
    } else {
      addContact(kontakData);
    }
  };

  const handleDeleteContact = (idTarget) => {
    if (editingContact && editingContact.id === idTarget) {
      setEditingContact(null);
    }
    deleteContact(idTarget);
  };

  return (
    <div className={`app-wrapper theme-${theme}`}>
      <div className="app-shell">
        <Header totalContacts={contacts.length} />

        <main className="main-stack">
          <ContactForm
            editingContact={editingContact}
            onSubmitContact={handleSubmitContact}
            onCancelEdit={() => setEditingContact(null)}
          />

          <ContactList
            contacts={contacts}
            loading={loading}
            error={error}
            onRetry={retry}
            onEdit={(kontak) => setEditingContact(kontak)}
            onDelete={handleDeleteContact}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
