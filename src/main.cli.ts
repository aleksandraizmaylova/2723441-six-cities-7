#!/usr/bin/env node
import 'reflect-metadata';
import { CLIApplication, GenerateCommand, HelpCommand, ImportCommand, VersionCommand } from './cli/index.js';
import { Container } from 'inversify';
import { createCLIApplicationContainer } from './cli/cli.container.js';
import { Component } from './shared/types/index.js';
import { Config, RestSchema } from './shared/libs/config/index.js';

function bootstrap() {
  const appContainer = new Container();
  appContainer.load(createCLIApplicationContainer());

  const config = appContainer.get<Config<RestSchema>>(Component.Config);
  const cliApplication = appContainer.get<CLIApplication>(Component.CLIApplication);

  cliApplication.registerCommands([
    new HelpCommand(),
    new VersionCommand(),
    new ImportCommand(config),
    new GenerateCommand(),
  ]);

  cliApplication.processCommand(process.argv);
}

bootstrap();
