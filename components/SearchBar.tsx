import { StyleSheet, TextInput, View } from "react-native";
import { SearchIcon } from "./icons/SearchIcon";

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
};

export const SearchBar = ({
  value,
  onChangeText,
  onSubmitEditing,
}: SearchBarProps) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.iconContainer}>
        <SearchIcon />
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        style={styles.input}
        placeholder="Search by name or email"
        placeholderTextColor="#71717A"
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        clearButtonMode="while-editing"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D4D4D8",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: "400",
    fontFamily: "Inter",
    padding: 0,
  },
});
