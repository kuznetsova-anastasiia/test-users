import { ScrollView, StyleSheet, Text, View } from "react-native";
import { User } from "./UsersList";

type UserDetailsProps = {
  user: User;
  onGoBack: () => void;
};

export const UserDetails = ({ user, onGoBack }: UserDetailsProps) => {
  const formattedUsername = user.username ? `@${user.username}` : "";
  const addressLineOne = [user.address.street, user.address.suite]
    .filter(Boolean)
    .join(", ");
  const addressLineTwo = [user.address.city, user.address.zipcode]
    .filter(Boolean)
    .join(", ");
  const coordinates =
    user.address.geo.lat && user.address.geo.lng
      ? `${user.address.geo.lat}, ${user.address.geo.lng}`
      : "";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.back} onPress={onGoBack}>
          ‹ Back
        </Text>
      </View>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
          </View>
          <Text style={styles.name}>{user.name}</Text>
          {!!formattedUsername && (
            <Text style={styles.username}>{formattedUsername}</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact</Text>
          <DetailRow label="Email" value={user.email} />
          <DetailRow label="Phone" value={user.phone} />
          <DetailRow label="Website" value={user.website} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Address</Text>
          <DetailRow label="Street" value={addressLineOne} />
          <DetailRow label="City" value={addressLineTwo} />
          <DetailRow label="Coordinates" value={coordinates} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Company</Text>
          <DetailRow label="Name" value={user.company.name} />
          <DetailRow label="Catch Phrase" value={user.company.catchPhrase} />
          <DetailRow label="Business" value={user.company.bs} />
        </View>
      </ScrollView>
    </View>
  );
};

const DetailRow = ({ label, value }: { label: string; value?: string }) => {
  if (!value) {
    return null;
  }

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  back: {
    fontSize: 16,
    color: "#71717A",
    fontFamily: "Inter",
  },
  profile: {
    alignItems: "center",
    gap: 10,
    marginBottom: 24,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 36,
    fontWeight: "600",
    color: "#FFFFFF",
    fontFamily: "Inter",
  },
  name: {
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
    fontFamily: "Inter",
  },
  username: {
    fontSize: 16,
    color: "#71717A",
    fontFamily: "Inter",
  },
  section: {
    gap: 8,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#71717A",
    fontFamily: "Inter",
    textTransform: "uppercase",
  },
  row: {
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    gap: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: "500",
    color: "#9CA3AF",
    fontFamily: "Inter",
    textTransform: "uppercase",
  },
  value: {
    fontSize: 16,
    color: "#111827",
    fontFamily: "Inter",
  },
  content: {
    paddingBottom: 40,
    gap: 24,
  },
});
