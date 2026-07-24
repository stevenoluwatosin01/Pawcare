import { createContext, useContext, useState } from "react";

const BookingContext = createContext();

const initialState = {
  service: "",
};

export function BookingProvider({ children }) {
  const [prefill, setPrefill] = useState(initialState);
  const [lastBooking, setLastBooking] = useState(null);

  const startBooking = (serviceName) => {
    setPrefill({ service: serviceName || "" });
  };

  const completeBooking = (data) => {
    setLastBooking(data);
    setPrefill(initialState);
  };

  return (
    <BookingContext.Provider value={{ prefill, startBooking, lastBooking, completeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => useContext(BookingContext);
