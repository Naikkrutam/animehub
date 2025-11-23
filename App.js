// App.js
import React from "react";
import RootNavigator from "./src/navigation/RootNavigator";
import { AuthProvider } from "./src/context/AuthContext";
import { WatchlistProvider } from "./src/context/WatchlistContext";

export default function App() {
  return (
    <AuthProvider>
      <WatchlistProvider>
        <RootNavigator />
      </WatchlistProvider>
    </AuthProvider>
  );
}
