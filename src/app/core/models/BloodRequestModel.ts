export interface BloodRequestModel {
  id: string;
  requestCode: string;
  requesterUserId: string;
  patientName: string;
  patientDetails: string;
  reason: string;
  bloodGroup: string;
  bagsNeeded: number;
  contactNumber: string;
  hospitalName: string;
  hospitalAddress: string;
  hospitalLatitude: number;
  hospitalLongitude: number;
  status: string;
  acceptorIds: string[];
  createdAt: string;
  updatedAt: string;
}
