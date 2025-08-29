export type UserName = {
  first: string;
  middle?: string;
  last: string;
};

export type Guardian = {
  name: string;
  relation: string;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  status: 'active' | 'inactive';
};

export type Student = {
  id: number;
  name: UserName;
  status: 'active' | 'inactive';
  age: number;
  grade: string;
  enrolled: boolean;
  bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  presentAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  guardian?: Guardian;
  contractsNo: number;
  email: string;
  phone: string;
  emergencyContact?: {
    name: string;
    phone: string;
  };
};
