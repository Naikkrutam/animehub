// src/screens/main/ChecklistScreen.js
import { useTheme } from "@react-navigation/native";
import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useWatchlist } from "../../context/WatchlistContext";

const ChecklistScreen = () => {
  const { checklist, updateChecklist, removeFromChecklist } = useWatchlist();
  const navTheme = useTheme();

  const [newTitle, setNewTitle] = useState("");
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  // Local text state for episodes input to avoid blinking / jumping cursor
  const [episodeInputs, setEpisodeInputs] = useState({}); // { [animeId]: "text" }

  // ✅ Checklist is the ONLY source of data
  const checklistItems = Object.values(checklist);

  const toggleSelected = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = () => {
    selectedIds.forEach((id) => removeFromChecklist(id));
    setSelectedIds([]);
    setSelectMode(false);
  };

  const handleAddCustom = () => {
    const title = newTitle.trim();
    if (!title) return;
    const id = `custom-${Date.now()}`;
    const anime = { _id: id, title };
    updateChecklist(id, { episodesWatched: 0, completed: false }, anime);
    setNewTitle("");
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: navTheme.colors.background },
      ]}
    >
      {/* Add new anime directly to checklist */}
      <View style={styles.addRow}>
        <TextInput
          style={[
            styles.addInput,
            {
              backgroundColor: navTheme.colors.card,
              color: navTheme.colors.text,
              borderColor: navTheme.colors.border,
            },
          ]}
          placeholder="Add anime to checklist"
          placeholderTextColor="#888"
          value={newTitle}
          onChangeText={setNewTitle}
        />
        <Button title="Add" onPress={handleAddCustom} />
      </View>

      {/* Selection mode bar */}
      {selectMode && (
        <View
          style={[
            styles.selectionBar,
            { backgroundColor: navTheme.colors.card },
          ]}
        >
          <Text style={{ color: navTheme.colors.text }}>
            {selectedIds.length} selected
          </Text>
          <Button title="Delete" onPress={handleDeleteSelected} />
          <Button
            title="Cancel"
            onPress={() => {
              setSelectMode(false);
              setSelectedIds([]);
            }}
          />
        </View>
      )}

      <FlatList
        data={checklistItems}
        keyExtractor={(item, index) =>
          item?.anime?._id ? item.anime._id : String(index)
        }
        renderItem={({ item }) => {
          const anime = item.anime || {};
          const id = anime._id;
          const completed = !!item.completed;
          const episodesWatched = item.episodesWatched;
          const selected = selectedIds.includes(id);

          // Input value: prefer local text state, fallback to saved number
          const inputValue =
            episodeInputs[id] ??
            (episodesWatched !== undefined && episodesWatched !== null
              ? String(episodesWatched)
              : "");

          return (
            <TouchableOpacity
              onLongPress={() => {
                if (!id) return;
                setSelectMode(true);
                toggleSelected(id);
              }}
              onPress={() => {
                if (selectMode && id) {
                  toggleSelected(id);
                }
              }}
              style={[
                styles.item,
                {
                  backgroundColor: navTheme.colors.card,
                  borderColor: selected
                    ? "#ff5757"
                    : navTheme.colors.border,
                },
                selected && { backgroundColor: "#ffecec22" },
              ]}
            >
              {/* Title with strikethrough when completed */}
              <Text
                style={[
                  styles.title,
                  {
                    color: completed
                      ? "#888"
                      : navTheme.colors.text,
                  },
                  completed && {
                    textDecorationLine: "line-through",
                  },
                ]}
              >
                {anime.title || "Unknown Anime"}
              </Text>

              {/* Hide input when Completed */}
              {!completed && (
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: navTheme.colors.background,
                      color: navTheme.colors.text,
                      borderColor: navTheme.colors.border,
                    },
                  ]}
                  placeholder="Episodes watched"
                  placeholderTextColor="#888"
                  keyboardType="numeric"
                  value={inputValue}
                  onChangeText={(val) => {
                    // Update local text so typing feels smooth
                    setEpisodeInputs((prev) => ({
                      ...prev,
                      [id]: val,
                    }));

                    // Only update checklist when there is a valid number
                    const num = parseInt(val, 10);
                    if (!isNaN(num)) {
                      updateChecklist(
                        id,
                        { episodesWatched: num },
                        anime
                      );
                    }
                  }}
                />
              )}

              {/* Completed Switch */}
              <View style={styles.row}>
                <Text style={{ color: navTheme.colors.text }}>
                  Completed
                </Text>
                <Switch
                  value={completed}
                  onValueChange={(v) =>
                    updateChecklist(id, { completed: v }, anime)
                  }
                />
              </View>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <Text
            style={{
              textAlign: "center",
              marginTop: 16,
              color: navTheme.colors.text,
            }}
          >
            No items in checklist yet.
          </Text>
        }
      />
    </View>
  );
};

export default ChecklistScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 8 },
  addRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  addInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginRight: 8,
    fontSize: 14,
  },
  selectionBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    padding: 8,
    borderRadius: 8,
  },
  item: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    padding: 6,
    borderRadius: 8,
    marginBottom: 6,
    fontSize: 14,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
