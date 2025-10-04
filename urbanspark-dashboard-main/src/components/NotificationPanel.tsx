import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, X, AlertTriangle, Info, CheckCircle, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Notification {
  id: string;
  type: "alert" | "info" | "success" | "tip";
  title: string;
  message: string;
  timestamp: Date;
}

const notificationIcons = {
  alert: AlertTriangle,
  info: Info,
  success: CheckCircle,
  tip: Lightbulb,
};

const notificationColors = {
  alert: "text-red-500 bg-red-500/10 border-red-500/20",
  info: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  success: "text-green-500 bg-green-500/10 border-green-500/20",
  tip: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
};

const sampleNotifications: Omit<Notification, "id" | "timestamp">[] = [
  {
    type: "alert",
    title: "Traffic Incident",
    message: "Accident detected on Main St. Estimated delay: 15 minutes.",
  },
  {
    type: "tip",
    title: "Energy Saving Tip",
    message: "Reduce lighting by 10% during off-peak hours to save 2.5 kWh.",
  },
  {
    type: "success",
    title: "Water Leak Fixed",
    message: "IoT sensor detected and repaired leak on 5th Avenue. 300L saved.",
  },
  {
    type: "info",
    title: "Air Quality Update",
    message: "AQI improved to 52 (Good). Safe for outdoor activities.",
  },
];

export default function NotificationPanel() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // Add initial notification
    const initialNotification: Notification = {
      id: Date.now().toString(),
      ...sampleNotifications[0],
      timestamp: new Date(),
    };
    setNotifications([initialNotification]);

    // Add random notifications every 15-30 seconds
    const interval = setInterval(() => {
      const randomNotif = sampleNotifications[Math.floor(Math.random() * sampleNotifications.length)];
      const newNotification: Notification = {
        id: Date.now().toString(),
        ...randomNotif,
        timestamp: new Date(),
      };
      
      setNotifications((prev) => [newNotification, ...prev].slice(0, 5)); // Keep only 5 latest
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            Live Notifications
            {notifications.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {notifications.length}
              </Badge>
            )}
          </CardTitle>
          {notifications.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAll}
              className="text-xs"
            >
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <AnimatePresence>
          {notifications.length === 0 ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-muted-foreground text-center py-4"
            >
              No new notifications
            </motion.p>
          ) : (
            notifications.map((notif) => {
              const Icon = notificationIcons[notif.type];
              return (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className={`p-3 rounded-lg border ${notificationColors[notif.type]}`}
                >
                  <div className="flex items-start gap-3">
                    <Icon className={`w-5 h-5 mt-0.5 ${notif.type === "alert" ? "text-red-500" : notif.type === "tip" ? "text-yellow-500" : notif.type === "success" ? "text-green-500" : "text-blue-500"}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold">{notif.title}</h4>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 -mt-1 -mr-1"
                          onClick={() => removeNotification(notif.id)}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {notif.message}
                      </p>
                      <p className="text-xs text-muted-foreground/60 mt-2">
                        {notif.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
