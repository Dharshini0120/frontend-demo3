// TS types (optional but recommended)
export interface ApiRole {
  _id: string;
  roleName: string;
  description?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GetAllRolesData {
  getAllRoles: {
    status: 'success' | 'fail' | 'error';
    message: string;
    statusCode: number;
    data: ApiRole[] | null;
    error: string | null;
  };
}