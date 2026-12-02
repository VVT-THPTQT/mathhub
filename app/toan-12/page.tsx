"use client";

import React, { useState } from "react";

interface ChapterItem {
  name: string;
  lessons: string[];
}

const chaptersHK1: ChapterItem[] = [
  {
    name: "Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
    lessons: [
      "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "Bài 5. Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn",
    ],
  },
  {
    name: "Chương II. Vectơ và hệ trục tọa độ trong không gian",
    lessons: [
      "Bài 6. Vectơ trong không gian",
      "Bài 7. Hệ trục tọa độ trong không gian",
      "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
    ],
  },
  {
    name: "Chương III. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm",
    lessons: [
      "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "Bài 10. Phương sai và độ lệch chuẩn",
    ],
  },
];

const chaptersHK2: ChapterItem[] = [
  {
    name: "Chương IV. Nguyên hàm và tích phân",
    lessons: [
      "Bài 11. Nguyên hàm",
      "Bài 12. Tích phân",
      "Bài 13. Ứng dụng hình học của tích phân",
    ],
  },
  {
    name: "Chương V. Phương pháp tọa độ trong không gian",
    lessons: [
      "Bài 14. Phương trình mặt phẳng",
      "Bài 15. Phương trình đường thẳng trong không gian",
      "Bài 16. Công thức tính góc trong không gian",
      "Bài 17. Phương trình mặt cầu",
    ],
  },
  {
    name: "Chương VI. Xác suất có điều kiện",
    lessons: [
      "Bài 18. Xác suất có điều kiện",
      "Bài 19. Công thức xác suất toàn phần và công thức Bayes",
    ],
  },
];

export default function Toan12Page() {
  const [semester, setSemester] = useState<"HK1" | "HK2">("HK1");
  const chapters = semester === "HK1" ? chaptersHK1 : chaptersHK2;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Toán 12 – Kết nối tri thức với cuộc sống
          </h1>
          <p className="text-sm text-gray-600">
            Danh mục chương và bài học theo học kỳ
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSemester("HK1")}
            className={`rounded px-4 py-2 text-sm font-medium ${
              semester === "HK1"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Học kỳ I
          </button>
          <button
            type="button"
            onClick={() => setSemester("HK2")}
            className={`rounded px-4 py-2 text-sm font-medium ${
              semester === "HK2"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Học kỳ II
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {chapters.map((chapter) => (
          <section
            key={chapter.name}
            className="rounded-lg border p-4 shadow-sm"
          >
            <h2 className="mb-2 text-lg font-semibold">{chapter.name}</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {chapter.lessons.map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}