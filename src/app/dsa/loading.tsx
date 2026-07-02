export default function DsaLoading() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-10 w-48 bg-bg-elevated rounded" />
      <div className="h-10 bg-bg-elevated rounded" />
      <div className="flex gap-2">
        {[1, 2, 3, 4].map((i) => <div key={i} className="h-7 w-16 bg-bg-elevated rounded" />)}
      </div>
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => <div key={i} className="h-24 bg-bg-elevated rounded-lg" />)}
      </div>
    </div>
  );
}