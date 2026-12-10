import React from 'react';
import type { AppointmentType } from '@/types';

interface AppointmentCardProps {
  appointment: AppointmentType;
  onClick?: () => void; // <-- callback for selecting appointment
  isSelected?: boolean;  // <-- optional, to highlight the selected one
}

export const AppointmentMiniatureCard: React.FC<AppointmentCardProps> = ({ appointment, onClick, isSelected }) => {
  // patientId is the populated patient on the doctor's queue, but may be a bare id.
  const patient = typeof appointment.patientId === 'object' ? appointment.patientId : null;
  const initials = patient
    ? `${patient.firstName?.[0] ?? ''}${patient.lastName?.[0] ?? ''}`.toUpperCase()
    : 'P';

  return (
    <div
      onClick={onClick}
      className={`
        w-full flex items-center gap-2.5 p-2.5 rounded-xl border transition-all duration-200 cursor-pointer text-xs font-semibold
        ${
          isSelected
            ? "bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-200"
            : "bg-teal-50/60 text-slate-800 border-teal-100 hover:bg-teal-100/70 hover:border-teal-200"
        }
      `}
    >
      {/* Appointment Number Badge */}
      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-extrabold text-[10px] flex-shrink-0 ${
        isSelected ? "bg-white text-blue-700" : "bg-teal-200 text-teal-900"
      }`}>
        #{appointment.number}
      </span>

      {/* Avatar */}
      <div className="w-7 h-7 rounded-full bg-teal-100 flex items-center justify-center overflow-hidden ring-1 ring-black/5 flex-shrink-0">
        {patient?.avatarUrl ? (
          <img
            src={patient.avatarUrl}
            alt="Patient Avatar"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="font-bold text-[10px] text-teal-800">{initials}</span>
        )}
      </div>

      {/* Name */}
      <span className="truncate font-semibold flex-1">
        {patient?.firstName} {patient?.lastName}
      </span>
    </div>
  );
};
