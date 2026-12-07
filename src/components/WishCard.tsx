import { Link } from "react-router-dom";
import type { Wish } from "../types/type";

interface WishCardProps {
  wish: Wish;
  onToggleStatus: (id: number) => void;
}

export function WishCard({ wish, onToggleStatus }: WishCardProps) {
  const isCompleted = wish.status === "completed";

  return (
    <article>
      <h3>
        <Link to={`/wish/${wish.id}`}>{wish.title}</Link>
      </h3>

      <p>Стоимость: {wish.price} ₽</p>
      <p>Статус: {isCompleted ? "Сбылось" : "Хочу"}</p>

      <button type="button" onClick={() => onToggleStatus(wish.id)}>
        {isCompleted ? "Вернуть в «Хочу»" : "Отметить как сбылось"}
      </button>
    </article>
  );
}
