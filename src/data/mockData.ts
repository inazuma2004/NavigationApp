import { Task, User } from '../types';

// Utilisateurs simulés pour le login
export const MOCK_USERS = [
  {
    email: 'admin@taskmaster.com',
    password: 'admin123',
    userId: 101,
    name: 'Alice Admin',
    role: 'Admin' as const,
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    email: 'user@taskmaster.com',
    password: 'user123',
    userId: 102,
    name: 'Bob User',
    role: 'User' as const,
    avatar: 'https://i.pravatar.cc/150?img=2'
  }
];

// Tâches simulées
export const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Implémenter la navigation',
    description: 'Configurer Stack et Bottom Tab navigators pour TaskMaster Pro',
    completed: false
  },
  {
    id: '2',
    title: 'Créer les composants UI',
    description: 'Développer TaskCard, TaskItem et UserProfile',
    completed: true
  },
  {
    id: '3',
    title: 'Ajouter l\'authentification',
    description: 'Implémenter le système de login avec vérification des identifiants',
    completed: false
  },
  {
    id: '4',
    title: 'Tester les paramètres de navigation',
    description: 'Vérifier que taskId et userId sont bien transmis',
    completed: false
  },
  {
    id: '5',
    title: 'Style et UX',
    description: 'Améliorer l\'interface utilisateur et l\'expérience globale',
    completed: false
  }
];

export const getTaskById = (taskId: string): Task | undefined => {
  return MOCK_TASKS.find(task => task.id === taskId);
};

export const getUserInfo = (userId: number) => {
  return MOCK_USERS.find(user => user.userId === userId);
};