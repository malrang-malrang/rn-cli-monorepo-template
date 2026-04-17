function toVersionSegments(version: string): number[] {
  return version.split('.').map(segment => {
    const numeric = segment.match(/\d+/)?.[0] ?? '0';
    return Number.parseInt(numeric, 10) || 0;
  });
}

export function compareVersionStrings(left: string, right: string): number {
  const leftSegments = toVersionSegments(left);
  const rightSegments = toVersionSegments(right);
  const maxLength = Math.max(leftSegments.length, rightSegments.length);

  for (let index = 0; index < maxLength; index += 1) {
    const leftValue = leftSegments[index] ?? 0;
    const rightValue = rightSegments[index] ?? 0;

    if (leftValue > rightValue) {
      return 1;
    }

    if (leftValue < rightValue) {
      return -1;
    }
  }

  return 0;
}
