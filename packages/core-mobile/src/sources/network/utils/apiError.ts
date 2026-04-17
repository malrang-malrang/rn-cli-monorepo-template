import type { DefaultApiResponse } from '../restapi/types';

type UnknownRecord = Record<string, unknown>;

function toRecord(value: unknown): UnknownRecord {
  if (typeof value === 'object' && value !== null) {
    return value as UnknownRecord;
  }

  return {};
}

export function toDefaultApiError(error: unknown): DefaultApiResponse<null> {
  const base = toRecord(error);
  const response = toRecord(base.response);
  const payload = toRecord(response.data);
  const nestedError = toRecord(payload.error);

  const status = Number(base.status ?? response.status ?? payload.status ?? 0) || 0;
  const errorCode = nestedError.errorCode ?? payload.code ?? base.code ?? 'UNKNOWN';
  const message = nestedError.message ?? payload.message ?? base.message ?? 'unknown_error';

  return {
    success: false,
    data: null,
    error: {
      errorCode: String(errorCode),
      message: String(message),
    },
    status,
  };
}

export function toDefaultErrorMessage(error: unknown, fallback = '문제가 발생했어요. 잠시 후 다시 시도해 주세요.'): string {
  const mapped = toDefaultApiError(error);
  return mapped.error.message || mapped.error.errorCode || fallback;
}

export function toDefaultErrorCode(error: unknown, fallback = 'UNKNOWN'): string {
  const mapped = toDefaultApiError(error);
  return mapped.error.errorCode || fallback;
}
