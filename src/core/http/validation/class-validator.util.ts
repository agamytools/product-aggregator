import { ValidationError } from '@nestjs/common';
import { ValidationErrorDto } from '../dto/validation-error.dto';

function buildPath(parentPath: string, prop?: string): string {
  if (!prop) return parentPath;
  const isIndex = /^\d+$/.test(prop);
  if (!parentPath) return isIndex ? `[${prop}]` : prop;
  return isIndex ? `${parentPath}[${prop}]` : `${parentPath}.${prop}`;
}

function parseConstraint(constraint: string): string {
  try {
    const parsed: unknown = JSON.parse(constraint);
    return typeof parsed === 'string' ? parsed : constraint;
  } catch {
    return constraint;
  }
}

function parseError(
  error: ValidationError,
  errorMap: Map<string, string[]>,
  parentPath = '',
): void {
  const currentPath = buildPath(parentPath, error.property);

  if (Array.isArray(error.children) && error.children.length > 0) {
    for (const child of error.children) {
      parseError(child, errorMap, currentPath);
    }
  }

  const constraints = Object.values(error.constraints ?? {});
  for (const constraint of constraints) {
    const message = parseConstraint(constraint);
    if (!errorMap.has(currentPath)) errorMap.set(currentPath, []);
    errorMap.get(currentPath)!.push(message);
  }
}

export function buildValidationErrors(
  validationErrors: ValidationError[],
): ValidationErrorDto[] {
  const errorMap = new Map<string, string[]>();
  for (const error of validationErrors) {
    parseError(error, errorMap);
  }
  return Array.from(errorMap).map(([key, messages]) => ({
    key,
    message: messages.join(', '),
  }));
}
