import type { WishStatus } from "../types/type";

export type WishStatusFilter = "all" | WishStatus;
export type SortOrder = "none" | "price-asc" | "price-desc";

interface WishFilterProps {
  statusFilter: WishStatusFilter;
  onStatusFilterChange: (filter: WishStatusFilter) => void;
  sortOrder: SortOrder;
  onSortOrderChange: (order: SortOrder) => void;
}

export function WishFilter({
  statusFilter,
  onStatusFilterChange,
  sortOrder,
  onSortOrderChange,
}: WishFilterProps) {
  return (
    <section>
      <div>
        <span>Статус: </span>
        <button
          type="button"
          onClick={() => onStatusFilterChange("all")}
          aria-pressed={statusFilter === "all"}
        >
          Все
        </button>
        <button
          type="button"
          onClick={() => onStatusFilterChange("planned")}
          aria-pressed={statusFilter === "planned"}
        >
          Хочу
        </button>
        <button
          type="button"
          onClick={() => onStatusFilterChange("completed")}
          aria-pressed={statusFilter === "completed"}
        >
          Сбылось
        </button>
      </div>

      <div>
        <label htmlFor="wish-sort">Сортировка по стоимости: </label>
        <select
          id="wish-sort"
          value={sortOrder}
          onChange={(e) => onSortOrderChange(e.target.value as SortOrder)}
        >
          <option value="none">По умолчанию</option>
          <option value="price-asc">Сначала дешёвые</option>
          <option value="price-desc">Сначала дорогие</option>
        </select>
      </div>
    </section>
  );
}
