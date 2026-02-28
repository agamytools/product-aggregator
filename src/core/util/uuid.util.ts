import { uuidv7 } from 'uuidv7';

export class UuidUtil {
  static generateUuidV7(): string {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return,@typescript-eslint/no-unsafe-call
    return uuidv7();
  }
}
