export interface Donation {
  id: string;
  donorId: string;
  requestId: string;
  requestCode: string;
  hospitalName: string;
  donationDate: string;
  thanksReceived: boolean;
  thanksAt: string;
  createdAt: string;
}
