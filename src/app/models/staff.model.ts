export interface Staff {
  id: string;
  fullName: string;
  role: 'Teacher' | 'Lecturer' | 'Lab Assistant' | 'Administrator' | 'Finance Officer';
  department: string;
  phone: string;
  email: string;
  joinedDate: string;
  status: 'Active' | 'Inactive' | 'On Leave';
}
