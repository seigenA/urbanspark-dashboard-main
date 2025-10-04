import { motion } from "framer-motion";
import AIChatbot from "@/components/AIChatbot";
import LiveMetrics from "@/components/LiveMetrics";
import InteractiveDashboard from "@/components/InteractiveDashboard";
import CityMapView from "@/components/CityMapView";
import CitizenFeedback from "@/components/CitizenFeedback";
import NotificationPanel from "@/components/NotificationPanel";

export default function AIAssistant() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Smart City AI Assistant & Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            Real-time monitoring, AI insights, and citizen engagement platform
          </p>
        </motion.div>

        {/* Main Layout: Dashboard (Left) + Chatbot (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side: Dashboard (2 columns) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Live Metrics */}
            <LiveMetrics />

            {/* Interactive Charts */}
            <InteractiveDashboard />

            {/* Map View */}
            <CityMapView />

            {/* Citizen Feedback */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <CitizenFeedback />
              <NotificationPanel />
            </div>
          </div>

          {/* Right Side: AI Chatbot (1 column) */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <AIChatbot />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
