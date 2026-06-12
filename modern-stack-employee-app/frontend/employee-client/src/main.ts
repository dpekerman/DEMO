import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { bootstrapApplication } from "@angular/platform-browser";
import { provideAnimationsAsync } from "@angular/platform-browser/animations/async";
import { provideRouter, Routes } from "@angular/router";
import { AppComponent } from "./app/app.component";
import { apiErrorInterceptor } from "./app/core/interceptors/api-error.interceptor";
import { managerRoutes } from "./app/features/managers/managers.routes";

const routes: Routes = [
  { path: "", redirectTo: "managers", pathMatch: "full" },
  { path: "managers", children: managerRoutes },
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([apiErrorInterceptor])),
  ],
});
