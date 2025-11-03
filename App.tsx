import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import LoginForm from './scr/components/LoginForm';
import HeroSection from './scr/components/HeroSection';

const App = () => {
  const [count, setCount] = useState(0);
  return (
    <>
      {/* <View style={styles.container}>
      <Text style={styles.text}>Hello, React Native v0.80!</Text>
      <Button title={`Count: ${count}`} onPress={() => setCount(count + 1)} />
    </View> */}

    {/* <LoginForm/> */}
    <HeroSection/>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 20, marginBottom: 20 },
});

export default App;