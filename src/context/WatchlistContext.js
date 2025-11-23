// src/context/WatchlistContext.js
import { collection, deleteDoc, doc, getDocs, setDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";

import { db } from "../config/firebase";
import { useAuth } from "./AuthContext";

const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [watchlist, setWatchlist] = useState([]); // array of anime objects
  // checklist: { [animeId]: { episodesWatched, completed, anime } }
  const [checklist, setChecklist] = useState({});

  // 🔹 Load from Firestore when user changes (login/logout)
  useEffect(() => {
    if (!user) {
      setWatchlist([]);
      setChecklist({});
      return;
    }

    const load = async () => {
      try {
        // Load watchlist
        const wlSnap = await getDocs(
          collection(db, "users", user.uid, "watchlist")
        );
        const wl = wlSnap.docs.map((d) => d.data());
        setWatchlist(wl);

        // Load checklist
        const clSnap = await getDocs(
          collection(db, "users", user.uid, "checklist")
        );
        const cl = {};
        clSnap.forEach((docSnap) => {
          cl[docSnap.id] = docSnap.data();
        });
        setChecklist(cl);
      } catch (e) {
        console.log("Error loading Firestore watchlist/checklist", e);
      }
    };

    load();
  }, [user]);

  // 🔹 Add to watchlist (state + Firestore)
  const addToWatchlist = async (anime) => {
    if (!user || !anime || !anime._id) return;

    setWatchlist((prev) => {
      if (prev.find((a) => a._id === anime._id)) return prev;
      return [...prev, anime];
    });

    try {
      const ref = doc(db, "users", user.uid, "watchlist", anime._id);
      await setDoc(ref, anime);
    } catch (e) {
      console.log("Error saving watchlist item", e);
    }
  };

  // 🔹 Remove from watchlist (only watchlist, NOT checklist)
  const removeFromWatchlist = async (id) => {
    if (!user || !id) return;

    setWatchlist((prev) => prev.filter((a) => a._id !== id));

    try {
      const ref = doc(db, "users", user.uid, "watchlist", id);
      await deleteDoc(ref);
    } catch (e) {
      console.log("Error deleting watchlist item", e);
    }
  };

  /**
   * 🔹 Update checklist (state + Firestore)
   * checklist document structure:
   * {
   *   episodesWatched: number,
   *   completed: boolean,
   *   anime: { ...animeObject }
   * }
   */
  const updateChecklist = (animeId, data, anime) => {
    if (!user || !animeId) return;

    setChecklist((prev) => {
      const prevItem = prev[animeId] || {};
      const newItem = {
        ...prevItem,
        ...data,
      };

      // store anime info for this checklist entry
      if (anime) {
        newItem.anime = anime;
      } else if (!prevItem.anime) {
        newItem.anime = { _id: animeId, title: "Unknown Anime" };
      }

      // Save to Firestore (fire-and-forget inside setState)
      const ref = doc(db, "users", user.uid, "checklist", animeId);
      setDoc(ref, newItem).catch((e) =>
        console.log("Error saving checklist item", e)
      );

      return {
        ...prev,
        [animeId]: newItem,
      };
    });
  };

  // 🔹 Remove one entry from checklist
  const removeFromChecklist = (animeId) => {
    if (!user || !animeId) return;

    setChecklist((prev) => {
      const copy = { ...prev };
      delete copy[animeId];
      return copy;
    });

    const ref = doc(db, "users", user.uid, "checklist", animeId);
    deleteDoc(ref).catch((e) =>
      console.log("Error deleting checklist item", e)
    );
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        checklist,
        addToWatchlist,
        removeFromWatchlist,
        updateChecklist,
        removeFromChecklist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => useContext(WatchlistContext);
