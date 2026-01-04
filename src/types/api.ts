// API Types for Estate Management System

export interface User {
  email: string;
  roles: string[];
  accessToken?: string;
  refreshToken?: string;
}

export interface Estate {
  _id: string;
  estateName: string;
  location: string;
  size: number;
  createdAt: string;
  updatedAt: string;
}

export interface Division {
  _id: string;
  divisionName: string;
  estateId: string;
  supervisorName: string;
  createdAt: string;
  updatedAt: string;
}

export interface Labour {
  _id: string;
  firstName: string;
  lastName: string;
  nic: string;
  phone: string;
  address: string;
  divisionId: string | { _id: string; divisionName?: string } | null;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  name: string;
  description: string;
  photo: string;
  createdAt: string;
  updatedAt: string;
}

export interface AgriculturalImplement {
  _id: string;
  itemName: string;
  categoryId: string;
  quantity: number;
  condition: string;
  purchasedDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Harvest {
  _id: string;
  estateId: string;
  divisionId: string;
  categoryId: string;
  quantity: number;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface Attendance {
  _id: string;
  labourId: string;
  date: string;
  status: "Present" | "Absent";
  workingHours: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  message: string;
  data?: T;
}
