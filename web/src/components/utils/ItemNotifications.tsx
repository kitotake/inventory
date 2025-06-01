import React, { useState, useEffect } from 'react';

interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export const ItemNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const handleNotification = (event: CustomEvent) => {
      const notification: Notification = {
        id: Date.now().toString(),
        ...event.detail
      };
      
      setNotifications(prev => [...prev, notification]);
      
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== notification.id));
      }, 3000);
    };

    window.addEventListener('inventory-notification', handleNotification as EventListener);
    return () => {
      window.removeEventListener('inventory-notification', handleNotification as EventListener);
    };
  }, []);

  return (
    <div className="item-notifications">
      {notifications.map(notification => (
        <div
          key={notification.id}
          className={`item-notifications__item item-notifications__item--${notification.type}`}
        >
          {notification.message}
        </div>
      ))}
    </div>
  );
};