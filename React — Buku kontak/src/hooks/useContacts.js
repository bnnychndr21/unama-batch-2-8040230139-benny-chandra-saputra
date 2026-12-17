import { useCallback, useEffect, useReducer } from "react";
import { contactsReducer, initialContactsState } from "../reducers/contactsReducer.js";

export function useContacts() {
  const [state, dispatch] = useReducer(contactsReducer, initialContactsState);

  const loadContacts = useCallback(async (signal) => {
    dispatch({ type: "FETCH_START" });

    try {
      const params = new URLSearchParams(window.location.search);
      const endpoint = params.get("fail") === "1" ? "/contacts-tidak-ada.json" : "/contacts.json";

      const response = await fetch(endpoint, { signal });
      if (!response.ok) {
        throw new Error(`Gagal memuat data kontak (HTTP ${response.status}).`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Format fixture contacts.json harus berupa array.");
      }

      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }
      dispatch({
        type: "FETCH_ERROR",
        payload: error.message || "Terjadi kesalahan saat memuat daftar kontak."
      });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadContacts(controller.signal);
    return () => controller.abort();
  }, [loadContacts]);

  const retry = useCallback(() => {
    loadContacts();
  }, [loadContacts]);

  const addContact = useCallback((kontakBaru) => {
    dispatch({ type: "ADD_CONTACT", payload: kontakBaru });
  }, []);

  const editContact = useCallback((kontakUpdate) => {
    dispatch({ type: "EDIT_CONTACT", payload: kontakUpdate });
  }, []);

  const deleteContact = useCallback((idTarget) => {
    dispatch({ type: "DELETE_CONTACT", payload: idTarget });
  }, []);

  return {
    contacts: state.items,
    loading: state.loading,
    error: state.error,
    retry,
    addContact,
    editContact,
    deleteContact
  };
}
