// import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
// import { provideRouter } from '@angular/router';

// import { routes } from './app.routes';
// import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

// export const appConfig: ApplicationConfig = {
//   providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), provideClientHydration(withEventReplay())]
// };
import { provideHttpClient } from '@angular/common/http';

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { DEMANDE_SERVICE_TOKEN } from './features/private/services/interfaces/demande.interface.service';
import { DemandeMockService } from './features/private/services/demande.mock.service';
import { SECURITY_SERVICE_TOKEN } from './core/services/interfaces/security.interface.service';
import { SecurityMockService } from './core/services/security.service.mock';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    {
      provide:DEMANDE_SERVICE_TOKEN,
      useClass:DemandeMockService
    },
    {
      provide:SECURITY_SERVICE_TOKEN,
      useClass:SecurityMockService
    },
     provideHttpClient()
  ]
};
