import { registerPlugin } from '@capacitor/core';

const NativePrint = registerPlugin('NativePrint');

export function printDocument(jobName) {
  return NativePrint.print({ jobName });
}
