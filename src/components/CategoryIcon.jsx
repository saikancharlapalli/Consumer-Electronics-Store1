import React from 'react';
import {
  LayoutGrid,
  Smartphone,
  Camera,
  PenTool,
  Headphones,
  Laptop,
  Watch,
  Keyboard,
  Plane
} from 'lucide-react';

const ICON_MAP = {
  all: LayoutGrid,
  mobiles: Smartphone,
  security: Camera,
  pens: PenTool,
  audio: Headphones,
  laptops: Laptop,
  wearables: Watch,
  peripherals: Keyboard,
  drones: Plane
};

export default function CategoryIcon({ categoryId, className = 'w-4 h-4' }) {
  const Icon = ICON_MAP[categoryId] || LayoutGrid;
  return <Icon className={className} />;
}
