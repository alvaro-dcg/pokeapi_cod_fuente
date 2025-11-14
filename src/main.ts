import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig) //Usa la configuracion de app.config.ts
  .catch((err) => console.error(err));
