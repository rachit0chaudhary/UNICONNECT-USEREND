import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'

const { width } = Dimensions.get('window');

interface PostProps {
  post: {
    userName: string;
    userImage: string;
    location: string;
    timestamp: string;
    media: string[];
    description: string;
    date: string;
    time: string;
  };
}

const PostCard = ({ post }: PostProps) => {
  return (
    <View style={styles.postContainer}>
      <View style={styles.header}>
        <Image source={{ uri: post.userImage }} style={styles.avatar} />
        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text style={styles.userName}>
            {post.userName} <Text style={styles.postedText}>Was</Text>
          </Text>
          <Text style={styles.location}>@{post.location}</Text>
        </View>
        <Text style={styles.timestamp}>{post.timestamp}</Text>
      </View>

      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.mediaScroll}
      >
        {post.media.map((image, index) => (
          <Image
            key={index}
            source={{ uri: image }}
            style={styles.media}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      <View style={styles.infoRow}>
        <Text style={styles.dateText}>{post.date}</Text>
        <Text style={styles.timeText}>{post.time}</Text>
        <Text style={styles.imageCountText}>{`1/${post.media.length}`}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity>
          <Icon name="heart" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon name="message-circle" size={22} color="#fff" style={styles.actionIcon} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon name="share" size={22} color="#fff" />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
        <TouchableOpacity>
          <Icon name="bookmark" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
      {post.description ? (
        <Text style={styles.description}>
          {post.description} <Text style={styles.readMore}>...read more</Text>
        </Text>
      ) : null}

      {/* <View style={styles.actions}>
        <TouchableOpacity>
          <Icon name="heart-outline" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon name="chatbubble-outline" size={22} color="#fff" style={styles.actionIcon} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon name="paper-plane-outline" size={22} color="#fff" />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
        <TouchableOpacity>
          <Icon name="bookmark-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  postContainer: {

    borderRadius: 12,
    padding: 12,
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  userName: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  postedText: {
    color: '#aaa',
    fontSize: 12,
  },
  location: {
    color: '#00acee',
    fontSize: 12,
  },
  timestamp: {
    color: '#aaa',
    fontSize: 10,
  },
  mediaScroll: {
    marginTop: 10,
  },
  media: {
    width: width - 24,
    height: width * 0.65,
    borderRadius: 10,
    marginRight: 10,
  },
  infoRow: {
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
  },
  dateText: {
    color: '#aaa',
    fontSize: 12,
  },
  timeText: {
    color: '#aaa',
    fontSize: 12,
    marginLeft: 10,
  },
  imageCountText: {
    marginLeft: 'auto',
    color: '#aaa',
    fontSize: 12,
  },
  description: {
    color: '#eee',
    marginTop: 6,
    fontSize: 13,
  },
  readMore: {
    color: '#00acee',
    fontSize: 13,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  actionIcon: {
    marginHorizontal: 12,
  },
});

export default PostCard;
