import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { MessageSquare, ThumbsUp, ThumbsDown, Meh } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function CitizenFeedback() {
  const [satisfaction, setSatisfaction] = useState<string>("");
  const [feedback, setFeedback] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log("Citizen Feedback Submitted:", {
      satisfaction,
      feedback,
      email,
      timestamp: new Date(),
    });

    toast.success("Feedback submitted!", {
      description: "Thank you for helping improve our city.",
    });

    // Reset form
    setSatisfaction("");
    setFeedback("");
    setEmail("");
  };

  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          Citizen Feedback
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Quick Poll */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              How satisfied are you with city transport today?
            </Label>
            <RadioGroup value={satisfaction} onValueChange={setSatisfaction}>
              <div className="flex gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <RadioGroupItem value="satisfied" id="satisfied" />
                    <ThumbsUp className="w-5 h-5 text-green-500" />
                    <span className="text-sm">Satisfied</span>
                  </label>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <RadioGroupItem value="neutral" id="neutral" />
                    <Meh className="w-5 h-5 text-yellow-500" />
                    <span className="text-sm">Neutral</span>
                  </label>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <RadioGroupItem value="dissatisfied" id="dissatisfied" />
                    <ThumbsDown className="w-5 h-5 text-red-500" />
                    <span className="text-sm">Dissatisfied</span>
                  </label>
                </motion.div>
              </div>
            </RadioGroup>
          </div>

          {/* Feedback Text */}
          <div className="space-y-2">
            <Label htmlFor="feedback" className="text-sm font-medium">
              Share your ideas or report issues
            </Label>
            <Textarea
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="E.g., 'Need more bike lanes on Main Street' or 'Traffic light timing issue at 5th Ave'"
              className="min-h-[100px]"
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email (optional)
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
            />
          </div>

          <Button type="submit" className="w-full">
            Submit Feedback
          </Button>
        </form>

        {/* Stats */}
        <div className="mt-6 pt-6 border-t border-border/50">
          <p className="text-xs text-muted-foreground mb-3">This week's feedback:</p>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-2 bg-green-500/10 rounded-lg">
              <p className="text-2xl font-bold text-green-500">127</p>
              <p className="text-xs text-muted-foreground">Satisfied</p>
            </div>
            <div className="text-center p-2 bg-yellow-500/10 rounded-lg">
              <p className="text-2xl font-bold text-yellow-500">45</p>
              <p className="text-xs text-muted-foreground">Neutral</p>
            </div>
            <div className="text-center p-2 bg-red-500/10 rounded-lg">
              <p className="text-2xl font-bold text-red-500">28</p>
              <p className="text-xs text-muted-foreground">Dissatisfied</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
