import type { Wish } from "../types/type";

interface WishSummaryProps {
  wishes: Wish[];
}

export function WishSummary({ wishes }: WishSummaryProps) {
  const totalPrice = wishes.reduce((sum, wish) => sum + wish.price, 0);

  return (
    <section>
      <p>Всего желаний: {wishes.length}</p>
      <p>Общая стоимость: {totalPrice} ₽</p>
    </section>
  );
}
