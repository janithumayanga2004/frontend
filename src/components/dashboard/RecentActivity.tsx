import { Clock, TrendingUp, Users, Leaf } from "lucide-react";

const activities = [
  {
    id: 1,
    type: "harvest",
    title: "New harvest recorded",
    description: "450 kg of tea from South Division",
    time: "2 hours ago",
    icon: Leaf,
    iconBg: "bg-success/10",
    iconColor: "text-success",
  },
  {
    id: 2,
    type: "attendance",
    title: "Attendance marked",
    description: "42 workers present today",
    time: "4 hours ago",
    icon: Users,
    iconBg: "bg-info/10",
    iconColor: "text-info",
  },
  {
    id: 3,
    type: "performance",
    title: "Production milestone",
    description: "Weekly target achieved at 105%",
    time: "Yesterday",
    icon: TrendingUp,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    id: 4,
    type: "harvest",
    title: "Rubber collection complete",
    description: "320 kg collected from North Division",
    time: "Yesterday",
    icon: Leaf,
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
  },
];

const RecentActivity = () => {
  return (
    <div className="bg-card rounded-xl border border-border p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <button className="text-sm text-primary hover:underline">View all</button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
            <div className={`w-10 h-10 rounded-lg ${activity.iconBg} flex items-center justify-center flex-shrink-0`}>
              <activity.icon className={`w-5 h-5 ${activity.iconColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{activity.title}</p>
              <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
              <Clock className="w-3 h-3" />
              <span>{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
