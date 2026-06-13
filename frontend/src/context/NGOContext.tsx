import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import API from "../services/api";

interface Volunteer {
  id: number;
  name: string;
  email: string;
  mobile: string;
  city: string;
  skills: string;
}

interface Event {
  id: number;
  eventName: string;
  description: string;
  date: string;
  location: string;
  requiredVolunteers: string;
  joinedVolunteers: number;
  status: string;
}

interface NGOContextType {
  volunteers: Volunteer[];
  setVolunteers: React.Dispatch<React.SetStateAction<Volunteer[]>>;
  events: Event[];
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
}

export const NGOContext = createContext<NGOContextType>(
  {} as NGOContextType
);

interface NGOProviderProps {
  children: ReactNode;
}

export const NGOProvider = ({ children }: NGOProviderProps) => {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const volunteerResponse = await API.get("/volunteers");
      const eventResponse = await API.get("/events");

      setVolunteers(volunteerResponse.data);
      setEvents(eventResponse.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <NGOContext.Provider
      value={{
        volunteers,
        setVolunteers,
        events,
        setEvents,
      }}
    >
      {children}
    </NGOContext.Provider>
  );
};