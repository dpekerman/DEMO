import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { Employee } from "./employee.model";

export type EmployeeDialogMode = "create" | "edit" | "view";

export interface EmployeeDialogData {
  mode: EmployeeDialogMode;
  employee?: Employee;
  managerId?: number | null;
}

@Component({
  selector: "app-employee-dialog",
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: "./employee-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<EmployeeDialogComponent>);
  protected readonly data = inject<EmployeeDialogData>(MAT_DIALOG_DATA);
  private readonly fb = inject(FormBuilder);

  protected readonly isView = this.data.mode === "view";

  protected readonly form = this.fb.nonNullable.group({
    firstName: [this.data.employee?.firstName ?? "", Validators.required],
    lastName: [this.data.employee?.lastName ?? "", Validators.required],
    email: [
      this.data.employee?.email ?? "",
      [Validators.required, Validators.email],
    ],
    department: [this.data.employee?.department ?? "", Validators.required],
    salary: [
      this.data.employee?.salary ?? 0,
      [Validators.required, Validators.min(1)],
    ],
  });

  constructor() {
    if (this.isView) this.form.disable();
  }

  protected get dialogTitle(): string {
    if (this.data.mode === "create") return "Add Employee";
    if (this.data.mode === "edit") return "Edit Employee";
    return "Employee Details";
  }

  protected save(): void {
    if (this.form.invalid) return;
    const managerId =
      this.data.employee?.managerId ?? this.data.managerId ?? null;
    this.dialogRef.close({ ...this.form.getRawValue(), managerId });
  }

  protected cancel(): void {
    this.dialogRef.close();
  }
}
