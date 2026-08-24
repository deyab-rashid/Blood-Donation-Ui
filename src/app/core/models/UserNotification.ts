export interface UserNotification {
  id: string;
  userId: string;
  message: string;
  type: string;
  read: boolean;         // ← keep only this one
  relatedRequestId: string;
  createdAt: string;
}
