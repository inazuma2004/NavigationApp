export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface User {
  userId: number;
  name: string;
  email: string;
  role: 'Admin' | 'User';
  avatar: string; // URL ou numéro require()
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export type RootStackParamList = {
  Auth: undefined;
  MainApp: { userId: number; role: string };
};

export type AppTabParamList = {
  TasksList: undefined;
  Profile: undefined;
};

export type TasksStackParamList = {
  TasksScreen: undefined;
  TaskDetailsScreen: { taskId: string };
};