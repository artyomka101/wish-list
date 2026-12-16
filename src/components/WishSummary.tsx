import type { Wish } from "../types/type";
import styled from '@emotion/styled';

const SummaryBox = styled.section`
  background-color: #ffffff;
  border: 1px solid #e2e6f0;
  border-radius: 14px;
  padding: 16px 20px;
  box-shadow: 0 6px 20px rgba(22, 24, 34, 0.05);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
`;

const SummaryText = styled.p`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #161822;
`;

interface WishSummaryProps {
  wishes: Wish[];
}

export function WishSummary({ wishes }: WishSummaryProps) {
  const totalPrice = wishes.reduce((sum, wish) => sum + wish.price, 0);

  return (
    <SummaryBox>
      <SummaryText>Всего желаний: {wishes.length}</SummaryText>
      <SummaryText>Общая стоимость: {totalPrice} ₽</SummaryText>
    </SummaryBox>
  );
}
