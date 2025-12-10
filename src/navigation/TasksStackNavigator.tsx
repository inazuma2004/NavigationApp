import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TasksStackParamList } from '../types';
import { TasksListScreen } from '../screens/tasks/TasksListScreen';
import { TaskDetailsScreen } from '../screens/tasks/TaskDetailsScreen';

const Stack = createNativeStackNavigator<TasksStackParamList>();

export const TasksStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTintColor: '#007AFF',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen 
        name="TasksScreen" 
        component={TasksListScreen}
        options={{
          title: 'Mes Tâches',
        }}
      />
      <Stack.Screen 
        name="TaskDetailsScreen" 
        component={TaskDetailsScreen}
        options={{
          title: 'Détails de la Tâche',
        }}
      />
    </Stack.Navigator>
  );
};