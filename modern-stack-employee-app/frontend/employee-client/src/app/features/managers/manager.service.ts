import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { CreateManager, Manager } from "./manager.model";

@Injectable({ providedIn: "root" })
export class ManagerService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = "http://localhost:5000/api/managers";

  getManagers(): Observable<Manager[]> {
    return this.http.get<Manager[]>(this.apiUrl);
  }

  getManager(id: number): Observable<Manager> {
    return this.http.get<Manager>(`${this.apiUrl}/${id}`);
  }

  createManager(manager: CreateManager): Observable<Manager> {
    return this.http.post<Manager>(this.apiUrl, manager);
  }

  updateManager(id: number, manager: CreateManager): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, manager);
  }

  deleteManager(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
