import React from "react";
import { EvidenceStatus } from "../../types/resource";
import { CheckCircle2, AlertCircle, HelpCircle } from "lucide-react";

interface EvidenceStatusRowProps {
  label: string;
  status: EvidenceStatus;
}

export const EvidenceStatusBadge: React.FC<EvidenceStatusRowProps> = ({ label, status }) => {
  const config = {
    document_available: {
      icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />,
      text: "Ada Dokumen/Uji",
      textColor: "text-emerald-700"
    },
    reported: {
      icon: <AlertCircle className="w-3.5 h-3.5 text-amber-600" />,
      text: "Laporan Mandiri",
      textColor: "text-amber-700"
    },
    unknown: {
      icon: <HelpCircle className="w-3.5 h-3.5 text-zinc-400" />,
      text: "Belum Diverifikasi",
      textColor: "text-zinc-500"
    }
  }[status];

  return (
    <div className="flex items-center justify-between text-xs py-1 border-b border-zinc-100 last:border-0">
      <span className="text-zinc-600">{label}</span>
      <div className="flex items-center gap-1.5 font-medium">
        {config.icon}
        <span className={config.textColor}>{config.text}</span>
      </div>
    </div>
  );
};
