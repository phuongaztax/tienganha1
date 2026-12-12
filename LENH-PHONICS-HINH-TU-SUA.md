# Lệnh cho Codex: vẽ lại 2 hình từ Phonics bị sai

Trong tấm `tu-4.png`, hai ô bị vẽ sai nhân vật:

| Từ | Nghĩa | Đã vẽ sai thành | Cần vẽ (xem mẫu) |
|---|---|---|---|
| **teacher** | cô giáo | bé Kim (nón lá, máy tính bảng) | Cô giáo trong `D:\VideWeb02\TiengAnhA1\image-phonics-1\t.png` khung 8: phụ nữ trẻ tóc nâu dài, đeo kính, áo len tím, cầm sách xanh và que chỉ |
| **uncle** | chú, bác | ông ngoại lái tàu | Người chú trong `D:\VideWeb02\TiengAnhA1\image-phonics-1\u.png` khung 7: đàn ông trung niên có ria, đeo kính, đội mũ cói, áo sơ mi caro đỏ, đeo ba lô, vẫy tay |

## Yêu cầu
- Vẽ **mỗi từ một ảnh riêng, vuông 1024×1024**, nền trắng tinh, không chữ, nhân vật đứng giữa, chiếm khoảng 70% ảnh, có bóng đổ nhẹ dưới chân.
- Vẽ lại mới (không cắt từ tranh truyện), **giống hoặc gần giống nhân vật trong khung mẫu**, cùng phong cách 3D hoạt hình như các ô khác của `tu-4.png`.
- **Không** được giống bé Kim hay ông ngoại lái tàu.
- Lưu vào:
  - `D:\VideWeb02\TiengAnhA1\image-phonics-1\tu-le\teacher.png`
  - `D:\VideWeb02\TiengAnhA1\image-phonics-1\tu-le\uncle.png`
- **Không commit, không deploy.** Báo lại để Claude chạy `npm run phonics-tu`.

Câu lệnh gọi Codex: **"Đọc LENH-PHONICS-HINH-TU-SUA.md và vẽ 2 hình teacher, uncle"**.
