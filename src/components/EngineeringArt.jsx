import React from 'react';
import { CircuitBoard, CodeXml, Layers3 } from 'lucide-react';

export default function EngineeringArt() {
  return (
    <div className="engineering-art" aria-hidden="true">
      <div className="engineering-stack">
        <div className="engineering-layer"><CircuitBoard /></div>
        <div className="engineering-layer"><Layers3 /></div>
        <div className="engineering-layer"><CodeXml /></div>
      </div>
    </div>
  );
}
