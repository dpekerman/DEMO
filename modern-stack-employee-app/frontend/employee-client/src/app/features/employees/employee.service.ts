import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { CreateEmployee, Employee } from "./employee.model";

@Injectable({ providedIn: "root" })
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = "http://localhost:5000/api/employees";

  getEmployees(search = "", managerId?: number): Observable<Employee[]> {
    let url = `${this.apiUrl}?search=${encodeURIComponent(search)}`;
    if (managerId != null) url += `&managerId=${managerId}`;
    return this.http.get<Employee[]>(url);
  }

  getEmployee(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  createEmployee(employee: CreateEmployee): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  updateEmployee(id: number, employee: CreateEmployee): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
