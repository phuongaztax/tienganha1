/* Nhãn trình độ cho từng bài ngữ pháp (theo CEFR, tương đối): id bài → 'a1' | 'a2' | 'b1' | 'b2'.
   core.js gán vào trường lv của bài; bài không có trong bảng được tính là b1.
   Màn Ngữ pháp dùng nhãn này để lọc bài theo trình độ. */
window.GRAMMAR_LV = (function () {
  const m = {};
  const set = (lv, ids) => ids.split(/\s+/).filter(Boolean).forEach((n) => (m[/^\d+$/.test(n) ? 'u' + n.padStart(2, '0') : n] = lv));
  set('a1', '01 02 05 72 85 121 123 g-to-be g-this-that g-there-is g-gioi-tu-noi g-gioi-tu-tg g-tu-hoi g-so-huu');
  set('a2', '03 06 07 08 12 13 17 18 19 20 21 26 29 31 33 37 49 53 54 69 71 73 79 81 82 86 87 91 98 100 103 105 107 108 124 126 137 g2-was-were g2-so-sanh-hon g2-so-sanh-nhat g2-trang-tu');
  set('b1', '04 09 10 11 14 15 22 23 25 27 28 30 32 35 36 38 39 42 43 46 47 48 50 51 52 55 56 58 59 60 61 64 65 70 74 75 77 78 80 83 84 88 89 92 93 99 101 102 104 106 109 110 111 113 117 119 122 125 127 128 130 132 133 138 139 140 142 143 145');
  set('b2', '16 24 34 40 41 44 45 57 62 63 66 67 68 76 90 94 95 96 97 112 114 115 116 118 120 129 131 134 135 136 141 144');
  return m;
})();
