type CartoonArtProps = {
  kind: "forest" | "wind";
};

export default function CartoonArt({ kind }: CartoonArtProps) {
  if (kind === "forest") {
    return (
      <div className="glass relative flex min-h-48 items-end justify-center overflow-hidden rounded-3xl p-4">
        <div className="absolute left-6 top-6 h-16 w-16 rounded-full bg-white/25" />
        <div className="absolute right-8 top-10 h-10 w-10 rounded-full bg-blue-200/40" />
        <div className="mb-4 flex items-end gap-3">
          <Tree height="h-24" canopy="bg-emerald-300" />
          <Tree height="h-32" canopy="bg-emerald-400" />
          <Tree height="h-20" canopy="bg-teal-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="glass relative flex min-h-48 items-end justify-center overflow-hidden rounded-3xl p-4">
      <div className="absolute inset-x-0 bottom-0 h-16 rounded-t-[100%] bg-blue-400/40" />
      <div className="absolute left-8 top-8 h-12 w-20 rounded-full bg-white/30" />
      <Turbine />
      <Turbine tall />
    </div>
  );
}

function Tree({ height, canopy }: { height: string; canopy: string }) {
  return (
    <div className={`flex ${height} flex-col items-center justify-end`}>
      <div className={`h-12 w-12 rounded-full ${canopy} shadow-lg`} />
      <div className="-mt-2 h-10 w-3 rounded-full bg-amber-800" />
    </div>
  );
}

function Turbine({ tall = false }: { tall?: boolean }) {
  return (
    <div className={`relative mx-3 ${tall ? "h-32" : "h-24"} w-10`}>
      <div className="absolute bottom-0 left-1/2 h-full w-1.5 -translate-x-1/2 rounded-full bg-white" />
      <div className="absolute left-1/2 top-1 h-8 w-8 -translate-x-1/2 rounded-full border-[3px] border-white/90" />
    </div>
  );
}
