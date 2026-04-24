import React from 'react';

import { Button, StyleSheet, Text, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { incrementAction, decrementAction } from '../store/actions/counterAction';
import { decrementValueAction, incrementValueAction } from '../store/actions/counterValueActions.ts';

const HomeScreen = () => {
  const count = useSelector((state: any) => state.counter.count);
  const countByValue = useSelector((state: any) => state.counterValue.count);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text>Hello Home Screen {count}</Text>
      <View style={styles.buttonContainer}>
        <Button title="+" onPress={() => dispatch(incrementAction())} />
        <Button title="-" onPress={() => dispatch(decrementAction())} />
      </View>
      <Text>Increment by 5</Text>
      <Text>count {countByValue}</Text>
      <View style={styles.buttonContainer}>
        <Button title="+" onPress={() => dispatch(incrementValueAction(5))} />
        <Button title="-" onPress={() => dispatch(decrementValueAction(5))} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F5FCFF',
      alignItems: 'center',
      justifyContent: 'center',
    },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginTop: 10,
  }
  }
);

export default HomeScreen;


