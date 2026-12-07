import { useState, type SubmitEvent } from "react";
import type { WishFormData } from "../types/type";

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
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="wish-title">Название: </label>
        <input
          id="wish-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Например, новый ноутбук"
        />
      </div>

      <div>
        <label htmlFor="wish-description">Описание: </label>
        <textarea
          id="wish-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Зачем это нужно или какая модель"
        />
      </div>

      <div>
        <label htmlFor="wish-price">Стоимость (₽): </label>
        <input
          id="wish-price"
          type="number"
          min="1"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="50000"
        />
      </div>

      {error && <p>{error}</p>}

      <button type="submit">Добавить желание</button>
    </form>
  );
}
