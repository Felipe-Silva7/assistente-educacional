/**
 * Componente LessonHeader - Cabeçalho da aula gerada
 */

import React from "react";
import type { GeneratedLesson } from "../types";
import { BookOpen, Clock, Users } from "lucide-react";

interface LessonHeaderProps {
  lesson: GeneratedLesson;
}

export function LessonHeader({ lesson }: LessonHeaderProps) {
  return (
    <div
      className="p-6 rounded-xl mb-6"
      style={{ backgroundColor: "var(--bg-accent)" }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2
            className="text-3xl font-bold mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            {lesson.title || "Plano de Aula"}
          </h2>
          <p style={{ color: "var(--text-tertiary)" }}>{lesson.topic}</p>
        </div>
        <BookOpen
          className="w-12 h-12 opacity-10"
          style={{ color: "var(--primary-color)" }}
        />
      </div>

      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="flex items-center gap-2">
          <Clock
            className="w-4 h-4"
            style={{ color: "var(--primary-color)" }}
          />
          <span style={{ color: "var(--text-secondary)" }}>
            {lesson.duration} minutos
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Users
            className="w-4 h-4"
            style={{ color: "var(--primary-color)" }}
          />
          <span style={{ color: "var(--text-secondary)" }}>
            {lesson.studentsCount} alunos
          </span>
        </div>
        <div
          className="px-3 py-1 rounded-full text-sm font-medium"
          style={{
            backgroundColor: "var(--primary-color)",
            color: "white",
          }}
        >
          {lesson.difficulty}
        </div>
      </div>
    </div>
  );
}
