import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const Header = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Travel Feed</Text>
      <View style={styles.icons}>
        <TouchableOpacity>
          <Icon name="chatbubble-ellipses-outline" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={{ marginLeft: 15 }}>
          <Icon name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    padding: 10,
    backgroundColor: '#000',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  icons: {
    flexDirection: 'row',
  },
});
