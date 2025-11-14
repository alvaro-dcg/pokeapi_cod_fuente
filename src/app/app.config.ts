import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = { // Realiza la configuracion global del proyecto
  providers: [
    provideBrowserGlobalErrorListeners(), // Maneja errores globales
    provideHttpClient(), // Sirve para hacer peticiones http (this.http.get(...))
    provideZoneChangeDetection({ eventCoalescing: true }), // Optimiza deteccion de cambios en angular
    //provideRouter(routes) registra el sistema de rutas de app.routes.ts
    //withComponentInputBuilding sirve para acceder facilmente a los @input
    provideRouter(routes, withComponentInputBinding())
  ]
};