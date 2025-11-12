// App.js
import React from 'react';
import { View } from 'react-native';
import MovieScreen from './components/screens/MovieScreen';


export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <MovieScreen />
    </View>
  );
}
