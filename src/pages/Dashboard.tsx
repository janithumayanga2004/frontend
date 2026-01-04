import { useState, useEffect } from "react";
import { Map, Users, Leaf, TrendingUp, Wrench, BarChart3, Loader2 } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import RecentActivity from "@/components/dashboard/RecentActivity";
import HarvestChart from "@/components/dashboard/HarvestChart";
import { estateApi, labourApi, harvestApi, equipmentApi, divisionApi } from "@/services/api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    estates: 0,
    workers: 0,
    harvests: 0,
    equipment: 0,
    divisions: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [estatesRes, labourRes, harvestsRes, equipmentRes, divisionsRes] = await Promise.all([
        estateApi.getAll(),
        labourApi.getAll(),
        harvestApi.getAll(),
        equipmentApi.getAll(),
        divisionApi.getAll(),
      ]);

      const totalHarvest = (harvestsRes.data || []).reduce((sum: number, h: any) => sum + h.quantity, 0);

      setStats({
        estates: estatesRes.data?.length || 0,
        workers: labourRes.data?.length || 0,
        harvests: totalHarvest,
        equipment: equipmentRes.data?.length || 0,
        divisions: divisionsRes.data?.length || 0,
      });
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your estates today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Estates"
          value={stats.estates}
          icon={Map}
          className="stagger-1"
        />
        <StatCard
          title="Active Workers"
          value={stats.workers}
          icon={Users}
          className="stagger-2"
        />
        <StatCard
          title="Total Harvest"
          value={`${stats.harvests.toLocaleString()} kg`}
          icon={Leaf}
          className="stagger-3"
          iconClassName="bg-primary text-primary-foreground"
        />
        <StatCard
          title="Equipment Items"
          value={stats.equipment}
          icon={Wrench}
          className="stagger-4"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <HarvestChart />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl border border-border p-6 animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <h3 className="font-semibold text-foreground">Production Rate</h3>
          </div>
          <p className="text-3xl font-bold text-foreground mb-1">98.5%</p>
          <p className="text-sm text-muted-foreground">Efficiency this month</p>
        </div>

        {/* <div className="bg-card rounded-xl border border-border p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-info" />
            </div>
            <h3 className="font-semibold text-foreground">Attendance Rate</h3>
          </div>
          <p className="text-3xl font-bold text-foreground mb-1">94%</p>
          <p className="text-sm text-muted-foreground">Workers present today</p>
        </div> */}

        <div className="bg-card rounded-xl border border-border p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-warning" />
            </div>
            <h3 className="font-semibold text-foreground">Divisions Active</h3>
          </div>
          <p className="text-3xl font-bold text-foreground mb-1">{stats.divisions}</p>
          <p className="text-sm text-muted-foreground">Across all estates</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
