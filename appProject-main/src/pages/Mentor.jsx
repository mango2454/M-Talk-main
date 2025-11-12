import React, { useContext } from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MentorItem from '../components/MentorItem';
import { useRoute, useNavigation } from '@react-navigation/native';
import { userContext } from '../Context/userContext';

const Mentor = () => {
  const { MentorData, BackMentorData } = useContext(userContext);
  const navigation = useNavigation();
  const route = useRoute();
  const { id, jobValue } = route.params;

  const selectedData ={
    front: MentorData,
    backend: BackMentorData
  }[jobValue]

  const mentor = selectedData.find(m => m.id === id);

  const backMentorChoose = () => {
    navigation.navigate('MentorChoose');
  };

  return (
    <View style={MentorsStyle.MentorBackStyle}>
      <View style={MentorsStyle.MentorHead}>
        <TouchableOpacity
          onPress={() => navigation.navigate('MentorChoose', {jobValue})}
          style={{ flexDirection: 'row', alignItems: 'center' }}
        >
          <Image
            style={MentorsStyle.MentorImage}
            source={require('../../assets/images/arrow.png')}
          />
          <Text style={MentorsStyle.MentorText}>목록으로 돌아가기</Text>
        </TouchableOpacity>
      </View>

      {/* 자세한 내용 컴포넌트 */}
      <View style={MentorsStyle.MentorContainer}>
        <MentorItem mentor={mentor} />
      </View>
    </View>
  );
};

const MentorsStyle = StyleSheet.create({
  MentorBackStyle: {
    flex: 1,
    backgroundColor: '#e9f4ff',
  },
  MentorHead: {
    width: '100%',
    height: 110,
    justifyContent: 'center',
    marginTop: 20
  },
  MentorImage: {
    width: 50,
    height: 30,
    marginLeft: 20,
  },
  MentorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  MentorText: {
    fontSize: 18,
    marginLeft: 10,
  },
});

export default Mentor;
