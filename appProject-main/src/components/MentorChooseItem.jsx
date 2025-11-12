import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { userContext } from '../Context/userContext';

const MentorChooseItem = () => {
  const navigation = useNavigation();
  const { MentorData, BackMentorData } = useContext(userContext);



  return (
    <View>
      {MentorData.map(item => (
        <View style={styles.mentorContainer} key={item.id}>
          <View style={styles.Top}>
            <View style={styles.profile} />
            <View>
              <Text>{item.name}</Text>
              <Text>{item.job}</Text>
            </View>
            <TouchableOpacity
              style={styles.TopBtn}
              onPress={() =>
                navigation.navigate('Mentor', { id: item.id })
              }
            >
              <Text style={styles.TopBtnText}>프로필 보기</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.Bottom}>
            <Text style={{ fontWeight: 'bold' }}>{item.status}</Text>
            <TouchableOpacity
              style={styles.BottomBtn}
              onPress={() =>
                navigation.navigate('Chat', {
                  mentorId: item.id,
                  mentorName: item.name,
                })
              }
            >
              <Text style={{ color: '#fff', lineHeight: 40 }}>
                메시지 보내기
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  mentorContainer: {
    borderWidth: 1,
    borderColor: 'black',
    width: 400,
    height: 190,
    borderRadius: 30,
    marginBottom: 40,
    backgroundColor: 'white',
  },
  profile: {
    width: 40,
    height: 40,
    backgroundColor: 'blue',
    borderRadius: 50,
  },
  Top: {
    height: 90,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'black',
  },
  TopBtn: {
    width: 100,
    height: 40,
    backgroundColor: '#2A76DA',
    borderRadius: 10,
    justifyContent: 'center',
  },
  TopBtnText: {
    color: 'white',
    textAlign: 'center',
    lineHeight: 40,
  },
  Bottom: {
    height: 90,
    flexDirection: 'column',
    justifyContent: 'space-around',
    marginLeft: 40,
  },
  BottomBtn: {
    flexDirection: 'row',
    width: 300,
    height: 40,
    backgroundColor: '#2A76DA',
    borderRadius: 10,
    justifyContent: 'center',
  },
});

export default MentorChooseItem;
