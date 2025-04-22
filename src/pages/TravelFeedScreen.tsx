import React from 'react';
import { FlatList, SafeAreaView, StyleSheet } from 'react-native';
import PostCard from '../src/PostCard';
import { dummyPosts } from '../src/types/Post';
import Header from './Header';

const TravelFeedScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <FlatList
        data={dummyPosts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
};

export default TravelFeedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 10,
  },
});
