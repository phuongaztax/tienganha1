# Lệnh cho Codex: 8 tranh cảnh "Khám phá" của Bé Mầm Tí Hon

Trong Chế độ bé, bài **Khám phá tranh** hiện một bức tranh vuông, bé chạm vào từng đồ vật để nghe tên tiếng Anh.
Hiện web ghép tạm bằng hình 3D. Cần vẽ **8 tranh cảnh thật**, mỗi chủ đề một tranh.

## Yêu cầu chung (mọi tranh)

- Ảnh **vuông 1:1**, tối thiểu 1024×1024, PNG.
- Lưu vào `canh-be-mam/<id chủ đề>.png` (vd `canh-be-mam/pre-farm.png`). Thư mục này không lên Git.
- Phong cách giống truyện Bé Mầm: tranh sách thiếu nhi màu nước mềm, nét tròn, màu tươi, cho bé 3–5 tuổi. Bối cảnh làng quê Việt Nam (nhà ngói, sân gạch, hàng rào tre, cây cau, chuối) trừ khi đề nói khác.
- Nếu có Kim và ông ngoại thì giữ đúng như ảnh mẫu `mau-nhan-vat/kim-ong.png`: Kim (áo bà ba hồng, khăn rằn, tóc mái bằng buộc túm), ông (tóc bạc, kính, ria và chòm râu bạc, áo nâu).
- **Mỗi đồ vật trong danh sách xuất hiện đúng một lần**, to, rõ, đúng màu, **tách rời nhau** (không chồng lấn, cách nhau ít nhất 1/10 bề rộng tranh), không sát mép tranh. Bé phải chạm trúng được bằng ngón tay.
- Không vẽ thêm đồ vật dễ nhầm với đồ vật trong danh sách (vd tranh con vật thì không vẽ thêm con vật khác).
- **Không có chữ, số, logo, hình mờ** trên tranh.
- Vẽ xong 8 tranh thì báo Claude. Claude sẽ đánh dấu vị trí từng đồ vật và đưa lên web. Codex không commit, không đẩy lên máy chủ.

## Câu lệnh mẫu (tiếng Anh)

```
Square 1:1 illustration, soft warm children's picture-book style with gentle watercolour texture and rounded shapes, bright friendly colours, for Vietnamese toddlers aged 3–5.
Setting: {bối cảnh}.
The scene must clearly show each of these items exactly once, large, well separated from each other and away from the edges, easy to tap on a phone: {danh sách}.
No other objects that could be confused with them. No text, no letters, no numbers, no logo, no watermark.
```

## Từng tranh

| # | File | Bối cảnh | Đồ vật phải có (mỗi thứ một lần) |
|---|---|---|---|
| 1 | `canh-be-mam/pre-hello.png` | Sân trường mẫu giáo ở làng, buổi sáng | hello: bé trai vẫy tay chào ở cổng · goodbye: bé gái vẫy tay tạm biệt, đeo ba lô đi ra · friend: hai bạn nắm tay nhau · happy: bé cười thật tươi · sad: bé đang khóc, mặt buồn · yes: bé giơ ngón cái 👍 · no: bé lắc đầu, khoanh tay · teacher: cô giáo mặc áo dài |
| 2 | `canh-be-mam/pre-body.png` | Kim đứng thẳng, nhìn thẳng, giữa sân gạch, **thấy rõ cả người** | eye · nose · mouth · ear · hand (bàn tay xòe) · foot (bàn chân, không đi dép) · arm (giơ một tay ngang) · leg. Kim chiếm gần hết chiều cao tranh để từng bộ phận đủ to |
| 3 | `canh-be-mam/pre-colours.png` | Góc vườn nhà ông | red: bông hoa đỏ to · blue: cái xô màu xanh dương · yellow: chú gà con vàng · green: chiếc lá chuối xanh to · orange: quả cam · purple: chùm nho tím · black: con mèo đen · white: con vịt trắng |
| 4 | `canh-be-mam/pre-family.png` | Trước hiên nhà ngói | mum · dad · baby (em bé trong nôi) · brother (anh trai ~8 tuổi) · sister (chị gái ~10 tuổi) · grandma (bà, áo bà ba tím nhạt) · grandpa (ông như ảnh mẫu) · family: khung ảnh cả nhà treo trên tường |
| 5 | `canh-be-mam/pre-toys.png` | Sân nhà, trên chiếc chiếu | ball (bóng đỏ) · teddy (gấu bông) · car (ô tô đồ chơi) · kite (diều đang bay trên trời) · robot · train (tàu hỏa đồ chơi) · balloon (bóng bay) · drum (trống nhỏ) |
| 6 | `canh-be-mam/pre-farm.png` | Sân và vườn nhà ông ở quê | cow (bò) · pig (heo hồng) · duck (vịt trắng) · chicken (gà mái nâu) · horse (ngựa nâu) · sheep (cừu trắng) · dog (chó vàng) · cat (mèo mướp) |
| 7 | `canh-be-mam/pre-food.png` | Mâm cơm trên chõng tre, nhìn từ trên xuống chéo | apple (quả táo đỏ) · banana (nải chuối) · milk (ly sữa) · egg (quả trứng) · bread (ổ bánh mì) · rice (bát cơm trắng) · cake (bánh kem nhỏ) · water (ly nước trong) |
| 8 | `canh-be-mam/pre-numbers.png` | Sân nhà, 5 nhóm đồ vật tách xa nhau | one: 1 con gà mái · two: 2 con vịt · three: 3 quả cam · four: 4 quả bóng bay · five: 5 chú gà con. Mỗi nhóm gom gọn một chỗ, các nhóm cách xa nhau |
