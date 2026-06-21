import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, {
  ...appConfig,  // keep your existing config
  providers: [
    ...(appConfig.providers || []),      // keep existing providers
    provideAnimations(),                 // required by date range picker
    importProvidersFrom(NgxDaterangepickerMd.forRoot()) // provide LocaleService
  ]
})
.catch(err => console.error(err));