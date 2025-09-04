import { Notification } from './DomainNotification';
export interface INotificationRepository {
    create(notification: Notification): Promise<Notification>;
    findById(id: number): Promise<Notification | null>;
    findByUserId(userId: number): Promise<Notification[]>;
    markAsRead(id: number): Promise<void>;
    markAllAsRead(userId: number): Promise<void>;
    delete(id: number): Promise<void>;
    getUnreadCount(userId: number): Promise<number>;
}
