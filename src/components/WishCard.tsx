import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import type { Wish } from "../types/type";

const Card = styled.article`
  background-color: #ffffff;
  border: 1px solid #e2e6f0;
  border-radius: 14px;
  padding: 20px;
  box-shadow: 0 6px 20px rgba(22, 24, 34, 0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(22, 24, 34, 0.08);
  }
`;

const Title = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #161822;
`;

const WishLink = styled(Link)`
  color: inherit;
  text-decoration: none;
  transition: color 0.15s ease;

  &:hover {
    color: #4f46e5;
  }
`;

const Price = styled.p`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #161822;
`;

const Status = styled.p<{ $completed?: boolean }>`
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: ${({ $completed }) => ($completed ? "#166534" : "#5c6278")};
`;

const ToggleButton = styled.button`
  align-self: flex-start;
  border: none;
  border-radius: 10px;
  padding: 9px 14px;
  background-color: #4f46e5;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    transform 0.05s ease;

  &:hover {
    background-color: #4338ca;
  }

  &:active {
    transform: scale(0.99);
  }
`;

interface WishCardProps {
  wish: Wish;
  onToggleStatus: (id: number) => void;
}

export function WishCard({ wish, onToggleStatus }: WishCardProps) {
  const isCompleted = wish.status === "completed";

  return (
    <Card>
      <Title>
        <WishLink to={`/wish/${wish.id}`}>{wish.title}</WishLink>
      </Title>

      <Price>Стоимость: {wish.price} ₽</Price>
      <Status>Статус: {isCompleted ? "Сбылось" : "Хочу"}</Status>

      <ToggleButton type="button" onClick={() => onToggleStatus(wish.id)}>
        {isCompleted ? "Вернуть в «Хочу»" : "Отметить как сбылось"}
      </ToggleButton>
    </Card>
  );
}

