import React, { useState, useEffect } from "react";
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    FlatList, 
    StyleSheet 
} from "react-native";
import { Ionicons } from '@expo/vector-icons'; 
import db from "../database/db";

export default function HomeScreen({ navigation }: any) {
  const [postContent, setPostContent] = useState("");
  const [posts, setPosts] = useState<any[]>([]);

  const fetchPosts = async () => {
    const allRows = await db.getAllAsync("SELECT * FROM posts ORDER BY id DESC");
    setPosts(allRows);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePost = async () => {
    if (!postContent) return;
    const dateStr = new Date().toLocaleDateString("vi-VN");
    await db.runAsync("INSERT INTO posts (authorName, title, detail, date) VALUES (?, ?, ?, ?)", [
      "Alice", postContent, "", dateStr
    ]);
    setPostContent("");
    fetchPosts();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.postInput}
          placeholder="Write your ideas!!!"
          value={postContent}
          onChangeText={setPostContent}
        />
        <TouchableOpacity style={styles.postButton} onPress={handlePost}>
          <Text>Post</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            <View style={styles.userRow}>
              <View style={styles.avatarPlaceholder}>
                 <Ionicons name="image-outline" size={24} color="black" />
              </View>
              <View>
                <Text style={{ fontWeight: "bold" }}>{item.authorName}</Text>
                <Text style={{ fontSize: 12 }}>{item.date}</Text>
              </View>
            </View>
            <Text style={styles.contentText}>{item.title}</Text>
            {item.detail ? <Text style={[styles.contentText, styles.indentText]}>{item.detail}</Text> : null}
          </View>
        )}
      />
      <TouchableOpacity onPress={() => navigation.navigate("Profile")} style={styles.profileLink}>
        <Text>Go to Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#fff", 
    paddingTop: 50 
  },
  header: { 
    flexDirection: "row", 
    padding: 15, 
    borderBottomWidth: 1 
  },
  postInput: { 
    flex: 1, 
    borderWidth: 1, 
    padding: 8, 
    marginRight: 10 
  },
  postButton: { 
    borderWidth: 1, 
    padding: 10, 
    justifyContent: "center" 
  },
  postCard: { 
    margin: 15, 
    padding: 15, 
    borderWidth: 1 
},
  userRow: { 
    flexDirection: "row", 
    marginBottom: 10, 
    alignItems: 'center' 
  },
  avatarPlaceholder: { 
    width: 40, 
    height: 40, 
    backgroundColor: "#e6f2ff", 
    marginRight: 10, 
    borderWidth: 1, 
    borderRadius: 8, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  contentText: { 
    fontSize: 16 
  },
  indentText: { 
    marginLeft: 15, 
    marginTop: 5 
  },
  profileLink: { 
    padding: 20, 
    alignItems: "center" 
  },
});