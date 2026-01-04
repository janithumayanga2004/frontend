// API Service for Estate Management System

const API_BASE_URL = "http://localhost:5000/api/v1";

// Helper function to get auth token
const getAuthToken = (): string | null => {
  const user = localStorage.getItem("user");
  if (user) {
    const userData = JSON.parse(user);
    return userData.accessToken;
  }
  return null;
};

// Helper function for API requests
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const token = getAuthToken();
  
  const headers: HeadersInit = {
    ...options.headers,
  };
  
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || "Request failed");
  }

  return response.json();
};

// Auth API
export const authApi = {
  login: async (email: string, password: string) => {
    return apiRequest<{
      message: string;
      data: {
        email: string;
        roles: string[];
        accessToken: string;
        refreshToken: string;
      };
    }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },
  
  register: async (firstName: string, lastName: string, email: string, password: string) => {
    return apiRequest<{
      message: string;
      data: { email: string; roles: string[] };
    }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ firstName, lastName, email, password }),
    });
  },
};

// Estate API
export const estateApi = {
  getAll: async () => {
    return apiRequest<{ message: string; data: any[] }>("/estate");
  },
  
  getById: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/estate/${id}`);
  },
  
  create: async (data: { estateName: string; location: string; size: number }) => {
    return apiRequest<{ message: string; data: any }>("/estate/create", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  
  update: async (id: string, data: { estateName: string; location: string; size: number }) => {
    return apiRequest<{ message: string; data: any }>(`/estate/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },
  
  delete: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/estate/${id}`, {
      method: "DELETE",
    });
  },
  
  search: async (estateName: string) => {
    return apiRequest<{ message: string; data: any[] }>(`/estate/search?estateName=${encodeURIComponent(estateName)}`);
  },
};

// Division API
export const divisionApi = {
  getAll: async () => {
    return apiRequest<{ message: string; data: any[] }>("/division");
  },
  
  getById: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/division/${id}`);
  },
  
  create: async (data: { divisionName: string; estateId: string; supervisorName: string }) => {
    return apiRequest<{ message: string; data: any }>("/division/create", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  
  update: async (id: string, data: { divisionName: string; estateId: string; supervisorName: string }) => {
    return apiRequest<{ message: string; data: any }>(`/division/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },
  
  delete: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/division/${id}`, {
      method: "DELETE",
    });
  },
  
  search: async (query: string) => {
    return apiRequest<{ message: string; data: any[] }>(`/division/search?query=${encodeURIComponent(query)}`);
  },
};

// Labour API
export const labourApi = {
  getAll: async () => {
    return apiRequest<{ message: string; data: any[] }>("/labour/getAll");
  },
  
  getById: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/labour/${id}`);
  },
  
  create: async (data: {
    firstName: string;
    lastName: string;
    nic: string;
    phone: string;
    address: string;
    divisionId: string;
  }) => {
    return apiRequest<{ message: string; data: any }>("/labour/create", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  
  update: async (id: string, data: {
    firstName: string;
    lastName: string;
    nic: string;
    phone: string;
    address: string;
    divisionId: string;
  }) => {
    return apiRequest<{ message: string; data: any }>(`/labour/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },
  
  delete: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/labour/${id}`, {
      method: "DELETE",
    });
  },
  
  search: async (query: string) => {
    return apiRequest<{ message: string; data: any[] }>(`/labour/search?query=${encodeURIComponent(query)}`);
  },
};

// Category API
export const categoryApi = {
  getAll: async () => {
    return apiRequest<{ message: string; data: any[] }>("/category/getAll");
  },
  
  getById: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/category/${id}`);
  },
  
  create: async (formData: FormData) => {
    return apiRequest<{ message: string; data: any }>("/category/create", {
      method: "POST",
      body: formData,
    });
  },
  
  update: async (id: string, formData: FormData) => {
    return apiRequest<{ message: string; data: any }>(`/category/${id}`, {
      method: "PUT",
      body: formData,
    });
  },
  
  delete: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/category/${id}`, {
      method: "DELETE",
    });
  },
  
  search: async (query: string) => {
    return apiRequest<{ message: string; data: any[] }>(`/category/search?q=${encodeURIComponent(query)}`);
  },
};

// Agricultural Implements (Equipment) API
export const equipmentApi = {
  getAll: async () => {
    return apiRequest<{ message: string; data: any[] }>("/agriculturalImplements/getAll");
  },
  
  getById: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/agriculturalImplements/${id}`);
  },
  
  create: async (data: {
    itemName: string;
    categoryId: string;
    quantity: number;
    condition: string;
    purchasedDate: string;
  }) => {
    return apiRequest<{ message: string; data: any }>("/agriculturalImplements/create", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  
  update: async (id: string, data: {
    itemName: string;
    categoryId: string;
    quantity: number;
    condition: string;
    purchasedDate: string;
  }) => {
    return apiRequest<{ message: string; data: any }>(`/agriculturalImplements/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },
  
  delete: async (id: string) => {
    return apiRequest<{ message: string }>(`/agriculturalImplements/${id}`, {
      method: "DELETE",
    });
  },
  
  search: async (itemName: string) => {
    return apiRequest<{ message: string; data: any[] }>(`/agriculturalImplements/search?itemName=${encodeURIComponent(itemName)}`);
  },
};

// Harvest API
export const harvestApi = {
  getAll: async () => {
    return apiRequest<{ message: string; data: any[] }>("/harvest/getAll");
  },
  
  getById: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/harvest/${id}`);
  },
  
  create: async (data: {
    estateId: string;
    divisionId: string;
    categoryId: string;
    quantity: number;
    date: string;
  }) => {
    return apiRequest<{ message: string; data: any }>("/harvest/create", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  
  update: async (id: string, data: {
    estateId: string;
    divisionId: string;
    categoryId: string;
    quantity: number;
    date: string;
  }) => {
    return apiRequest<{ message: string; data: any }>(`/harvest/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },
  
  delete: async (id: string) => {
    return apiRequest<{ message: string; data: any }>(`/harvest/${id}`, {
      method: "DELETE",
    });
  },
  
  search: async (estateId: string) => {
    return apiRequest<{ message: string; data: any[] }>(`/harvest/search?estateId=${encodeURIComponent(estateId)}`);
  },
};

// Attendance API
export const attendanceApi = {
  getAll: async () => {
    return apiRequest<{ message: string; attendanceRecords: any[] }>("/attendance/all");
  },
  
  getByLabour: async (labourId: string) => {
    return apiRequest<{ message: string; attendanceRecords: any[] }>(`/attendance/labour/${labourId}`);
  },
  
  mark: async (data: {
    labourId: string;
    date: string;
    status: "Present" | "Absent";
    workingHours: number;
  }) => {
    return apiRequest<{ message: string; attendance: any }>("/attendance/mark", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  
  update: async (id: string, data: { status: "Present" | "Absent"; workingHours: number }) => {
    return apiRequest<{ message: string; updatedAttendance: any }>(`/attendance/update/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },
  
  delete: async (id: string) => {
    return apiRequest<{ message: string; deletedAttendance: any }>(`/attendance/delete/${id}`, {
      method: "DELETE",
    });
  },
  
  search: async (query: string) => {
    return apiRequest<{ message: string; attendanceRecords: any[] }>(`/attendance/search?${query}`);
  },
};
