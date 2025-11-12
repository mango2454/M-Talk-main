import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import MentorChooseItem from '../components/MentorChooseItem';
import BottomBar from '../components/BottomBar';

const MentorChoose = () => {
  const route = useRoute();
  const navigation = useNavigation();


  const GoAiChat = () => {
    navigation.navigate('AiChat');
  };

  return (
    <View style={styles.MentorBack}>
      <View style={styles.MentorHeader}>
        <Text style={styles.MentorHeaderMainTitle}>안녕하세요</Text>
        <Text style={styles.MentorHeaderSubTitle}>
          선택한 분야의 맨토를 만나보세요
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.ItemContainer}>
          <MentorChooseItem  />
        </View>
      </ScrollView>

      <TouchableOpacity onPress={GoAiChat} style={styles.AiBar}>
        <Image source={require('../../assets/images/Group 27.png')} />
      </TouchableOpacity>

      {/* 하단바 */}
      <BottomBar />
    </View>
  );
};

const styles = StyleSheet.create({
  MentorBack: { flex: 1, backgroundColor: '#e9f4ff' },
  MentorHeader: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  MentorHeaderMainTitle: { fontSize: 30, fontWeight: 'bold', color: '#1A60BC' },
  MentorHeaderSubTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A60BC' },
  scrollContent: { alignItems: 'center', paddingBottom: 120 },
  ItemContainer: { width: '90%', alignItems: 'center' },
  AiBar: { position: 'absolute', right: 15, bottom: 150 },
});

export default MentorChoose;
