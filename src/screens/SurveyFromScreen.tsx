import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, Alert, ScrollView } from 'react-native';

const SurveyFormScreen = () => {
  const [respondentName, setRespondentName] = useState('');
  // Extend with more survey questions as needed...

  const handleSubmit = () => {
    if (!respondentName.trim()) {
      Alert.alert('Validation', 'Please enter respondent name');
      return;
    }
    // Submit survey logic (save locally or API integration)
    Alert.alert('Success', 'Survey submitted successfully');
    setRespondentName('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Respondent Name</Text>
      <TextInput
        style={styles.input}
        value={respondentName}
        onChangeText={setRespondentName}
        placeholder="Enter respondent name"
      />
      {/* Add more inputs for survey questions here */}
      <Button title="Submit Survey" onPress={handleSubmit} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#666',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 15,
  },
});

export default SurveyFormScreen;