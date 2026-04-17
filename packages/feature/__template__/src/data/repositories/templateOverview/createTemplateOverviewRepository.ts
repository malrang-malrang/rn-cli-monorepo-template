import type { TemplateOverview } from '../../../domain/entities/TemplateOverview';
import type { TemplateOverviewRepository } from '../../../domain/repositories/TemplateOverviewRepository';

const overview: TemplateOverview = {
  moduleName: 'Template',
  description:
    'Auth feature structure를 참고한 템플릿 패키지입니다. data, domain, presentation 경계를 함수형 스타일로 분리합니다.',
  layers: ['presentation', 'domain', 'data'],
  packageNotes: [
    'Feature 별로 package 단위로 분리할 수 있습니다.',
    'DTO, Repository, UseCase, UI 경계를 명확히 유지합니다.',
    '앱 셸은 concrete repository와 use case 조합만 주입합니다.',
  ],
};

export function createTemplateOverviewRepository(): TemplateOverviewRepository {
  return {
    async getOverview(): Promise<TemplateOverview> {
      return overview;
    },
  };
}
