// src/screens/main/WatchlistScreen.js
import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import { useWatchlist } from "../../context/WatchlistContext";

const WatchlistScreen = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();
  const navTheme = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: navTheme.colors.background },
      ]}
    >
      <Text
        style={[
          styles.heading,
          { color: navTheme.dark ? "#ffffff" : navTheme.colors.text },
        ]}
      >
        Your Watchlist
      </Text>

      <FlatList
        data={watchlist}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const anime = item;

          return (
            <View
              style={[
                styles.card,
                {
                  backgroundColor: navTheme.colors.card,
                  shadowColor: "#000",
                },
              ]}
            >
              {anime.image ? (
                <Image
                  source={{ uri: anime.image }}
                  style={styles.poster}
                  resizeMode="cover"
                />
              ) : (
                <View style={[styles.poster, styles.posterPlaceholder]}>
                  <Text style={styles.posterPlaceholderText}>No Image</Text>
                </View>
              )}

              <View style={styles.info}>
                {/* Title: pure white in dark mode */}
                <Text
                  numberOfLines={2}
                  style={[
                    styles.title,
                    {
                      color: navTheme.dark
                        ? "#ffffff"
                        : navTheme.colors.text,
                    },
                  ]}
                >
                  {anime.title}
                </Text>

                {/* Status: light gray in dark mode */}
                {anime.status && (
                  <Text
                    style={[
                      styles.status,
                      {
                        color: navTheme.dark
                          ? "#dddddd"
                          : navTheme.colors.text,
                      },
                    ]}
                  >
                    {anime.status}
                  </Text>
                )}

                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => removeFromWatchlist(anime._id)}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <Text
            style={[
              styles.empty,
              {
                color: navTheme.dark
                  ? "#ffffff"
                  : navTheme.colors.text,
              },
            ]}
          >
            Your watchlist is empty. Add some anime from Home or Search!
          </Text>
        }
      />
    </View>
  );
};

export default WatchlistScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3, // Android
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  poster: {
    width: 70,
    height: 100,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: "#444",
  },
  posterPlaceholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  posterPlaceholderText: {
    fontSize: 10,
    color: "#ccc",
    textAlign: "center",
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  status: {
    fontSize: 12,
    marginBottom: 6,
  },
  removeBtn: {
    backgroundColor: "#ff5757",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginTop: 2,
  },
  removeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  empty: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },
});
