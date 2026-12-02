cat << 'EOF' > app/toan-10/page.tsx
"use client";

import React, { useState } from "react";

interface ChapterItem {
  name: string;
  lessons: string[];
}

const chaptersHK1: ChapterItem[] = [
  {
    name: "Chương I. Mệnh đề và tập hợp",
    lessons: [
      "Bài 1. Mệnh đề",
      "Bài 2. Tập hợp và các phép toán trên tập hợp",
    ],
  },
  {
    name: "Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn",
    lessons: [
      "Bài 3. Bất phương trình bậc nhất hai ẩn",
      "Bài 4. Hệ bất phương trình bậc nhất hai ẩn",
    ],
  },
  {
    name: "Chương III. Hệ thức lượng trong tam giác",
    lessons: [
      "Bài 5. Giá trị lượng giác của một góc từ 0° đến 180°",
      "Bài 6. Hệ thức lượng trong tam giác",
    ],
  },
  {
    name: "Chương IV. Vectơ",
    lessons: [
      "Bài 7. Các khái niệm mở đầu",
      "Bài 8. Tổng và hiệu của hai vectơ",
      "Bài 9. Tích của một vectơ với một số",
      "Bài 10. Vectơ trong mặt phẳng tọa độ",
      "Bài 11. Tích vô hướng của hai vectơ",
    ],
  },
  {
    name: "Chương V. Các số đặc trưng của mẫu số liệu không ghép nhóm",
    lessons: [
      "Bài 12. Số gần đúng và sai số",
      "Bài 13. Các số đặc trưng đo xu thế trung tâm",
      "Bài 14. Các số đặc trưng đo độ phân tán",
    ],
  },
];

const chaptersHK2: ChapterItem[] = [
  {
    name: "Chương VI. Hàm số, đồ thị và ứng dụng",
    lessons: [
      "Bài 15. Hàm số",
      "Bài 16. Hàm số bậc hai",
      "Bài 17. Dấu của tam thức bậc hai",
      "Bài 18. Phương trình quy về phương trình bậc hai",
    ],
  },
  {
    name: "Chương VII. Phương pháp tọa độ trong mặt phẳng",
    lessons: [
      "Bài 19. Phương trình đường thẳng",
      "Bài 20. Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách",
      "Bài 21. Đường tròn trong mặt phẳng tọa độ",
      "Bài 22. Ba đường conic",
    ],
  },
  {
    name: "Chương VIII. Đại số tổ hợp",
    lessons: [
      "Bài 23. Quy tắc đếm",
      "Bài 24. Hoán vị, chỉnh hợp và tổ hợp",
      "Bài 25. Nhị thức Newton",
    ],
  },
  {
    name: "Chương IX. Tính xác suất theo định nghĩa cổ điển",
    lessons: [
      "Bài 26. Biến cố và định nghĩa cổ điển của xác suất",
      "Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển",
    ],
  },
];

export default function Toan10Page() {
  const [semester, setSemester] = useState<"HK1" | "HK2">("HK1");
  const chapters = semester === "HK1" ? chaptersHK1 : chaptersHK2;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Toán 10 – Kết nối tri thức với cuộc sống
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
EOF