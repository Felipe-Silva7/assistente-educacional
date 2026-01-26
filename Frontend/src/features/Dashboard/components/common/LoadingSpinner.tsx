/**
 * Componente LoadingSpinner - Spinner de carregamento reutilizável
 */

import React from "react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: string;
  text?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "md",
  color = "#1967d2",
  text,
}) => {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className="flex items-center justify-center gap-3">
      <div
        className={`${sizeClasses[size]} rounded-full animate-spin`}
        style={{
          borderWidth: "3px",
          borderColor: `${color}20`,
          borderTopColor: color,
        }}
      />
      {text && <span className="text-(--text-secondary)">{text}</span>}
    </div>
  );
};
