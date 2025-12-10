import React from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TasksStackParamList } from '../../types';
import { TaskCard } from '../../components/TaskCard';
import { MOCK_TASKS } from '../../data/mockData';

type Props = NativeStackScreenProps<TasksStackParamList, 'TasksScreen'>;

export const TasksListScreen: React.FC<Props> = ({ navigation }) => {
  const handleViewDetails = (taskId: string) => {
    // Navigation vers les détails avec transmission du taskId
    navigation.navigate('TaskDetailsScreen', { taskId });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mes Tâches ({MOCK_TASKS.length})</Text>
      <FlatList
        data={MOCK_TASKS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard 
            task={item} 
            onViewDetails={handleViewDetails}
          />
        )}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 16,
  },
});