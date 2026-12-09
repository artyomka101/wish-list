import { useParams, Link } from "react-router-dom";
import type { Wish } from "../types/type";

interface WishPageProps {
  wishes: Wish[];
  onToggleStatus: (id: number) => void;
}

export function WishPage({ wishes, onToggleStatus }: WishPageProps) {
  const { id } = useParams();
  const wish = wishes.find((item) => item.id === Number(id));

  if (!wish) {
    return (
      <section>
        <h1>Желание не найдено</h1>
        <Link to="/">← Вернуться к списку</Link>
      </section>
    );
  }

  const isCompleted = wish.status === "completed";

  return (
    <article>
      <Link to="/">← Назад к списку</Link>
      <h1>{wish.title}</h1>
      <p>{wish.description || "Описание не указано."}</p>
      <p>Стоимость: {wish.price} ₽</p>
      <p>Статус: {isCompleted ? "Сбылось" : "Хочу"}</p>

      <button type="button" onClick={() => onToggleStatus(wish.id)}>
        {isCompleted ? "Вернуть в «Хочу»" : "Отметить как сбылось"}
      </button>
    </article>
  );
}
