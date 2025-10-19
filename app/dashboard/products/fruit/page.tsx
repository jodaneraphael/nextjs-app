import StatsCard from "@/components/StatsCard";

export default function Page() {
 
    return (
    
      <div className="grid grid-cols-3 gap-5">
        {/* <h2 className="text-sm font-bold">Fruits 🍎</h2> */}
        
        <StatsCard title="Users" value="1,024" />
        <StatsCard title="Orders" value="76" />
        <StatsCard title="Revenue" value="$12,340" />
        
      </div>
    );
  

}
