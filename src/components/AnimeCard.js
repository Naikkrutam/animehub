// src/components/AnimeCard.js
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Button,
  Platform,
  ToastAndroid,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useWatchlist } from "../context/WatchlistContext";

const AnimeCard = ({ anime }) => {
  const { watchlist, addToWatchlist } = useWatchlist();
  const [expanded, setExpanded] = useState(false);

  const hasSynopsis = !!anime.synopsis && anime.synopsis.trim().length > 0;

  // 🔢 Episodes & seasons (raw values)
  const episodes =
    anime.episodes !== undefined && anime.episodes !== null
      ? anime.episodes
      : anime.totalEpisodes;

  const seasons =
    anime.seasons !== undefined && anime.seasons !== null
      ? anime.seasons
      : anime.totalSeasons;

  // 🎬 Type badge (TV / MOVIE / OVA...)
  const rawType = anime.type || anime.format || anime.showType;
  const typeLabel = rawType ? String(rawType).toUpperCase() : null;
  const isMovie = typeLabel === "MOVIE";

  // 🟢 Status badge
  const statusRaw = anime.status?.toLowerCase() || "";
  let statusLabel = null;
  let statusColor = "#555";

  if (statusRaw.includes("ongoing") || statusRaw.includes("airing")) {
    statusLabel = "ONGOING";
    statusColor = "#ffaa00";
  } else if (
    statusRaw.includes("finished") ||
    statusRaw.includes("completed")
  ) {
    statusLabel = "FINISHED";
    statusColor = "#0da001";
  } else if (
    statusRaw.includes("not") ||
    statusRaw.includes("upcoming") ||
    statusRaw.includes("tba")
  ) {
    statusLabel = "Premiered";
    statusColor = "#007bff";
  }

  // ⭐ "Rating" based on ranking (since API has no score)
  const ranking = anime.ranking; // e.g. 1, 25, 300...
  const maxStars = 5;
  let starCount = 0;
  let displayScore = null;

  if (ranking != null) {
    if (ranking <= 100) starCount = 5;
    else if (ranking <= 500) starCount = 4;
    else if (ranking <= 1000) starCount = 3;
    else if (ranking <= 2000) starCount = 2;
    else starCount = 1;

    displayScore = `#${ranking}`; // show rank number e.g. #1, #350
  }

  // 💚 Watchlist check
  const isAdded = watchlist.some((x) => x._id === anime._id);

  // 🔔 Popup
  const showPopup = () => {
    if (Platform.OS === "android") {
      ToastAndroid.show("Added to Watchlist", ToastAndroid.SHORT);
    } else {
      Alert.alert("Added to Watchlist");
    }
  };

  return (
    <View className="card" style={styles.card}>
      {anime.image ? (
        <Image source={{ uri: anime.image }} style={styles.image} />
      ) : null}

      {/* Title + type + status badges */}
      <View style={styles.titleRow}>
        <Text style={styles.title}>{anime.title}</Text>

        <View style={styles.badgeBox}>
          {typeLabel && (
            <View style={[styles.badge, { backgroundColor: "#ff5757" }]}>
              <Text style={styles.badgeText}>{typeLabel}</Text>
            </View>
          )}
          {statusLabel && (
            <View style={[styles.badge, { backgroundColor: statusColor }]}>
              <Text style={styles.badgeText}>{statusLabel}</Text>
            </View>
          )}
        </View>
      </View>

      {/* ⭐ Rating row (yellow stars based on ranking) */}
      {ranking != null && (
        <View style={styles.ratingRow}>
          {Array.from({ length: maxStars }).map((_, idx) => (
            <Ionicons
              key={idx}
              name={idx < starCount ? "star" : "star-outline"}
              size={14}
              color="#FFD700"
              style={{ marginRight: 2 }}
            />
          ))}
          <Text style={styles.ratingText}>{displayScore}</Text>
        </View>
      )}

      {/* Episodes & Seasons (ONLY if NOT movie) */}
      {!isMovie && (
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>
            Episodes: {episodes != null ? episodes : "Unknown"}
          </Text>
          <Text style={styles.metaText}>
            Seasons: {seasons != null ? seasons : "-"}
          </Text>
        </View>
      )}

      {/* Synopsis with Read more */}
      {hasSynopsis && (
        <>
          <Text
            style={styles.synopsis}
            numberOfLines={expanded ? undefined : 3}
          >
            {anime.synopsis}
          </Text>

          <Text
            style={styles.readMore}
            onPress={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Read less" : "Read more"}
          </Text>
        </>
      )}

      {/* Add / Added button */}
      <Button
        title={isAdded ? "Added ✔️" : "Add to Watchlist"}
        color={isAdded ? "green" : "#ff5757"}
        onPress={() => {
          if (!isAdded) {
            addToWatchlist(anime);
            showPopup();
          }
        }}
      />
    </View>
  );
};

export default AnimeCard;

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 8,
    marginBottom: 8,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  badgeBox: {
    flexDirection: "row",
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 8,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
    alignSelf: "flex-start",
    marginLeft: 4,
  },
  badgeText: {
    fontSize: 10,
    color: "#fff",
    fontWeight: "700",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  ratingText: {
    fontSize: 12,
    color: "#444",
    marginLeft: 4,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 4,
  },
  metaText: {
    fontSize: 12,
    color: "#666",
    marginRight: 12,
    marginTop: 2,
  },
  synopsis: {
    fontSize: 13,
    color: "#444",
    marginBottom: 4,
  },
  readMore: {
    fontSize: 13,
    color: "#ff5757",
    fontWeight: "600",
    marginBottom: 8,
  },
});
