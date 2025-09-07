import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {
  provideRouter,
  UrlSerializer,
  withEnabledBlockingInitialNavigation,
  withHashLocation,
  withInMemoryScrolling,
  withRouterConfig,
  withViewTransitions
} from '@angular/router';

import { DropdownModule, SidebarModule } from '@coreui/angular';
import { IconSetService } from '@coreui/icons-angular';
import { routes } from './root.routes';
import { provideHttpClient } from '@angular/common/http';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { CommonModule } from '@angular/common';
import { isActivePipe } from '../core/ui/pipes/isActive.pipe';
import { havePipe } from '../core/ui/pipes/have.pipe';
import { LowerCaseUrlSerializer } from '../core/service/route.service/route.serializer';

export const appConfig: ApplicationConfig = {

  // providers: [
  //   provideRouter(routes, withRouterConfig({ onSameUrlNavigation: 'reload' })),
  //   { provide: UrlSerializer, useClass: LowerCaseUrlSerializer }
  // ]


  providers: [
    provideHttpClient(),
    // isActivePipe, havePipe,
    provideRouter(routes,
      withRouterConfig({
        onSameUrlNavigation: 'reload'
      }),
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled'
      }),
      withEnabledBlockingInitialNavigation(),
      withViewTransitions(),
      withHashLocation()
    ),
    { provide: UrlSerializer, useClass: LowerCaseUrlSerializer },
    importProvidersFrom(SidebarModule, DropdownModule, CommonModule),
    IconSetService,
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          prefix: 'p',
          darkModeSelector: 'system',
          cssLayer: false
        }
      }
    })
  ]
};
