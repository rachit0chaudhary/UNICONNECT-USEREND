import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

export interface Post {
  id: string;
  user: {
    name: string;
    batch: string;
    profilePic: string;
  };
  content: string;
  images: string[];
  likes: number;
  comments: number;
  timestamp: string;
}

interface PostCardProps {
  post: Post;
  onLike: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike }) => {
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Image source={{ uri: post.user.profilePic }} style={styles.profilePic} />
        <Text style={styles.userInfo}>
          <Text style={styles.username}>{post.user.name}</Text>
          <Text style={styles.batch}> • Batch {post.user.batch}</Text>
        </Text>
      </View>

      {/* Post Image */}
      {post.images?.length > 0 && (
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.imageScroll}
        >
          {post.images.map((imgUrl, idx) => (
            <Image
              key={idx}
              source={{ uri: imgUrl }}
              style={styles.postImage}
              resizeMode="cover"
            />
          ))}
        </ScrollView>
      )}

      {/* Post Content */}
      <Text style={styles.content}>{post.content}</Text>

      {/* Reactions & Timestamp */}
      <View style={styles.footerRow}>
        <View style={styles.reactionRow}>
          <TouchableOpacity onPress={onLike} style={styles.iconBtn}>
            <Icon name="heart-outline" size={18} color="#007BFF" />
            <Text style={styles.iconText}>{post.likes}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Icon name="chatbubble-outline" size={18} color="#007BFF" />
            <Text style={styles.iconText}>{post.comments}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.timestamp}>{post.timestamp}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: wp('4%'),
    backgroundColor: '#fff',
    borderRadius: wp('4%'),
    padding: wp('4%'),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1%'),
  },
  profilePic: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('5.5%'),
    marginRight: wp('3%'),
  },
  userInfo: {
    fontSize: wp('3.5%'),
    color: '#000',
  },
  username: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: '#000',
  },
  batch: {
    fontWeight: '400',
    color: '#666',
  },
  imageScroll: {
    marginBottom: hp('1.5%'),
  },
  postImage: {
    width: width - wp('8%'),
    height: hp('25%'),
    borderRadius: wp('3%'),
  },
  content: {
    fontSize: wp('3.8%'),
    fontWeight: '500',
    color: '#000',
    marginBottom: hp('1%'),
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: wp('4%'),
  },
  iconText: {
    marginLeft: wp('1%'),
    color: '#007BFF',
    fontWeight: '500',
    fontSize: wp('3.3%'),
  },
  timestamp: {
    fontSize: wp('3%'),
    color: '#888',
  },
});

export default PostCard;
