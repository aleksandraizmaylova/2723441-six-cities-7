import { ContainerModule } from 'inversify';
import { Component } from '../shared/types/index.js';
import { Config, RestConfig, RestSchema } from '../shared/libs/config/index.js';
import { CLIApplication } from './cli-application.js';
import { Logger, PinoLogger } from '../shared/libs/logger/index.js';

export function createCLIApplicationContainer() {
  return new ContainerModule((options) => {
    options.bind<CLIApplication>(Component.CLIApplication).to(CLIApplication).inSingletonScope();
    options.bind<Config<RestSchema>>(Component.Config).to(RestConfig).inSingletonScope();
    options.bind<Logger>(Component.Logger).to(PinoLogger).inSingletonScope();
  });
}
