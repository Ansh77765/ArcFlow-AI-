"use client";

import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

type DataPoint = { name: string; amount: number };

const COLORS = ["#7C3AED", "#3B82F6", "#22D3EE", "#10B981", "#F59E0B"];

export function VendorChart({ data }: { data: DataPoint[] }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="h-64 shimmer rounded-xl" />;

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={95}
          paddingAngle={3}
          animationDuration={1200}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="transparent" />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "rgba(9,9,11,0.95)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12,
            fontSize: 12,
          }}
          formatter={(value) => [
            `$${Number(value ?? 0).toLocaleString()}`,
            "Amount",
          ]}
        />
        <Legend
          wrapperStyle={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
