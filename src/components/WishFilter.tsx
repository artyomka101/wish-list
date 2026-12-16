import type { WishStatus } from "../types/type";
import styled from "@emotion/styled";

export type WishStatusFilter = "all" | WishStatus;
export type SortOrder = "none" | "price-asc" | "price-desc";

const Toolbar = styled.section`
  background-color: #ffffff;
  border: 1px solid #e2e6f0;
  border-radius: 14px;
  padding: 16px 20px;
  box-shadow: 0 6px 20px rgba(22, 24, 34, 0.05);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
`;

const Group = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

const LabelText = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #3a3f4a;
`;

const SortLabel = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #3a3f4a;
`;

const FilterButton = styled.button<{ $active?: boolean }>`
  border: 1px solid ${({ $active }) => ($active ? "#4f46e5" : "#e2e6f0")};
  background-color: ${({ $active }) => ($active ? "#4f46e5" : "#ffffff")};
  color: ${({ $active }) => ($active ? "#ffffff" : "#5c6278")};
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #4f46e5;
    color: ${({ $active }) => ($active ? "#ffffff" : "#4f46e5")};
  }
`;

const SortSelect = styled.select`
  border: 1px solid #d0d5dd;
  background-color: #ffffff;
  color: #161822;
  padding: 7px 12px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
  }
`;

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
    <Toolbar>
      <Group>
        <LabelText>Статус: </LabelText>
        <FilterButton
          type="button"
          onClick={() => onStatusFilterChange("all")}
          aria-pressed={statusFilter === "all"}
        >
          Все
        </FilterButton>
        <FilterButton
          type="button"
          onClick={() => onStatusFilterChange("planned")}
          aria-pressed={statusFilter === "planned"}
        >
          Хочу
        </FilterButton>
        <FilterButton
          type="button"
          onClick={() => onStatusFilterChange("completed")}
          aria-pressed={statusFilter === "completed"}
        >
          Сбылось
        </FilterButton>
      </Group>

      <Group>
        <SortLabel htmlFor="wish-sort">Сортировка по стоимости: </SortLabel>
        <SortSelect
          id="wish-sort"
          value={sortOrder}
          onChange={(e) => onSortOrderChange(e.target.value as SortOrder)}
        >
          <option value="none">По умолчанию</option>
          <option value="price-asc">Сначала дешёвые</option>
          <option value="price-desc">Сначала дорогие</option>
        </SortSelect>
      </Group>
    </Toolbar>
  );
}
