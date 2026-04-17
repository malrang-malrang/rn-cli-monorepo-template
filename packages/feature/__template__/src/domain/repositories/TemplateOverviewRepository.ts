import type { TemplateOverview } from '../entities/TemplateOverview';

export interface TemplateOverviewRepository {
  getOverview(): Promise<TemplateOverview>;
}
