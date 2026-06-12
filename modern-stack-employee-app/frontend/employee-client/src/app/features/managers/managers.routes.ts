import { Routes } from "@angular/router";

export const managerRoutes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./managers-list.component").then((m) => m.ManagersListComponent),
  },
  {
    path: ":managerId/employees",
    loadComponent: () =>
      import("../employees/employee-list.component").then(
        (m) => m.EmployeeListComponent,
      ),
  },
];
