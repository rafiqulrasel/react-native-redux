import React from 'react';

import { StyleSheet, Text, View } from 'react-native';
import {  useSelector } from 'react-redux';

const AboutScreen = () => {
  const count = useSelector((state: any) => state.counter.count);
  return (
    <View style={styles.container}>
      <Text>`Hello About Screen {count}`</Text>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F5FCFF',
      alignItems: 'center',
      justifyContent: 'center',
    }
  }
);

export default AboutScreen;
