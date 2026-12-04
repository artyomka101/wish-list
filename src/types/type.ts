export type WishStatus = 'planned' | 'completed';

export interface Wish {
    id: number,
    title: string,
    description: string,
    price: number,
    status: WishStatus
}

export type WishFormData = Omit<Wish, 'id'| 'status'>

export const wishes: Wish[] = [
    {
    id: 1,
    title: "Крутой комп",
    description: "самый топовый комп в мире",
    price: 70000,
    status: "planned"
  },
  {
    id: 2,
    title: "Крутой телефон",
    description: "самый топовый телефон в мире",
    price: 500000,
    status: "completed"
  },
  {
    id: 3,
    title: "Крутой телек",
    description: "самый топовый телек в мире",
    price: 50000,
    status: "completed"
  },
  {
    id: 4,
    title: "Крутой жираф",
    description: "самый топовый жираф в мире",
    price: 500,
    status: "planned"
  },
  {
    id: 5,
    title: "Крутой комп",
    description: "самый топовый комп в мире",
    price: 200000,
    status: "completed"
  },
]