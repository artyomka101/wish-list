import type { Wish } from "../types/type";
import { WishCard } from "../components/WishCard";
import { WishSummary } from "../components/WishSummary";

interface CompletedPageProps {
  wishes: Wish[];
  onToggleStatus: (id: number) => void;
}

export function CompletedPage({ wishes, onToggleStatus }: CompletedPageProps) {
  const completedWishes = wishes.filter((wish) => wish.status === "completed");

  return (
    <section>
      <h1>Исполненные желания</h1>
      <WishSummary wishes={completedWishes} />

      {completedWishes.length === 0 ? (
        <p>Пока ни одно желание не исполнено.</p>
      ) : (
        <div>
          {completedWishes.map((wish) => (
            <WishCard
              key={wish.id}
              wish={wish}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </div>
      )}
    </section>
  );
}
