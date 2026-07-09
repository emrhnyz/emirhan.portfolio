import { embeddedProto } from "./embedded-proto";
import type { Project } from "./types";

/**
 * Yeni proje eklemek için:
 * 1. content/projects/ altında yeni bir dosya oluştur (ör. my-project.ts)
 * 2. Aşağıdaki projects dizisine import et ve ekle
 * 3. Görselleri public/projeler/ altına koy
 * 4. Kod dosyası varsa public/codes/ altına koy
 */
export const projects: Project[] = [embeddedProto];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
