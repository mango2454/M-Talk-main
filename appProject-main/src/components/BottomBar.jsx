import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const BottomBar = () => {
  const navigation = useNavigation();

  const GoChatList = () => {
    navigation.navigate('ChatList');
  };

  const goHome = () => {
    // replace 대신 navigate도 가능
    navigation.navigate('MentorChoose');
  };

  return (
    <View style={styles.bottomBar}>
      <TouchableOpacity onPress={GoChatList}>
        <Image source={require('../../assets/images/Message circle.png')} />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate('MentorChoose')}
      >
        <Image source={require('../../assets/images/Home.png')} />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate('ChatList')}
      >
        <Image source={require('../../assets/images/Message circle.png')} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: '#1A60BC',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
});

export default BottomBar;

