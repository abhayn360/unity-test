import React, {useRef, useState} from 'react';

import UnityView from '@azesmway/react-native-unity';
import {Button, View, Text, StyleSheet} from 'react-native';

const App = () => {
  const unityRef = useRef<UnityView>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const unityData = {
    name: "I'm Stepa",
    age: 25,
  };

  const jsonedData = JSON.stringify(unityData);

  if (!isPlaying) {
    return (
      <View style={styles.startContainer}>
        <Text style={styles.title}>Welcome to Flappy Bird</Text>
        <Button
          title="Go to the Flappy Bird"
          onPress={() => setIsPlaying(true)}
          color="#008000"
        />
      </View>
    );
  }

  return (
    <View style={{flex: 1}}>
      <UnityView
        ref={unityRef}
        style={{flex: 1}}
        onUnityMessage={result => {
          console.log('onUnityMessage', result.nativeEvent.message);
        }}
      />
      <View style={styles.gameOverlay}>
        <Button
          title="Send Data to Unity"
          onPress={() => {
            unityRef.current?.postMessage(
              'DataReceiver',
              'GetData',
              jsonedData,
            );
          }}
        />
        <View style={{marginTop: 10}}>
          <Button
            title="Exit Game"
            onPress={() => setIsPlaying(false)}
            color="#FF0000"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  startContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#87CEEB', // Sky blue background for Flappy Bird theme
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  gameOverlay: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignItems: 'center',
  },
});

export default App;

