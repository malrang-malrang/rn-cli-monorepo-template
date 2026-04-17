import type { TemplateOverview } from '../entities/TemplateOverview';
import type { TemplateOverviewRepository } from '../repositories/TemplateOverviewRepository';

export interface GetTemplateOverviewDependencies {
  templateOverviewRepository: TemplateOverviewRepository;
}

export function createGetTemplateOverviewUseCase(
  dependencies: GetTemplateOverviewDependencies,
) {
  return async function getTemplateOverview(): Promise<TemplateOverview> {
    return dependencies.templateOverviewRepository.getOverview();
  };
}
