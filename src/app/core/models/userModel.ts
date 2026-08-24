export interface UserModel {
  id: string;
  email: string;
  phone: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  dateOfBirth: string;
  nidOrPassport: string;
  bloodGroup: string;
  weight: number;
  lastDonationDate: string;
  points: number;
  role: string;
  verified: boolean;
}
