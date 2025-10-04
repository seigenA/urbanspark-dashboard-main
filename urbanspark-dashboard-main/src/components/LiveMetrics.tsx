import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Car, Zap, Wind, Droplets, TrendingUp, TrendingDown } from "lucide-react";

interface Metric {
  id: string;
  title: string;
  value: number;
  unit: string;
  icon: typeof Car;
  trend: "up" | "down";
  color: string;
  target?: number;
}

export default function LiveMetrics() {
  const [metrics, setMetrics] = useState<Metric[]>([
    {
      id: "traffic",
      title: "Traffic Congestion",
      value: 42,
      unit: "%",
      icon: Car,
      trend: "down",
      color: "text-red-500",
      target: 30,
    },
    {
      id: "energy",
      title: "Energy Usage",
      value: 1247,
      unit: "kWh",
      icon: Zap,
      trend: "down",
      color: "text-yellow-500",
      target: 1000,
    },
    {
      id: "air",
      title: "Air Quality (AQI)",
      value: 68,
      unit: "AQI",
      icon: Wind,
      trend: "up",
      color: "text-green-500",
      target: 50,
    },
    {
      id: "water",
      title: "Water Usage",
      value: 3456,
      unit: "L",
      icon: Droplets,
      trend: "down",
      color: "text-blue-500",
      target: 3000,
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) =>
        prev.map((metric) => {
          const change = (Math.random() - 0.5) * 10;
          const newValue = Math.max(0, metric.value + change);
          const trend = change > 0 ? "up" : "down";
          
          return { ...metric, value: Math.round(newValue), trend };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="bg-card border-border/50 hover:border-primary/50 transition-smooth">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center justify-between">
                <span className="text-muted-foreground">{metric.title}</span>
                <metric.icon className={`w-4 h-4 ${metric.color}`} />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline justify-between">
                <div>
                  <p className={`text-3xl font-bold ${metric.color}`}>
                    {metric.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{metric.unit}</p>
                </div>
                <div className="flex items-center gap-1">
                  {metric.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                </div>
              </div>
              {metric.target && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Target: {metric.target}</span>
                    <span>
                      {Math.round((metric.value / metric.target) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all ${
                        metric.value <= metric.target ? "bg-green-500" : "bg-red-500"
                      }`}
                      style={{
                        width: `${Math.min((metric.value / metric.target) * 100, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
