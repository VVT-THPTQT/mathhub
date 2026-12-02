"use client";

import React, { useState } from "react";

interface ChapterItem {
  name: string;
  lessons: string[];
}

const chaptersHK1: ChapterItem[] = [
  {
    name: "Chương I. Hàm số lượng giác và phương trình lượng giác",
    lessons: [
      "Bài 1. Giá trị lượng giác của góc lượng giác",
      "Bài 2. Công thức lượng giác",
      "Bài 3. Hàm số lượng giác",
      "Bài 4. Phương trình lượng giác cơ bản",
    ],
  },
  {
    name: "Chương II. Dãy số. Cấp số cộng và cấp số nhân",
    lessons: [
      "Bài 5. Dãy số",
      "Bài 6. Cấp số cộng",
      "Bài 7. Cấp số nhân",
    ],
  },
  {
    name: "Chương III. Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm",
    lessons: [
      "Bài 8. Mẫu số liệu ghép nhóm",
      "Bài 9. Các số đặc trưng đo xu thế trung tâm",
    ],
  },
  {
    name: "Chương IV. Quan hệ song song trong không gian",
    lessons: [
      "Bài 10. Đường thẳng và mặt phẳng trong không gian",
      "Bài 11. Hai đường thẳng song song",
      "Bài 12. Đường thẳng và mặt phẳng song song",
      "Bài 13. Hai mặt phẳng song song",
      "Bài 14. Phép chiếu song song",
    ],
  },
  {
    name: "Chương V. Giới hạn. Hàm số liên tục",
    lessons: [
      "Bài 15. Giới hạn của dãy số",
      "Bài 16. Giới hạn của hàm số",
      "Bài 17. Hàm số liên tục",
    ],
  },
];

const chaptersHK2: ChapterItem[] = [
  {
    name: "Chương VI. Hàm số mũ và hàm số lôgarit",
    lessons: [
      "Bài 18. Luỹ thừa với số mũ thực",
      "Bài 19. Lôgarit",
      "Bài 20. Hàm số mũ và hàm số lôgarit",
      "Bài 21. Phương trình, bất phương trình mũ và lôgarit",
    ],
  },
  {
    name: "Chương VII. Quan hệ vuông góc trong không gian",
    lessons: [
      "Bài 22. Hai đường thẳng vuông góc",
      "Bài 23. Đường thẳng vuông góc với mặt phẳng",
      "Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng",
      "Bài 25. Hai mặt phẳng vuông góc",
      "Bài 26. Khoảng cách",
      "Bài 27. Thể tích",
    ],
  },
  {
    name: "Chương VIII. Các quy tắc tính xác suất",
    lessons: [
      "Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập",
      "Bài 29. Công thức cộng xác suất",
      "Bài 30. Công thức nhân xác suất cho hai biến cố độc lập",
    ],
  },
  {
    name: "Chương IX. Đạo hàm",
    lessons: [
      "Bài 31. Định nghĩa và ý nghĩa của đạo hàm",
      "Bài 32. Các quy tắc tính đạo hàm",
      "Bài 33. Đạo hàm cấp hai",
    ],
  },
];

const chaptersChuyenDe: ChapterItem[] = [
  {
    name: "Chuyên đề 1. Phép biến hình trong mặt phẳng",
    lessons: [
      "Bài 1. Phép biến hình và phép dời hình",
      "Bài 2. Phép tịnh tiến",
      "Bài 3. Phép đối xứng trục",
      "Bài 4. Phép đối xứng tâm",
      "Bài 5. Phép quay",
      "Bài 6. Phép vị tự",
      "Bài 7. Phép đồng dạng",
    ],
  },
  {
    name: "Chuyên đề 2. Làm quen với một vài khái niệm của lí thuyết đồ thị",
    lessons: [
      "Bài 8. Một số khái niệm cơ bản",
      "Bài 9. Đường đi Euler và đường đi Hamilton",
      "Bài 10. Bài toán tìm đường đi tối ưu trong một vài trường hợp đơn giản",
    ],
  },
  {
    name: "Chuyên đề 3. Một số yếu tố vẽ kĩ thuật",
    lessons: [
      "Bài 11. Hình chiếu vuông góc và hình chiếu trục đo",
      "Bài 12. Bản vẽ kĩ thuật",
    ],
  },
];

export default function Toan11Page() {
  const [activeTab, setActiveTab] = useState<"HK1" | "HK2" | "CD">("HK1");

  const chapters =
    activeTab === "HK1"
      ? chaptersHK1
      : activeTab === "HK2"
      ? chaptersHK2
      : chaptersChuyenDe;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Toán 11 – Kết nối tri thức với cuộc sống
          </h1>
          <p className="text-sm text-gray-600">
            Danh mục chương, bài học và chuyên đề học tập
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("HK1")}
            className={`rounded px-4 py-2 text-sm font-medium ${
              activeTab === "HK1"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Học kỳ I
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("HK2")}
            className={`rounded px-4 py-2 text-sm font-medium ${
              activeTab === "HK2"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Học kỳ II
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("CD")}
            className={`rounded px-4 py-2 text-sm font-medium ${
              activeTab === "CD"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Chuyên đề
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