import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const OfflineBanner = () => {
  return (
    <View style={styles.banner}>
      <Text style={styles.text}>You are currently offline. Saving data locally.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#d32f2f',
    padding: 8,
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontWeight: '600',
  },
});

export default OfflineBanner;