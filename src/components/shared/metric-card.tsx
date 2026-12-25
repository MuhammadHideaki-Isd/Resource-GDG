import React from "react";
import { HelpCircle } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  subtext?: string;
  badge?: string;
  icon?: React.ReactNode;
  accent?: "default" | "emerald" | "amber" | "sky";
  tooltip?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  unit,
  subtext,
  badge,
  icon,
  accent = "default",
  tooltip
}) => {
  const accentTheme = {
    default: {
      border: "border-zinc-200/70",
      bgHover: "hover:border-zinc-300",
      iconBg: "bg-zinc-100 text-zinc-700",
      badgeColor: "bg-zinc-100 text-zinc-700 font-medium"
    },
    emerald: {
      border: "border-emerald-200/60",
      bgHover: "hover:border-emerald-300",
      iconBg: "bg-emerald-50 text-emerald-800",
      badgeColor: "bg-emerald-50 text-emerald-800 font-medium"
    },
    amber: {
      border: "border-amber-200/60",
      bgHover: "hover:border-amber-300",
      iconBg: "bg-amber-50 text-amber-800",
      badgeColor: "bg-amber-50 text-amber-800 font-medium"
    },
    sky: {
      border: "border-sky-200/60",
      bgHover: "hover:border-sky-300",
      iconBg: "bg-sky-50 text-sky-800",
      badgeColor: "bg-sky-50 text-sky-800 font-medium"
    }
  }[accent];

  return (
    <div
      className={`group p-4 sm:p-5 rounded-2xl border bg-white shadow-2xs hover:shadow-xs transition-all duration-200 ${accentTheme.border} ${accentTheme.bgHover}`}
    >
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {label}
          </span>
          {tooltip && (
            <div className="relative group/tooltip cursor-help">
              <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-500 transition-colors" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 hidden group-hover/tooltip:block z-30 w-48 p-2 bg-zinc-900 text-white text-[11px] rounded-lg shadow-lg pointer-events-none text-center">
                {tooltip}
              </div>
            </div>
          )}
        </div>
        {icon && (
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${accentTheme.iconBg}`}>
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          {value}
        </span>
        {unit && <span className="text-xs text-slate-400 font-normal">{unit}</span>}
      </div>

      {(subtext || badge) && (
        <div className="mt-2.5 pt-2 border-t border-zinc-100 flex items-center justify-between text-xs text-slate-400">
          {subtext && <span className="text-[11px] font-normal truncate">{subtext}</span>}
          {badge && (
            <span className={`px-2 py-0.2 rounded text-[10px] tracking-wide shrink-0 ${accentTheme.badgeColor}`}>
              {badge}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
