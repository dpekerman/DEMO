import { CurrencyPipe } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatDialog } from "@angular/material/dialog";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatTableModule } from "@angular/material/table";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ActivatedRoute, Router } from "@angular/router";
import {
  EmployeeDialogComponent,
  EmployeeDialogData,
} from "./employee-dialog.component";
import { Employee } from "./employee.model";
import { EmployeeService } from "./employee.service";

@Component({
  selector: "app-employee-list",
  imports: [
    CurrencyPipe,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatTooltipModule,
  ],
  templateUrl: "./employee-list.component.html",
  styleUrl: "./employee-list.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeListComponent implements OnInit {
  private readonly service = inject(EmployeeService);
  private readonly dialog = inject(MatDialog);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly employees = signal<Employee[]>([]);
  protected readonly loading = signal(false);
  protected readonly managerId = signal<number | null>(null);
  protected readonly displayedColumns = [
    "name",
    "email",
    "department",
    "salary",
    "actions",
  ];

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get("managerId");
    this.managerId.set(id ? +id : null);
    this.loadEmployees();
  }

  protected loadEmployees(): void {
    this.loading.set(true);
    this.service.getEmployees("", this.managerId() ?? undefined).subscribe({
      next: (data) => this.employees.set(data),
      complete: () => this.loading.set(false),
      error: () => this.loading.set(false),
    });
  }

  protected openCreateDialog(): void {
    const dialogRef = this.dialog.open<
      EmployeeDialogComponent,
      EmployeeDialogData
    >(EmployeeDialogComponent, {
      data: { mode: "create", managerId: this.managerId() },
      width: "480px",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.service
          .createEmployee(result)
          .subscribe(() => this.loadEmployees());
      }
    });
  }

  protected openEditDialog(employee: Employee): void {
    const dialogRef = this.dialog.open<
      EmployeeDialogComponent,
      EmployeeDialogData
    >(EmployeeDialogComponent, {
      data: { mode: "edit", employee },
      width: "480px",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.service
          .updateEmployee(employee.id, result)
          .subscribe(() => this.loadEmployees());
      }
    });
  }

  protected openViewDialog(employee: Employee): void {
    this.dialog.open<EmployeeDialogComponent, EmployeeDialogData>(
      EmployeeDialogComponent,
      { data: { mode: "view", employee }, width: "480px" },
    );
  }

  protected deleteEmployee(employee: Employee): void {
    if (
      !confirm(`Delete employee "${employee.firstName} ${employee.lastName}"?`)
    )
      return;
    this.service
      .deleteEmployee(employee.id)
      .subscribe(() => this.loadEmployees());
  }

  protected goBack(): void {
    this.router.navigate(["/managers"]);
  }
}
