import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { User } from '../types';

interface UserProfileProps {
  user: User;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user }) => {
  return (
    <View style={styles.container}>
      <Image 
        source={{ uri: user.avatar }} 
        style={styles.avatar}
      />
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>{user.email}</Text>
      <View style={styles.roleContainer}>
        <Text style={styles.roleLabel}>Rôle: </Text>
        <Text style={[styles.role, user.role === 'Admin' && styles.roleAdmin]}>
          {user.role}
        </Text>
      </View>
      <Text style={styles.userId}>ID Utilisateur: {user.userId}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    marginHorizontal: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#007AFF',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  roleLabel: {
    fontSize: 14,
    color: '#666',
  },
  role: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  roleAdmin: {
    color: '#FF3B30',
  },
  userId: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});