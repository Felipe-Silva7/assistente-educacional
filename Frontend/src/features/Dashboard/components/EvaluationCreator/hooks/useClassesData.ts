import { useState, useEffect } from "react";
import type { ClassData } from "@/lib/api/types";
import { getClasses } from "@/lib/api/classes";

export const useClassesData = (
  token: string | null,
  schoolProfileId: string | null,
) => {
  const [classes, setClasses] = useState<ClassData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      if (!token || !schoolProfileId) {
        console.log("[Classes] ⚠️ Sem token ou schoolProfileId");
        setLoading(false);
        return;
      }

      try {
        console.log("[Classes] 📥 Buscando turmas para:", schoolProfileId);
        const classesData = await getClasses(token, schoolProfileId);
        // Filtrar turmas que contêm "Fundamental" apenas no nome
        const filteredClasses = classesData.filter(
          (cls) => !cls.name?.toLowerCase().includes("fundamental"),
        );
        console.log("[Classes] ✓ Turmas carregadas:", filteredClasses);
        setClasses(filteredClasses);
      } catch (err) {
        console.error("[Classes] ✗ Erro ao buscar turmas:", err);
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [token, schoolProfileId]);

  return { classes, loading };
};
