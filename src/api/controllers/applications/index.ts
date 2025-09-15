import { askControllers } from './ask';
import { rewriteControllers } from './rewrite';

export const applicationsControllers = [
  ...askControllers,
  ...rewriteControllers,
];
