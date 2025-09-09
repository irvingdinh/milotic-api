import { Module } from '@nestjs/common';

import { modules, moduleServices } from './modules';
import { services } from './services';

@Module({
  imports: [...modules],
  providers: [...moduleServices, ...services],
  exports: [...services],
})
export class CoreModule {}
