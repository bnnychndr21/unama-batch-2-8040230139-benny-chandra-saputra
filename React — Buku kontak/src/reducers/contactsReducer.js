export const initialContactsState = {
  items: [],
  loading: true,
  error: null
};

export function contactsReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null
      };
    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        error: null,
        items: action.payload
      };
    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case "ADD_CONTACT":
      return {
        ...state,
        items: [...state.items, action.payload]
      };
    case "EDIT_CONTACT":
      return {
        ...state,
        items: state.items.map((kontak) =>
          kontak.id === action.payload.id
            ? { ...kontak, ...action.payload }
            : kontak
        )
      };
    case "DELETE_CONTACT":
      return {
        ...state,
        items: state.items.filter((kontak) => kontak.id !== action.payload)
      };
    default:
      return state;
  }
}
