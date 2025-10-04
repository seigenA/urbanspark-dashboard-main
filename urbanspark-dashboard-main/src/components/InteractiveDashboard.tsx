import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { motion } from "framer-motion";

const trafficData = [
  { time: "00:00", flow: 120, congestion: 15 },
  { time: "04:00", flow: 80, congestion: 10 },
  { time: "08:00", flow: 450, congestion: 65 },
  { time: "12:00", flow: 320, congestion: 45 },
  { time: "16:00", flow: 520, congestion: 75 },
  { time: "20:00", flow: 380, congestion: 55 },
  { time: "24:00", flow: 180, congestion: 25 },
];

const energyData = [
  { hour: "6AM", consumption: 1100, renewable: 450 },
  { hour: "9AM", consumption: 1450, renewable: 680 },
  { hour: "12PM", consumption: 1650, renewable: 890 },
  { hour: "3PM", consumption: 1580, renewable: 820 },
  { hour: "6PM", consumption: 1750, renewable: 650 },
  { hour: "9PM", consumption: 1420, renewable: 380 },
  { hour: "12AM", consumption: 980, renewable: 120 },
];

const pollutionData = [
  { day: "Mon", aqi: 65, target: 50 },
  { day: "Tue", aqi: 72, target: 50 },
  { day: "Wed", aqi: 58, target: 50 },
  { day: "Thu", aqi: 68, target: 50 },
  { day: "Fri", aqi: 75, target: 50 },
  { day: "Sat", aqi: 52, target: 50 },
  { day: "Sun", aqi: 48, target: 50 },
];

export default function InteractiveDashboard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-card border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Traffic Flow Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="flow"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  name="Traffic Flow"
                />
                <Line
                  type="monotone"
                  dataKey="congestion"
                  stroke="hsl(var(--destructive))"
                  strokeWidth={2}
                  name="Congestion %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="bg-card border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Energy Consumption</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="consumption" fill="hsl(var(--primary))" name="Total (kWh)" />
                <Bar dataKey="renewable" fill="hsl(var(--secondary))" name="Renewable (kWh)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="lg:col-span-2"
      >
        <Card className="bg-card border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Weekly Air Quality Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={pollutionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="aqi"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  name="AQI"
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="hsl(var(--secondary))"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Target AQI"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
