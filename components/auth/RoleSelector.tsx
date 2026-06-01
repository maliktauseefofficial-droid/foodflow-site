"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, ChefHat, Hotel, Shield } from "lucide-react";

const roles = [
  { id: "owner", label: "Restaurant Owner", icon: LayoutDashboard, color: "#fbbf24" },
  { id: "kitchen", label: "Kitchen Staff", icon: ChefHat, color: "#f43f5e" },
  { id: "hotel", label: "Hotel Partner", icon: Hotel, color: "#10b981" },
  { id: "admin", label: "FoodFlow Admin", icon: Shield, color: "#a78bfa" },
];

interface RoleSelectorProps {
  value: string;
  onChange: (role: string) => void;
}

export default function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <div>
      <label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">
        Access Role
      </label>
      <div className="grid grid-cols-2 gap-2">
        {roles.map((role) => {
          const Icon = role.icon;
          const isActive = value === role.id;
          return (
            <motion.button
              key={role.id}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onChange(role.id)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 border cursor-pointer ${
                isActive
                  ? "border-amber-400/40 bg-amber-400/10 text-amber-300"
                  : "border-white/[0.08] text-white/40 hover:text-white/60 hover:bg-white/5"
              }`}
            >
              <Icon className="w-3.5 h-3.5" style={isActive ? { color: role.color } : {}} />
              <span className="truncate">{role.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
