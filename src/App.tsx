import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import styled from "@emotion/styled";
import type { Wish, WishFormData } from "./types/type";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { AddWishPage } from "./pages/AddWishPage";
import { CompletedPage } from "./pages/CompletedPage";
import { WishPage } from "./pages/WishPage";

const STORAGE_KEY = "wish-list-data";

const MainContainer = styled.main`
  box-sizing: border-box;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

export default function App() {
  const [wishList, setWishList] = useState<Wish[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishList));
  }, [wishList]);

  const toggleStatus = (id: number) => {
    const updatedWishes = wishList.map((wish) => {
      if (wish.id !== id) {
        return wish;
      }

      if (wish.status === "completed") {
        return { ...wish, status: "planned" as const };
      }

      return { ...wish, status: "completed" as const };
    });

    setWishList(updatedWishes);
  };

  const addWish = (data: WishFormData) => {
    const newWish: Wish = {
      id: Date.now(),
      title: data.title,
      description: data.description,
      price: data.price,
      status: "planned",
    };

    setWishList([newWish, ...wishList]);
  };

  return (
    <>
      <Header />
      <MainContainer>
        <Routes>
          <Route path="/" element={<HomePage wishes={wishList} onToggleStatus={toggleStatus} />} />
          <Route path="/completed" element={<CompletedPage wishes={wishList} onToggleStatus={toggleStatus} />} />
          <Route path="/add" element={<AddWishPage onAddWish={addWish} />} />
          <Route path="/wish/:id" element={<WishPage wishes={wishList} onToggleStatus={toggleStatus} />} />
        </Routes>
      </MainContainer>
    </>
  );
}
