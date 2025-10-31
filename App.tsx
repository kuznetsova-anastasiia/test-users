import { useState } from "react";
import {
  Keyboard,
  Pressable,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SearchBar } from "./components/SearchBar";
import { User, UsersList } from "./components/UsersList";
import { UserDetails } from "./components/UserDetails";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  return (
      <View style={styles.container}>
        {selectedUser ? (
          <UserDetails
            user={selectedUser}
            onGoBack={() => setSelectedUser(null)}
          />
        ) : (
          <>
            <Pressable onPress={Keyboard.dismiss} accessible={false}>
              <SearchBar value={searchTerm} onChangeText={setSearchTerm} />
            </Pressable>
            <UsersList searchTerm={searchTerm} onSelectUser={setSelectedUser} />
          </>
        )}
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 60,
    paddingHorizontal: 16,
    gap: 16,
  },
});
