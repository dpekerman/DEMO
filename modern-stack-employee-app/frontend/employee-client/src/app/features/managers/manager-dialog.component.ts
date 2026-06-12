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
import { Manager } from "./manager.model";

export type ManagerDialogMode = "create" | "edit" | "view";

export interface ManagerDialogData {
  mode: ManagerDialogMode;
  manager?: Manager;
}

@Component({
  selector: "app-manager-dialog",
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: "./manager-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManagerDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<ManagerDialogComponent>);
  protected readonly data = inject<ManagerDialogData>(MAT_DIALOG_DATA);
  private readonly fb = inject(FormBuilder);

  protected readonly isView = this.data.mode === "view";

  protected readonly form = this.fb.nonNullable.group({
    name: [this.data.manager?.name ?? "", Validators.required],
    title: [this.data.manager?.title ?? "", Validators.required],
    phone: [this.data.manager?.phone ?? ""],
    address: [this.data.manager?.address ?? ""],
  });

  constructor() {
    if (this.isView) this.form.disable();
  }

  protected get dialogTitle(): string {
    if (this.data.mode === "create") return "Add Manager";
    if (this.data.mode === "edit") return "Edit Manager";
    return "Manager Details";
  }

  protected save(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.getRawValue());
  }

  protected cancel(): void {
    this.dialogRef.close();
  }
}
