import { useNavigate } from "react-router-dom";
import type { WishFormData } from "../types/type";
import { WishForm } from "../components/WishForm";

interface AddWishPageProps {
  onAddWish: (data: WishFormData) => void;
}

export function AddWishPage({ onAddWish }: AddWishPageProps) {
  const navigate = useNavigate();

  const handleAdd = (data: WishFormData) => {
    onAddWish(data);
    navigate("/");
  };

  return (
    <section>
      <h1>Добавить новое желание</h1>
      <WishForm onAddWish={handleAdd} />
    </section>
  );
}
