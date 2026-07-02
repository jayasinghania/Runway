export default function CsLoading() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-10 w-56 bg-bg-elevated rounded" />
      <div className="h-10 bg-bg-elevated rounded" />
      <div className="space-y-2">
        {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="h-20 bg-bg-elevated rounded-lg" />)}
      </div>
    </div>
  );
}