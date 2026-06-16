import type { EquipmentItem } from "@/lib/types";

interface EquipmentListProps {
  equipment: EquipmentItem[];
}

export function EquipmentList({ equipment }: EquipmentListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 w-full">
        {equipment.map((item) => (
          <div key={item.name} className="border-b border-black pb-1.5">
            <p className="text-tagline mb-2">{item.name}</p>
            <p className="text-medium">{item.description}</p>
          </div>
        ))}
    </div>
  );
}
