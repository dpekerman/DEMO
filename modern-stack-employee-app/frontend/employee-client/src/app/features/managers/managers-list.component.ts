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
import { Router } from "@angular/router";
import {
  ManagerDialogComponent,
  ManagerDialogData,
} from "./manager-dialog.component";
import { Manager } from "./manager.model";
import { ManagerService } from "./manager.service";

@Component({
  selector: "app-managers-list",
  imports: [
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatTooltipModule,
  ],
  templateUrl: "./managers-list.component.html",
  styleUrl: "./managers-list.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManagersListComponent implements OnInit {
  private readonly service = inject(ManagerService);
  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);

  protected readonly managers = signal<Manager[]>([]);
  protected readonly loading = signal(false);
  protected readonly displayedColumns = [
    "name",
    "title",
    "phone",
    "address",
    "actions",
  ];

  ngOnInit(): void {
    this.loadManagers();
  }

  protected loadManagers(): void {
    this.loading.set(true);
    this.service.getManagers().subscribe({
      next: (data) => this.managers.set(data),
      complete: () => this.loading.set(false),
      error: () => this.loading.set(false),
    });
  }

  protected openCreateDialog(): void {
    const dialogRef = this.dialog.open<
      ManagerDialogComponent,
      ManagerDialogData
    >(ManagerDialogComponent, { data: { mode: "create" }, width: "480px" });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.service.createManager(result).subscribe(() => this.loadManagers());
      }
    });
  }

  protected openEditDialog(manager: Manager): void {
    const dialogRef = this.dialog.open<
      ManagerDialogComponent,
      ManagerDialogData
    >(ManagerDialogComponent, {
      data: { mode: "edit", manager },
      width: "480px",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.service
          .updateManager(manager.id, result)
          .subscribe(() => this.loadManagers());
      }
    });
  }

  protected openViewDialog(manager: Manager): void {
    this.dialog.open<ManagerDialogComponent, ManagerDialogData>(
      ManagerDialogComponent,
      { data: { mode: "view", manager }, width: "480px" },
    );
  }

  protected deleteManager(manager: Manager): void {
    if (!confirm(`Delete manager "${manager.name}"?`)) return;
    this.service.deleteManager(manager.id).subscribe(() => this.loadManagers());
  }

  protected navigateToEmployees(manager: Manager): void {
    this.router.navigate(["/managers", manager.id, "employees"]);
  }
}
