/**
 * Componente IconButton - Botão com ícone reutilizável
 */

import React from "react";
import { LucideIcon } from "lucide-react";

interface IconButtonProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  label,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
}) => {
  const variantClasses = {
    primary: "bg-blue-50 text-blue-700 hover:bg-blue-100",
    secondary: "bg-gray-50 text-gray-700 hover:bg-gray-100",
    danger: "bg-red-50 text-red-700 hover:bg-red-100",
    success: "bg-green-50 text-green-700 hover:bg-green-100",
  };

  const sizeClasses = {
    sm: "p-1 w-8 h-8",
    md: "p-2 w-10 h-10",
    lg: "p-3 w-12 h-12",
  };

  const iconSize = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={label}
      className={`flex items-center justify-center rounded-lg transition ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      <Icon className={iconSize[size]} />
    </button>
  );
};
