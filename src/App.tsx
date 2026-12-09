import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { wishes } from "./types/type";
import type { Wish, WishFormData } from "./types/type";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { AddWishPage } from "./pages/AddWishPage";
import { CompletedPage } from "./pages/CompletedPage";
import { WishPage } from "./pages/WishPage";

export default function App() {
  const [wishList, setWishList] = useState(wishes);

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
      <main>
        <Routes>
          <Route path="/" element={<HomePage wishes={wishList} onToggleStatus={toggleStatus} />} />
          <Route path="/completed" element={<CompletedPage wishes={wishList} onToggleStatus={toggleStatus} />} />
          <Route path="/add" element={<AddWishPage onAddWish={addWish} />} />
          <Route path="/wish/:id" element={<WishPage wishes={wishList} onToggleStatus={toggleStatus} />} />
        </Routes>
      </main>
    </>
  );
}
