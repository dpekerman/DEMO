export interface Manager {
  id: number;
  name: string;
  title: string;
  phone: string | null;
  address: string | null;
}

export type CreateManager = Omit<Manager, "id">;
