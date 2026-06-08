import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const EquipmentList = ({ equipment }) => {
  if (!equipment) return null;

  const items = equipment.split(',').map(item => item.trim()).filter(Boolean);

  if (items.length === 0) return null;

  return (
    <div className="space-y-2">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <span className="text-sm">{item}</span>
        </div>
      ))}
    </div>
  );
};

export default EquipmentList;