import { useState, type SubmitEvent } from "react";
import type { WishFormData } from "../types/type";
import styled from '@emotion/styled';

const FormCard = styled.form`
  width: 100%;
  max-width: 1600px;
  padding: 28px 24px;
  background-color: #ffffff;
  border: 1px solid #e2e6f0;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(17, 19, 24, 0.04);
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 20px;
  font-weight: 500;
  color: #3a3f4a;
`;

const Input = styled.input<{ $hasError?: boolean }>`
  display: block;
  width: 100%;
  height: 42px;
  padding: 0 12px;
  font-size: 14px;
  color: ${({ $hasError }) => ($hasError ? '#d93025' : '#111318')};
  background-color: #ffffff;
  border: 1px solid ${({ $hasError }) => ($hasError ? '#f28b82' : '#d0d5dd')};
  border-radius: 8px;
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &::placeholder {
    color: #9aa0a6;
  }

  &:focus {
    border-color: ${({ $hasError }) => ($hasError ? '#d93025' : '#4f46e5')};
    box-shadow: 0 0 0 3px
      ${({ $hasError }) =>
        $hasError ? 'rgba(217, 48, 37, 0.12)' : 'rgba(79, 70, 229, 0.15)'};
  }
`;

const Textarea = styled.textarea`
  display: block;
  width: 100%;
  min-height: 96px;
  padding: 10px 12px;
  font-size: 14px;
  color: #111318;
  background-color: #ffffff;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  resize: vertical;
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &::placeholder {
    color: #9aa0a6;
  }

  &:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
  }
`;

const ErrorText = styled.p`
  margin: 0;
  padding: 10px 12px;
  border-radius: 8px;
  background-color: #fee2e2;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  color: #b91c1c;
`;

const SubmitButton = styled.button`
  align-self: flex-start;
  height: 42px;
  padding: 0 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #4f46e5;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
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

interface WishFormProps {
  onAddWish: (data: WishFormData) => void;
}

export function WishForm({ onAddWish }: WishFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const numericPrice = Number(price);

    if (!trimmedTitle) {
      setError("Введите название желания");
      return;
    }

    if (!price || Number.isNaN(numericPrice) || numericPrice <= 0) {
      setError("Стоимость должна быть числом больше 0");
      return;
    }

    setError("");
    onAddWish({
      title: trimmedTitle,
      description: description.trim(),
      price: numericPrice,
    });

    setTitle("");
    setDescription("");
    setPrice("");
  };

  return (
    <FormCard onSubmit={handleSubmit} noValidate>
      <FieldGroup>
        <Label htmlFor="wish-title">Название: </Label>
        <Input
          id="wish-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Например, новый ноутбук"
        />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="wish-description">Описание: </Label>
        <Textarea
          id="wish-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Зачем это нужно или какая модель"
        />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="wish-price">Стоимость (₽): </Label>
        <Input
          id="wish-price"
          type="number"
          min="1"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="50000"
        />
      </FieldGroup>

      {error && <ErrorText>{error}</ErrorText>}

      <SubmitButton type="submit">Добавить желание</SubmitButton>
    </FormCard>
  );
}
