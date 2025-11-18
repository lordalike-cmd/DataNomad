import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { Routes } from '../navigation/routes';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ADA Field Data Home</Text>
      <View style={styles.buttonContainer}>
        <Button
          title="Start New Survey"
          onPress={() => navigation.navigate(Routes.SurveyForm as never)}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="View Reports"
          onPress={() => navigation.navigate(Routes.Reports as never)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  buttonContainer: {
    marginVertical: 10,
  },
});

export default HomeScreen;