import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";

export default function Index() {
  const [likes, setLikes] = useState(24);
  const [following, setFollowing] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.phone}>

        <View style={styles.card}>

          {/* Profile */}
          <View style={styles.profileBorder}>
            <View style={styles.profile}>
              <FontAwesome name="user" size={45} color="#444" />
            </View>
          </View>

          <Text style={styles.title}>Technik Nest</Text>
          <Text style={styles.subtitle}>Software Company</Text>

          {/* Buttons */}
          <View style={styles.row}>

            {/* Like */}
            <TouchableOpacity
              style={styles.likeBtn}
              onPress={() => setLikes(likes + 1)}
            >
              <Ionicons name="heart" size={24} color="black" />
              <Text style={styles.likeText}>{likes}</Text>
            </TouchableOpacity>

            {/* Follow */}
            <TouchableOpacity
              style={styles.followBtn}
              onPress={() => setFollowing(!following)}
            >
              <Ionicons
                name={following ? "checkmark-circle" : "person"}
                size={18}
                color="black"
              />
              <Text style={styles.followText}>
                {following ? "Following" : "Follow"}
              </Text>
            </TouchableOpacity>

          </View>

          <Text style={styles.footer}>
            SECP Registered Private Limited{"\n"}Company
          </Text>

        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },

  phone: {
    width: 330,
    height: 650,
    backgroundColor: "#222",
    borderRadius: 30,
    borderWidth: 4,
    borderColor: "#333",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: 250,
    height: 470,
    backgroundColor: "#2b2b2b",
    borderRadius: 20,
    alignItems: "center",
    paddingTop: 40,
    elevation: 8,
  },

  profileBorder: {
    width: 95,
    height: 95,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#ff7a00",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  profile: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#aaa",
    fontSize: 18,
    marginTop: 5,
    marginBottom: 35,
  },

  row: {
    flexDirection: "row",
    gap: 15,
  },

  likeBtn: {
    backgroundColor: "#ff7a00",
    width: 100,
    height: 60,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },

  likeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 22,
  },

  followBtn: {
    backgroundColor: "#444",
    width: 100,
    height: 60,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },

  followText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },

  footer: {
    color: "#777",
    fontStyle: "italic",
    marginTop: 45,
    textAlign: "center",
    fontSize: 14,
  },
});