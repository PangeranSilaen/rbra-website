'use client';

import React from 'react';
import Snowfall from 'react-snowfall';

export default function SnowfallComponent() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <Snowfall
        snowflakeCount={100}
        speed={[0.5, 1.5]}
        wind={[-1, 2]}
        radius={[0.5, 3]}
        opacity={[0.6, 1]}
      />
    </div>
  );
}
