"use client";
import { Tabs, TabsList, TabsTrigger, TabsContent, Card, Badge } from "./ui";

export default function DashboardPreview() {
  return (
    <div className="container py-16 md:py-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-4xl font-bold">Admin dashboard preview</h2>
      </div>
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="incidents">Incidents</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-4">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="h-48 flex items-center justify-center">Heatmap (image placeholder)</Card>
            <Card className="h-48 p-4">
              <h3 className="font-medium mb-2">Units</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between"><span>U-1</span><Badge variant="success">Available</Badge></div>
                <div className="flex items-center justify-between"><span>U-2</span><Badge variant="warning">Busy</Badge></div>
                <div className="flex items-center justify-between"><span>U-3</span><Badge variant="success">Available</Badge></div>
              </div>
            </Card>
            <Card className="h-48 p-4">
              <h3 className="font-medium mb-2">Alerts timeline</h3>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>10:32 SOS TG-106</li>
                <li>10:31 Fence TG-105</li>
                <li>10:30 Resolved TG-104</li>
              </ul>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="incidents" className="mt-4">
          <Card className="h-56 flex items-center justify-center">Incidents table (placeholder)</Card>
        </TabsContent>
        <TabsContent value="analytics" className="mt-4">
          <Card className="h-56 flex items-center justify-center">Analytics charts (placeholder)</Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


