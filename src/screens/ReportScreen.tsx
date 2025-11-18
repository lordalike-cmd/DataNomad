import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ReportScreen = () => {
  // Placeholder screen, you can extend later with charts or lists of survey data
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Survey Reports</Text>
      <Text>Report summary and data visualization appears here.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default ReportScreen;