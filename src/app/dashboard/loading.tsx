export default function DashboardLoading() {
  return (
    <div className="animate-pulse space-y-10">
      <div>
        <div className="h-4 w-48 bg-bg-elevated rounded mb-3" />
        <div className="h-10 w-2/3 bg-bg-elevated rounded mb-2" />
        <div className="h-4 w-1/3 bg-bg-elevated rounded" />
      </div>
      <div className="h-24 bg-bg-elevated rounded-lg" />
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-bg-elevated rounded-lg" />
        ))}
      </div>
    </div>
  );
}