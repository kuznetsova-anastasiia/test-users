import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

type UsersListProps = {
  searchTerm: string;
  onSelectUser?: (user: User) => void;
};

export const UsersList = ({ searchTerm, onSelectUser }: UsersListProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        if (!isMounted) {
          return;
        }

        const normalizedUsers: User[] = data.map((user: any) => ({
          id: String(user.id ?? ""),
          name: user.name ?? "Unknown",
          username: user.username ?? "",
          email: user.email ?? "",
          phone: user.phone ?? "",
          website: user.website ?? "",
          address: {
            street: user.address?.street ?? "",
            suite: user.address?.suite ?? "",
            city: user.address?.city ?? "",
            zipcode: user.address?.zipcode ?? "",
            geo: {
              lat: user.address?.geo?.lat ?? "",
              lng: user.address?.geo?.lng ?? "",
            },
          },
          company: {
            name: user.company?.name ?? "",
            catchPhrase: user.company?.catchPhrase ?? "",
            bs: user.company?.bs ?? "",
          },
        }));

        setUsers(normalizedUsers);
        setError(null);
      } catch (err) {
        if (isMounted) {
          setError("Unable to load users. Please try again later.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return users;
    }

    return users.filter((user) => {
      const nameMatch = user.name.toLowerCase().includes(normalizedSearch);
      const emailMatch = user.email.toLowerCase().includes(normalizedSearch);

      return nameMatch || emailMatch;
    });
  }, [searchTerm, users]);

  const headerLabel = useMemo(() => {
    if (loading) {
      return "Loading people";
    }

    if (error) {
      return "0 people";
    }

    return `${filteredUsers.length} people`;
  }, [error, filteredUsers.length, loading]);

  const renderUser = ({ item }: { item: User }) => {
    const formattedUsername = item.username ? `@${item.username}` : "";

    return (
      <Pressable
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
        onPress={() => onSelectUser?.(item)}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.username}>{formattedUsername}</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{headerLabel}</Text>
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          style={styles.list}
          data={filteredUsers}
          keyExtractor={(item) => item.id}
          renderItem={renderUser}
          contentContainerStyle={styles.listContent}
          keyboardDismissMode="on-drag"
          ListEmptyComponent={() => {
            if (loading) {
              return (
                <View style={styles.loaderContainer}>
                  <ActivityIndicator color="#000000" />
                </View>
              );
            }

            return (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyMessage}>No users found</Text>
              </View>
            );
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    paddingBottom: 16,
  },
  header: {
    fontSize: 14,
    fontWeight: "500",
    color: "#71717A",
    fontFamily: "Inter",
  },
  listContent: {
    gap: 16,
    backgroundColor: "#FFFFFF",
    paddingBottom: 16,
  },
  row: {
    borderWidth: 1,
    borderColor: "#E4E4E7",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
  rowPressed: {
    opacity: 0.8,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    fontFamily: "Inter",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
    letterSpacing: 0.1,
    color: "#000000",
    marginBottom: 2,
    fontFamily: "Inter",
  },
  username: {
    fontSize: 16,
    fontWeight: "400",
    color: "#71717A",
    fontFamily: "Inter",
  },
  chevron: {
    fontSize: 24,
    color: "#71717A",
  },
  list: {
    flex: 1,
  },
  loaderContainer: {
    paddingVertical: 32,
  },
  error: {
    marginTop: 8,
    fontSize: 14,
    color: "#DC2626",
    fontFamily: "Inter",
  },
  emptyContainer: {
    paddingVertical: 32,
    alignItems: "center",
  },
  emptyMessage: {
    fontSize: 14,
    color: "#71717A",
    fontFamily: "Inter",
  },
});
