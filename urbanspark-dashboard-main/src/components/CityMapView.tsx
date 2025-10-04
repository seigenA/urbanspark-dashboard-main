import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { MapPin, Wifi, Droplets, Car, AlertTriangle, Leaf } from "lucide-react";

interface IoTSensor {
  id: string;
  type: "parking" | "pollution" | "traffic" | "water" | "emergency" | "energy";
  position: { x: number; y: number };
  status: "active" | "warning" | "critical";
  label: string;
  value?: string;
}

const sensorIcons = {
  parking: Car,
  pollution: Leaf,
  traffic: Car,
  water: Droplets,
  emergency: AlertTriangle,
  energy: Wifi,
};

const sensorColors = {
  active: "bg-green-500",
  warning: "bg-yellow-500",
  critical: "bg-red-500",
};

export default function CityMapView() {
  const [sensors, setSensors] = useState<IoTSensor[]>([
    {
      id: "p1",
      type: "parking",
      position: { x: 20, y: 30 },
      status: "active",
      label: "Central Parking",
      value: "45 spots",
    },
    {
      id: "a1",
      type: "pollution",
      position: { x: 60, y: 25 },
      status: "warning",
      label: "Downtown AQI",
      value: "AQI 72",
    },
    {
      id: "t1",
      type: "traffic",
      position: { x: 40, y: 60 },
      status: "critical",
      label: "Main St Accident",
      value: "High congestion",
    },
    {
      id: "w1",
      type: "water",
      position: { x: 75, y: 70 },
      status: "active",
      label: "Reservoir",
      value: "Normal flow",
    },
    {
      id: "e1",
      type: "energy",
      position: { x: 85, y: 40 },
      status: "active",
      label: "Solar Grid",
      value: "850 kWh",
    },
    {
      id: "t2",
      type: "traffic",
      position: { x: 30, y: 80 },
      status: "active",
      label: "5th Avenue",
      value: "Light traffic",
    },
  ]);

  const [selectedSensor, setSelectedSensor] = useState<IoTSensor | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors((prev) =>
        prev.map((sensor) => {
          const rand = Math.random();
          let newStatus: IoTSensor["status"] = sensor.status;
          
          if (rand > 0.9) {
            newStatus = rand > 0.95 ? "critical" : "warning";
          } else if (rand > 0.7) {
            newStatus = "active";
          }
          
          return { ...sensor, status: newStatus };
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          City IoT Sensor Map
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-[400px] bg-muted/30 rounded-lg border border-border/50 overflow-hidden">
          {/* Simulated City Map Background */}
          <div className="absolute inset-0">
            <svg className="w-full h-full opacity-20">
              <line x1="0" y1="30%" x2="100%" y2="30%" stroke="currentColor" strokeWidth="2" />
              <line x1="0" y1="60%" x2="100%" y2="60%" stroke="currentColor" strokeWidth="2" />
              <line x1="30%" y1="0" x2="30%" y2="100%" stroke="currentColor" strokeWidth="2" />
              <line x1="70%" y1="0" x2="70%" y2="100%" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* IoT Sensors */}
          {sensors.map((sensor) => {
            const Icon = sensorIcons[sensor.type];
            return (
              <motion.div
                key={sensor.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute cursor-pointer group"
                style={{
                  left: `${sensor.position.x}%`,
                  top: `${sensor.position.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                onClick={() => setSelectedSensor(sensor)}
                whileHover={{ scale: 1.2 }}
              >
                <div className="relative">
                  <div
                    className={`w-8 h-8 rounded-full ${sensorColors[sensor.status]} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  
                  {/* Pulse animation for critical sensors */}
                  {sensor.status === "critical" && (
                    <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" />
                  )}

                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                    <p className="font-semibold">{sensor.label}</p>
                    {sensor.value && <p className="text-muted-foreground">{sensor.value}</p>}
                    <Badge
                      variant={sensor.status === "active" ? "secondary" : "destructive"}
                      className="text-xs mt-1"
                    >
                      {sensor.status}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Sensor Info */}
        {selectedSensor && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-muted rounded-lg border border-border/50"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold flex items-center gap-2">
                  {sensorIcons[selectedSensor.type] &&
                    (() => {
                      const Icon = sensorIcons[selectedSensor.type];
                      return <Icon className="w-4 h-4" />;
                    })()}
                  {selectedSensor.label}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedSensor.value}
                </p>
              </div>
              <Badge
                variant={
                  selectedSensor.status === "active"
                    ? "secondary"
                    : selectedSensor.status === "warning"
                    ? "default"
                    : "destructive"
                }
              >
                {selectedSensor.status.toUpperCase()}
              </Badge>
            </div>
          </motion.div>
        )}

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-3 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-muted-foreground">Active</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-muted-foreground">Warning</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-muted-foreground">Critical</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
