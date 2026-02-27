import { validate, ValidationError } from 'class-validator';
import { I18nContext } from 'nestjs-i18n';
import { ValidationAppException } from '@app/http/exception/validation-app.exception';
import { ValidationErrorDto } from '@app/http/dto/validation-error.dto';

export class ClassValidatorUtil {
  static async validate(data: object): Promise<void> {
    const validationErrors = await validate(data, {
      whitelist: true,
      // Transformation must be done before calling this util (same as ValidationPipe behavior)
      stopAtFirstError: false,
      validationError: { target: false, value: false },
    });

    if (validationErrors.length === 0) {
      return;
    }

    const errors = ClassValidatorUtil.buildValidationErrors(validationErrors);
    throw new ValidationAppException({ errors });
  }

  static buildValidationErrors(validationErrors: ValidationError[]): ValidationErrorDto[] {
    const i18n = I18nContext.current();
    const lang = i18n?.lang || 'ar';
    const errorMap = new Map<string, string[]>();

    const buildPath = (parentPath: string, prop?: string): string => {
      if (!prop) return parentPath;
      const isIndex = /^\d+$/.test(prop);
      if (!parentPath) {
        return isIndex ? `[${prop}]` : prop;
      }
      return isIndex ? `${parentPath}[${prop}]` : `${parentPath}.${prop}`;
    };

    const pushMessage = (path: string, message: string) => {
      if (!errorMap.has(path)) {
        errorMap.set(path, []);
      }
      errorMap.get(path)?.push(message);
    };

    const translateMessage = (rawMessage: string, path: string): string => {
      const msgParts = rawMessage.split('|');
      if (!i18n || msgParts.length === 0) {
        return rawMessage;
      }
      if (msgParts.length === 1) {
        return i18n.translate(msgParts[0], { lang });
      }
      const args = JSON.parse(msgParts[1]);
      if (!Object.prototype.hasOwnProperty.call(args, 'property')) {
        args.property = path;
      }
      return i18n.translate(msgParts[0], { lang, args });
    };

    const parseErrors = (error: ValidationError, parentPath = '') => {
      const currentPath = buildPath(parentPath, error.property);

      if (error.children && error.children.length > 0) {
        for (const child of error.children) {
          parseErrors(child, currentPath);
        }
      }

      const constraints = Object.values(error.constraints || {});
      for (const constraint of constraints) {
        try {
          const parsed = JSON.parse(constraint);
          const message = !parsed && typeof parsed !== 'object' ? constraint : parsed;
          pushMessage(currentPath, message as string);
        } catch {
          pushMessage(currentPath, translateMessage(constraint, currentPath));
        }
      }
    };

    validationErrors.forEach((error) => parseErrors(error));

    return Array.from(errorMap).map(([key, messages]) => ({
      key,
      message: messages.join(', '),
    }));
  }
}
