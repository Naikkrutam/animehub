// src/screens/main/SearchScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Button,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import { searchAnime } from "../../api/animeApi";
import AnimeCard from "../../components/AnimeCard";

const SearchScreen = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const [typeFilter, setTypeFilter] = useState("ALL"); // ALL | TV | MOVIE
  const [statusFilter, setStatusFilter] = useState("ALL"); // ALL | ONGOING | FINISHED

  const navTheme = useTheme();

  const handleSearch = async () => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setLoading(true);
    try {
      const data = await searchAnime(trimmed);
      setResults(data || []);
    } catch (e) {
      console.log("Search error", e);
    } finally {
      setLoading(false);
    }
  };

  const FilterChip = ({ label, active, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        {
          borderColor: navTheme.colors.border,
          backgroundColor: active ? "#ff5757" : navTheme.colors.card,
        },
      ]}
    >
      <Text
        style={[
          styles.chipText,
          { color: active ? "#fff" : navTheme.colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  const filteredResults = results.filter((item) => {
    let ok = true;

    const type = (item.type || item.format || item.showType || "").toUpperCase();
    const rawStatus =
      (item.status || item.airingStatus || item.air_status || "").toLowerCase();

    // Type filter
    if (typeFilter !== "ALL") {
      if (typeFilter === "TV") {
        ok = ok && type === "TV";
      } else if (typeFilter === "MOVIE") {
        ok = ok && type === "MOVIE";
      }
    }

    // Status filter
    if (statusFilter !== "ALL") {
      const isOngoing =
        rawStatus.includes("airing") ||
        rawStatus.includes("ongoing") ||
        rawStatus.includes("releasing") ||
        rawStatus.includes("current");

      const isFinished =
        rawStatus.includes("finished") ||
        rawStatus.includes("completed") ||
        rawStatus.includes("complete") ||
        rawStatus.includes("ended");

      if (statusFilter === "ONGOING" && !isOngoing) {
        ok = false;
      } else if (statusFilter === "FINISHED" && !isFinished) {
        ok = false;
      }
    }

    return ok;
  });

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: navTheme.colors.background },
      ]}
    >
      <Text style={[styles.heading, { color: navTheme.colors.text }]}>
        Search Anime
      </Text>

      {/* Search bar row */}
      <View style={styles.searchRow}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: navTheme.colors.card,
              color: navTheme.colors.text,
              borderColor: navTheme.colors.border,
            },
          ]}
          placeholder="Search by name..."
          placeholderTextColor="#888"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <Button title="Search" onPress={handleSearch} />
      </View>

      {/* Filters */}
      <Text
        style={[styles.filterLabel, { color: navTheme.colors.text }]}
      >
        Filter by type
      </Text>
      <View style={styles.filterRow}>
        <FilterChip
          label="All"
          active={typeFilter === "ALL"}
          onPress={() => setTypeFilter("ALL")}
        />
        <FilterChip
          label="TV"
          active={typeFilter === "TV"}
          onPress={() => setTypeFilter("TV")}
        />
        <FilterChip
          label="Movie"
          active={typeFilter === "MOVIE"}
          onPress={() => setTypeFilter("MOVIE")}
        />
      </View>

      <Text
        style={[styles.filterLabel, { color: navTheme.colors.text }]}
      >
        Filter by status
      </Text>
      <View style={styles.filterRow}>
        <FilterChip
          label="All"
          active={statusFilter === "ALL"}
          onPress={() => setStatusFilter("ALL")}
        />
        <FilterChip
          label="Ongoing"
          active={statusFilter === "ONGOING"}
          onPress={() => setStatusFilter("ONGOING")}
        />
        <FilterChip
          label="Finished"
          active={statusFilter === "FINISHED"}
          onPress={() => setStatusFilter("FINISHED")}
        />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator />
        </View>
      ) : (
        <FlatList
          data={filteredResults}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => <AnimeCard anime={item} />}
          contentContainerStyle={{ paddingTop: 4, paddingBottom: 16 }}
          ListEmptyComponent={
            !loading && (
              <Text
                style={[
                  styles.empty,
                  { color: navTheme.colors.text },
                ]}
              >
                {results.length === 0
                  ? "Search for an anime to see results."
                  : "No anime matched your filters."}
              </Text>
            )
          }
        />
      )}
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 8 },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 8,
    fontSize: 14,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
    marginBottom: 4,
  },
  filterRow: {
    flexDirection: "row",
    marginBottom: 6,
    flexWrap: "wrap",
    gap: 6,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  empty: {
    textAlign: "center",
    marginTop: 16,
    fontSize: 14,
  },
});
