"use client";

import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const DEMO_USERS = [
  { name: "Zeel (Seller)", email: "zeel@campus.edu", phone: "9876543210", location: "Block A, Campus Hostel" },
  { name: "Rahul (Buyer)", email: "rahul@campus.edu", phone: "9123456780", location: "Engineering Dept" },
  { name: "Ananya (Student)", email: "ananya@campus.edu", phone: "9988776655", location: "Central Library Area" },
];

export function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(DEMO_USERS[0]);

  useEffect(() => {
    const saved = localStorage.getItem("campusmart_user");
    if (saved) {
      try {
        setCurrentUser(JSON.parse(saved));
      } catch (e) {
        // use default
      }
    }
  }, []);

  const switchUser = (user) => {
    setCurrentUser(user);
    localStorage.setItem("campusmart_user", JSON.stringify(user));
  };

  return (
    <UserContext.Provider value={{ currentUser, switchUser, DEMO_USERS }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    return {
      currentUser: DEMO_USERS[0],
      switchUser: () => {},
      DEMO_USERS,
    };
  }
  return context;
}
