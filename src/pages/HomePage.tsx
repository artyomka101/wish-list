import { useState } from "react";
import type { Wish } from "../types/type";
import { WishCard } from "../components/WishCard";
import {
  WishFilter,
  type WishStatusFilter,
  type SortOrder,
} from "../components/WishFilter";
import { WishSummary } from "../components/WishSummary";

interface HomePageProps {
  wishes: Wish[];
  onToggleStatus: (id: number) => void;
}

export function HomePage({ wishes, onToggleStatus }: HomePageProps) {
  const [statusFilter, setStatusFilter] = useState<WishStatusFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("none");

  const filteredWishes = wishes
    .filter((wish) => {
      if (statusFilter === "all") return true;
      return wish.status === statusFilter;
    })
    .sort((a, b) => {
      if (sortOrder === "price-asc") return a.price - b.price;
      if (sortOrder === "price-desc") return b.price - a.price;
      return 0;
    });

  return (
    <section>
      <h1>Список желаний</h1>
      <WishSummary wishes={filteredWishes} />
      <WishFilter
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
      />

      {filteredWishes.length === 0 ? (
        <p>Желаний по выбранному фильтру пока нет.</p>
      ) : (
        <div>
          {filteredWishes.map((wish) => (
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
