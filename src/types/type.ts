export type WishStatus = "planned" | "completed";

export interface Wish {
  id: number;
  title: string;
  description: string;
  price: number;
  status: WishStatus;
}

export type WishFormData = Omit<Wish, "id" | "status">;