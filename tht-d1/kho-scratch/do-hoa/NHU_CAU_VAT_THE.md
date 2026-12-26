# Vật thể cho Kho Scratch

Kích thước theo pixel, tâm đo từ góc trên trái. Mỗi mã có tệp `mã-1.svg`, `mã-2.svg` nếu có trạng thái thứ hai. Thay hình xong chạy `node vat-the.cjs` để đồng bộ bản ngoại tuyến. Giữ vùng bấm đặc, hình đua xét tâm theo trục x.

## Tài nguyên hiện có

Có **19 mã vật thể và 22 tệp SVG** trong `pixar3d/vat-the/`. Ba mã `thu`, `ngay`, `dem` có hai trạng thái. 16 mã còn lại mỗi mã một hình. Hai vé B ở S460 cùng dùng `ve-b`. Tệp `index.js` chỉ nhúng lại các SVG. Cột Bài dưới đây chỉ ghi dự án đã triển khai.

| Mã | Tên | Mô tả | Khung | Tâm | Vùng bấm | Trạng thái | Bài |
|---|---|---|---|---|---|---|---|
| bac | Cầu thang | Bốn bậc rộng 69, cao 39 | 280×160 | 140, 80 | 280×160, trừ phần trong suốt | 1 | S002 |
| co | Cờ đỉnh | Cờ đỏ trên bậc bốn | 50×96 | 25, 48 | 50×96, trừ phần trong suốt | 1 | S002 |
| thu | Lá thư | Đóng dấu đỏ, mở thấy lời nhắn | 76×74 | 38, 37 | 76×74, trừ phần trong suốt | 2 | S059 |
| moc | Mốc vàng | Tâm điểm rẽ | 32×32 | 16, 16 | 32×32, trừ phần trong suốt | 1 | S152 |
| bon | Thẻ 4 | Mặt bấm bo góc | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S207 |
| muoi-hai | Thẻ 12 | Mặt bấm bo góc | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S207 |
| trong | Thẻ trống | Mặt bấm bo góc | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S207 |
| chay | Nút Chạy | Mặt bấm bo góc | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S305 |
| ba | Biển 3 km | Mặt bấm bo góc | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S410 |
| tam | Biển 8 km | Mặt bấm bo góc | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S410 |
| khong | Biển 0 km | Mặt bấm bo góc | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S410 |
| ve-a | Vé A | Vé có đường xé | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S460 |
| ve-b | Vé B | Vé có đường xé | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S460 |
| ve-c | Vé C | Vé có đường xé | 88×60 | 44, 30 | 88×60, trừ phần trong suốt | 1 | S460 |
| dich | Vạch đích | Ô trắng đen, mép trái x = 144 | 32×224 | 16, 112 | 32×224, trừ phần trong suốt | 1 | S305 |
| ngay | Cửa mặt trời | Đóng, mở có dấu đúng | 88×120 | 44, 60 | 88×120, trừ phần trong suốt | 2 | S352 |
| dem | Cửa trăng | Đóng, mở có dấu đúng | 88×120 | 44, 60 | 88×120, trừ phần trong suốt | 2 | S352 |
| tram | Trạm nghỉ | Biển nghỉ năm phút | 90×90 | 45, 45 | 90×90, trừ phần trong suốt | 1 | S410 |
| truong | Trường học | Mái đỏ có đồng hồ | 112×106 | 56, 53 | 112×106, trừ phần trong suốt | 1 | S410 |

## Đối chiếu 400 bài dự kiến

Bảng này dùng để rà kế hoạch. Các dòng “Chưa có” chỉ là nhu cầu dự kiến, chưa có tệp và chưa giao thiết kế. Mã `trong` chỉ thẻ trống. Nhạc cụ trống dùng mã riêng `trong-nhac`.

| Mã | Vật thể | Tài nguyên | Bài dự kiến |
|---|---|---|---|
| bac | Cầu thang | Đã có | S038, S174, S361, S393 |
| ban | Bàn | Chưa có | S412, S444 |
| banh | Bánh | Chưa có | S212, S236 |
| hoa-nu | Hoa | Chưa có | S077, S364 |
| nuoc-dot-ba | Giọt nước | Chưa có | S181, S365, S397, S448, S475 |
| hoa-vang | Hoa | Chưa có | S314 |
| hoa-giong | Hoa | Chưa có | S396 |
| binh-so | Bình | Chưa có | S397 |
| the-one | Thẻ 1 | Chưa có | S147, S398 |
| the-two | Thẻ 2 | Chưa có | S147, S398 |
| the-three | Thẻ 3 | Chưa có | S147, S398 |
| bo-so | Bộ số | Chưa có | S227 |
| hoa-mat | Hoa | Chưa có | S238 |
| binh | Bình | Chưa có | S224, S275, S285, S425, S433 |
| binh-lon-bon | Bình lớn | Chưa có | S240 |
| binh-nho-bon | Bình nhỏ | Chưa có | S240 |
| muc-dong-bon | Vạch nước | Chưa có | S240 |
| the-trang-bon | Thẻ trang | Chưa có | S241 |
| the-canh-bon | Thẻ cạnh | Chưa có | S242 |
| xoa-luoi-bon | Xóa | Chưa có | S242 |
| be-gioi-han-bon | Bể giới hạn | Chưa có | S248 |
| van-vao-bon | Van vào | Chưa có | S248 |
| van-ra-bon | Van ra | Chưa có | S248 |
| muc-be-bon | Vạch mực | Chưa có | S248 |
| doan-trang-bon | Đoạn trang | Chưa có | S249 |
| xoa-trang-bon | Xóa | Chưa có | S249 |
| the-nhip-bon | Thẻ nhịp | Chưa có | S288 |
| bong-do-bon | Bóng đo | Chưa có | S289 |
| the-buoc-bon | Thẻ bước | Chưa có | S289 |
| toc-thu-bon | Thẻ tốc | Chưa có | S290 |
| tem-phi-bon | Tem phí | Chưa có | S298 |
| tuyen-thu-bon | Tuyến | Chưa có | S298 |
| khay-thu-bon | Khay bốn | Chưa có | S298 |
| thu-moi-bon | Thư mới | Chưa có | S298 |
| giot-tuoi-bon | Giọt tưới | Chưa có | S299 |
| du-bao-bon | Dự báo | Chưa có | S299 |
| lich-deu-bon | Lịch đều | Chưa có | S299 |
| phao-do-bon | Phao đỏ | Chưa có | S317 |
| phao-xanh-bon | Phao xanh | Chưa có | S317 |
| la-truot-bon | Lá sen | Chưa có | S327 |
| hoa-do-bon | Hoa đỏ | Chưa có | S346 |
| hoa-vang-bon | Hoa vàng | Chưa có | S346 |
| hoa-tim-bon | Hoa tím | Chưa có | S346 |
| xoa-bo-bon | Xóa bó | Chưa có | S346 |
| hang-tren-bon | Hàng trên | Chưa có | S347 |
| hang-duoi-bon | Hàng dưới | Chưa có | S347 |
| bang-phep-bon | Bảng phép | Chưa có | S347 |
| nang-bon | Nặng | Chưa có | S348 |
| tuyen-a-bon | Tuyến A | Chưa có | S348 |
| tuyen-b-bon | Tuyến B | Chưa có | S348 |
| day-the-bon | Dãy thẻ | Chưa có | S366 |
| bo-den-bon | Bộ đèn | Chưa có | S384 |
| cau-thang-bon | Cầu thang | Chưa có | S385 |
| cua-a-bon | Cửa A | Chưa có | S386 |
| cua-b-bon | Cửa B | Chưa có | S386 |
| cua-c-bon | Cửa C | Chưa có | S386 |
| the-chon-bon | Thẻ chọn | Chưa có | S390 |
| xem-day-bon | Xem dãy | Chưa có | S390 |
| bong-tron-rieng | Bóng | Chưa có | S273, S297 |
| bong | Bóng | Chưa có | S017, S025, S033, S313, S321, S329, S345 |
| chay | Nút Chạy | Đã có | S014, S148, S286, S382 |
| co | Cờ đỉnh | Đã có | S011, S020, S027, S035, S038, S043, S090, S163, S171, S187, S189, S195, S394, S435, S474 |
| cong | Công tắc | Chưa có | S293, S447 |
| cong-rieng | Công tắc | Chưa có | S376 |
| dem | Cửa trăng | Đã có | S067, S070, S075, S091, S237, S287, S378, S384 |
| dich | Vạch đích | Đã có | S022, S140, S164, S172, S196, S268, S276, S337, S345, S462, S470, S478 |
| giay | Giấy | Chưa có | S433, S449 |
| hoa | Hoa | Chưa có | S013, S021, S029, S045, S061, S069, S085, S113, S123, S129, S137, S162, S178, S185, S186, S191, S193, S194, S234, S246, S263, S295, S322, S330, S338, S372, S380, S388, S389, S443 |
| hop | Hòm | Chưa có | S418, S450 |
| hop-rieng | Hòm | Chưa có | S316 |
| la-thap | Lá nhỏ | Chưa có | S016 |
| la-giua-rieng | Lá nhỏ | Chưa có | S146 |
| lop-da | Lớp đá | Chưa có | S088 |
| ngoc-quy | Ngọc quý | Chưa có | S088 |
| la-cao | Lá sen | Chưa có | S016, S114, S279, S448 |
| la-dau-rieng | Lá sen | Chưa có | S146 |
| la-cao-rieng | Lá cao | Chưa có | S146 |
| la | Lá sen | Chưa có | S024, S311, S343, S363, S371, S427 |
| la-ech-bon | Lá Ếch | Chưa có | S130 |
| la-ca-bon | Lá Cá | Chưa có | S130 |
| nut-vong-bon | Nút vòng | Chưa có | S130 |
| nut-tong-bon | Nút tổng | Chưa có | S131 |
| the-nua-bon | Thẻ nửa | Chưa có | S131 |
| the-nguyen-bon | Thẻ nguyên | Chưa có | S131 |
| trong-tram-bon | Trống trầm | Chưa có | S136 |
| trong-cao-bon | Trống cao | Chưa có | S136 |
| la-nhanh-bon | Lá nhánh | Chưa có | S165 |
| bang-dinh-bon | Bảng đỉnh | Chưa có | S166 |
| than-nha-bon | Thân nhà | Chưa có | S166 |
| do-rong-bon | Độ rộng | Chưa có | S196 |
| tim-duong-bon | Tim đường | Chưa có | S196 |
| diem-a-bon | Điểm A | Chưa có | S197 |
| diem-b-bon | Điểm B | Chưa có | S197 |
| gon-a-bon | Gợn A | Chưa có | S197 |
| gon-b-bon | Gợn B | Chưa có | S197 |
| dau-gap-bon | Dấu gặp | Chưa có | S197 |
| vong-bao | Vòng báo | Chưa có | S313 |
| bong-nho | Bóng nhỏ | Chưa có | S345 |
| thanh-chan | Thanh chắn | Chưa có | S345 |
| hai-vach | Hai vạch | Chưa có | S285 |
| kim-gio | Kim giờ | Chưa có | S213, S413, S473 |
| mat-gio-tron | Mặt giờ tròn | Chưa có | S413 |
| cot-bong | Cột bóng | Chưa có | S435 |
| canh-cay | Cành cây | Chưa có | S427 |
| mat-dong-ho | Mặt đồng hồ | Chưa có | S116, S213, S421, S473 |
| moc-phai | Mốc phải | Chưa có | S226 |
| moc-trai-rieng | Mốc trái | Chưa có | S179 |
| moc-phai-rieng | Mốc phải | Chưa có | S179 |
| may | Mây | Chưa có | S119, S324, S381 |
| may-duoi | Mây dưới | Chưa có | S324 |
| moc | Mốc vàng | Đã có | S012, S019, S028, S034, S036, S044, S074, S135, S161, S167, S169, S175, S180, S183, S187, S188, S199, S226, S261, S269, S277, S281, S329, S387, S396, S397, S411, S466, S482, S490 |
| na | Mặt nạ | Chưa có | S079, S087 |
| ngay | Cửa mặt trời | Đã có | S270, S278, S294, S362, S370, S378 |
| nuoc | Giọt nước | Chưa có | S061, S077, S085, S119, S224, S275, S283, S285, S373, S379, S389, S419, S443, S449 |
| phao-duoi | Phao dưới | Chưa có | S039, S325, S333 |
| phao | Phao | Chưa có | S015, S023, S031, S039, S064, S088, S096, S118, S126, S181, S189, S272, S288, S296, S325, S333, S438, S446, S483, S491, S499 |
| qua | Quả | Chưa có | S220, S244, S312, S328, S344, S426, S433, S464, S472 |
| rem | Rèm | Chưa có | S063, S095, S170 |
| sach | Sách | Chưa có | S062, S070, S078, S083, S086, S093, S094, S121, S133, S225, S241, S245, S249, S277, S326, S437, S445, S463, S471, S481, S497 |
| the-muc | Bộ thẻ mức | Chưa có | S127 |
| tem | Tem | Chưa có | S274 |
| thu | Lá thư | Đã có | S068, S076, S084, S090, S092, S100, S266, S274, S282, S290, S298, S316, S332, S340, S348 |
| the-viec-chung | Thẻ việc chung | Chưa có | S449 |
| phieu-trang | Phiếu trắng | Chưa có | S450 |
| thuyen-gap-b | Thuyền B | Chưa có | S438 |
| the-lich | Thẻ lịch | Chưa có | S437 |
| thuoc | Thước | Chưa có | S412, S420, S436, S444 |
| tram | Trạm nghỉ | Đã có | S014, S097, S134, S498 |
| trong-nhac | Trống | Chưa có | S112, S124, S128, S132, S144 |
| truong | Trường học | Đã có | S018, S026, S042, S050, S111, S177, S182, S229, S271, S436, S444, S465, S473, S490, S497 |
| hoa-phai-bon | Hoa phải | Chưa có | S029 |
| hoa-tren-bon | Hoa trên | Chưa có | S029 |
| ve-hai-mat | Vé hai mặt | Chưa có | S065 |
| cau-mai | Thẻ Mai | Chưa có | S092 |
| cau-nam | Thẻ Nam | Chưa có | S092 |
| cau-dai-tu | Thẻ đại từ | Chưa có | S092 |
| ve-a | Vé A | Đã có | S096, S215, S223, S231, S239, S395, S461, S485 |
| ve-b | Vé B | Đã có | S477, S485 |
| binh-nghieng | Bình | Chưa có | S414 |
| mat-nuoc | Mặt nước | Chưa có | S414 |
| kim-dai | Kim dài | Chưa có | S116, S421 |
| kim-ngan | Kim ngắn | Chưa có | S421 |
| vach-nguong | Vạch ngưỡng | Chưa có | S475 |
| o-a | Ô A | Chưa có | S484 |
| o-b | Ô B | Chưa có | S484 |
| o-c | Ô C | Chưa có | S484 |
| the-hang | Bộ thẻ hạng | Chưa có | S486 |
| canh-hoa | Hoa | Chưa có | S037 |
| nhuy | Nhụy | Chưa có | S037, S214 |
| tram-giua | Trạm giữa | Chưa có | S046 |
| tram-cuoi | Trạm cuối | Chưa có | S046 |
| ga | Ga | Chưa có | S089 |
| den-phong-b | Đèn phòng B | Chưa có | S091, S376 |
| den-phong-c | Đèn phòng C | Chưa có | S091 |
| tram-dau | Trạm đầu | Chưa có | S046 |
| tram-cho | Trạm chờ | Chưa có | S089 |


| nut-xoa-rieng | Nút xóa | Chưa có | S148, S297, S383 |
| the-o-rieng | Thẻ ô | Chưa có | S188 |
| canh-dem-rieng | Cánh đếm | Chưa có | S214 |
| vach-nuoc-rieng | Vạch nước | Chưa có | S216 |
| binh-chua-rieng | Bình chứa | Chưa có | S216 |
| the-co-xe | Thẻ cỡ xe | Chưa có | S247 |
| ben-xep-rieng | Bến xếp | Chưa có | S247 |
| thuyen-huong-rieng | Thuyền hướng | Chưa có | S272 |
| vach-dat-rieng | Vạch đất | Chưa có | S273 |
| mui-ten-rieng | Mũi tên | Chưa có | S272 |
| ca-theo-a | Cá theo A | Chưa có | S296 |
| ca-theo-b | Cá theo B | Chưa có | S296 |
| the-bay-rieng | Thẻ 7 | Chưa có | S331 |
| the-bon-rieng | Thẻ 4 | Chưa có | S331 |
| the-muoi-rieng | Thẻ 10 | Chưa có | S331 |
| hom-hoa | Hòm Hoa | Chưa có | S332 |
| hom-song | Hòm Sông | Chưa có | S332 |
| hom-hoa-b | Hòm Hoa B | Chưa có | S332 |
| ben-chung | Bến chung | Chưa có | S375, S383 |
| ve-chuyen | Vé chuyển | Chưa có | S375 |
| bo-the-be | Bộ thẻ | Chưa có | S315 |
| o-a-mau | Ô A | Chưa có | S374 |
| o-b-mau | Ô B | Chưa có | S374 |
| o-c-mau | Ô C | Chưa có | S374 |

| thuoc-do-bon | Thước | Chưa có | S428 |
| duong-cong-bon | Đường cong | Chưa có | S428 |
| gio-bon | Mốc vàng | Chưa có | S429 |
| dong-ho-b-bon | Đồng hồ B | Chưa có | S429 |
| cong-dien-bon | Công tắc | Chưa có | S439 |
| vach-gia-bon | Vạch | Chưa có | S439 |
| buom-doi-bon | Trứng | Chưa có | S440 |
| ech-doi-bon | Lá sen | Chưa có | S440 |
| so-doi-bon | So | Chưa có | S440 |
| giay-can-bon | Giấy | Chưa có | S441 |
| nhua-can-bon | Bình | Chưa có | S441 |
| can-ca-bon | Cân cả | Chưa có | S441 |
| can-bi-bon | Bì | Chưa có | S441 |
| san-o-bon | Trường học | Chưa có | S466 |
| phao-dau-bon | Phao | Chưa có | S467 |
| vach-song-bon | Vạch | Chưa có | S467 |
| cham-bu-bon | Tấm bù | Chưa có | S468 |
| sach-muon-bon | Sách | Chưa có | S479 |
| ban-muon-bon | Thẻ bạn | Chưa có | S479 |
| qua-doi-bon | Quả | Chưa có | S480 |
| cham-co-bon | Tấm có | Chưa có | S468 |

| ben-nam | Biển bến | Chưa có | S030 |
| la-nam | Lá sen | Chưa có | S032 |
| la-a-nam | Lá A | Chưa có | S040 |
| la-b-nam | Lá B | Chưa có | S040 |
| la-c-nam | Lá C | Chưa có | S040 |
| phao-a-nam | Phao A | Chưa có | S047 |
| phao-b-nam | Phao B | Chưa có | S047 |
| phao-c-nam | Phao C | Chưa có | S047 |
| bong-bong-nam | Bong bóng | Chưa có | S080 |
| hanh-ly-nam | Trạm hành lý | Chưa có | S081 |
| moc-suong-nam | Mốc sương | Chưa có | S082 |
| moc-xem-nam | Mốc xem | Chưa có | S098 |
| da-nam | Đá A | Chưa có | S098 |
| bui-nam | Bụi B | Chưa có | S098 |
| rem-nam | Rèm | Chưa có | S099 |
| bong-nam | Bóng | Chưa có | S099 |
| mau-nam | Thẻ mẫu | Chưa có | S099 |

| vien-nam | Viền mẫu | Chưa có | S099 |

| ben-trai-nam | Bến trái | Chưa có | S031 |
| ben-phai-nam | Bến phải | Chưa có | S031 |

| muc-trai-nam | Mức trái | Chưa có | S137 |

| muc-phai-nam | Mức phải | Chưa có | S137 |

| may-mua-nam | Mây mưa | Chưa có | S138 |

| doan-a-nam | Đoạn A | Chưa có | S139 |

| doan-b-nam | Đoạn B | Chưa có | S139 |

| lo-a-nam | Lô A | Chưa có | S190 |

| lo-b-nam | Lô B | Chưa có | S190 |

| lo-c-nam | Lô C | Chưa có | S190 |

| vung-canh-nam | Vùng cánh | Chưa có | S191 |

| soi-canh-nam | Soi cánh | Chưa có | S191 |

| luoi-nhan-nam | Lưới nhân | Chưa có | S192 |

| the-hang-nam | Thẻ hàng | Chưa có | S192 |

| the-cot-nam | Thẻ cột | Chưa có | S192 |

| luoi-khu-nam | Lưới khu | Chưa có | S198 |

| che-do-nam | Thẻ chế độ | Chưa có | S198 |

| xoa-khu-nam | Xóa khu | Chưa có | S198 |

| giot-mua-nam | Giọt nước | Chưa có | S122, S138 |

| hoa-lich-nam | Hoa lịch | Chưa có | S222 |
| the-qua-nam | Thẻ quả | Chưa có | S228 |
| day-a-nam | Dãy A | Chưa có | S250 |
| day-b-nam | Dãy B | Chưa có | S250 |
| day-c-nam | Dãy C | Chưa có | S250 |
| kiem-day-nam | Thẻ kiểm | Chưa có | S250 |
| mep-ho-nam | Mép hồ | Chưa có | S264 |
| bong-lan-nam | Bóng lăn | Chưa có | S265 |
| voi-nuoc-nam | Vòi nước | Chưa có | S291 |
| luong-a-nam | Luống A | Chưa có | S291 |
| luong-b-nam | Luống B | Chưa có | S291 |
| luong-c-nam | Luống C | Chưa có | S291 |
| vach-qua-nam | Vạch qua | Chưa có | S292 |
| ban-hai-nam | Bạn 2 | Chưa có | S292 |
| hang-a-nam | Hàng A | Chưa có | S300 |
| hang-b-nam | Hàng B | Chưa có | S300 |
| chay-pho-nam | Chạy | Chưa có | S300 |

| sach-bia-nam | Sách bìa | Chưa có | S318 |
| la-loi-nam | Lá lối | Chưa có | S319 |
| mieng-gio-nam | Miệng giỏ | Chưa có | S320 |
| qua-mau-nam | Quả mẫu | Chưa có | S320 |
| lai-trai-nam | Lái trái | Chưa có | S349 |
| lai-thang-nam | Lái thẳng | Chưa có | S349 |
| lai-phai-nam | Lái phải | Chưa có | S349 |
| xoay-gio-nam | Xoáy | Chưa có | S349 |
| ben-gio-nam | Bến | Chưa có | S349 |
| ke-mot-nam | Kệ một | Chưa có | S350 |
| ke-hai-nam | Kệ hai | Chưa có | S350 |
| ke-ba-nam | Kệ ba | Chưa có | S350 |
| ben-khach-nam | Bến khách | Chưa có | S367 |
| cong-soi-nam | Công tắc soi | Chưa có | S368 |
| vong-sang-nam | Vòng sáng | Chưa có | S368 |
| bac-giua-nam | Bậc giữa | Chưa có | S369 |
| tram-a-nam | Trạm A | Chưa có | S399 |
| tram-b-nam | Trạm B | Chưa có | S399 |
| tram-c-nam | Trạm C | Chưa có | S399 |
| the-gio-nam | Thẻ giờ | Chưa có | S399 |
| the-tuyen-nam | Thẻ tuyến | Chưa có | S399 |
| luoi-den-nam | Lưới đèn | Chưa có | S400 |
| chuyen-den-nam | Chuyển | Chưa có | S400 |
| xoa-den-nam | Xóa | Chưa có | S400 |

| phao-nghi-nam | Phao nghỉ | Chưa có | S422 |
| cong-a-nam | Công tắc A | Chưa có | S423 |
| cong-b-nam | Công tắc B | Chưa có | S423 |
| giot-tuoi-nam | Giọt tưới | Chưa có | S424 |
| luc-cheo-nam | Lực chèo | Chưa có | S430 |
| ben-nguoc-nam | Bến ngược | Chưa có | S430 |
| mau-diem-nam | Mẫu điểm | Chưa có | S442 |
| xep-hang-nam | Xếp | Chưa có | S442 |
| ve-tuyen-nam | Vé tuyến | Chưa có | S469 |
| cua-xe-nam | Cửa xe | Chưa có | S469 |
| sach-ngay-nam | Sách ngày | Chưa có | S487 |
| gio-giua-nam | Giỏ giữa | Chưa có | S488 |
| gio-phai-nam | Giỏ phải | Chưa có | S488 |
| qua-can-nam | Quả cân | Chưa có | S488 |
| hen-b-nam | Hẹn B | Chưa có | S489 |
| bang-ben-nam | Bảng bến | Chưa có | S493 |
| mau-den-nam | Mẫu đến | Chưa có | S493 |

| bong-chuyen-sau | Bóng chuyền | Chưa có | S041 |
| moc-goc-sau | Mốc góc | Chưa có | S042 |
| bang-sen-sau | Bảng sen | Chưa có | S048 |
| ben-sen-sau | Bến | Chưa có | S048 |
| xoa-sen-sau | Xóa | Chưa có | S048 |
| bong-nay-sau | Bóng nảy | Chưa có | S049 |
| gio-mot-sau | Gió một | Chưa có | S049 |
| gio-hai-sau | Gió hai | Chưa có | S049 |
| gio-ba-sau | Gió ba | Chưa có | S049 |
| the-huong-sau | Thẻ hướng | Chưa có | S050 |
| the-dai-sau | Thẻ dài | Chưa có | S050 |
| nut-moi-sau | Nút mới | Chưa có | S050, S494, S500 |
| hoa-canh-sau | Hoa cánh | Chưa có | S066 |
| mat-na-sau | Mặt nạ | Chưa có | S071 |
| phao-nuoc-sau | Phao nước | Chưa có | S072 |
| ve-ga-sau | Vé ga | Chưa có | S073 |
| khach-cu-sau | Khách cũ | Chưa có | S073 |
| cua-ga-sau | Cửa ga | Chưa có | S073 |
| gui-thu-sau | Gửi | Chưa có | S100 |
| ma-thu-sau | Mã thư | Chưa có | S100 |
| tra-thu-sau | Trả | Chưa có | S100 |

| nut-chuyen-sau | Nút chuyền | Chưa có | S041 |
| bang-nhip-sau | Bảng nhịp | Chưa có | S140 |
| thu-sau | Nút thu | Chưa có | S141 |
| phim-hai-sau | Phím 2 | Chưa có | S141 |
| nghi-sau | Nghỉ | Chưa có | S141 |
| phao-hai-sau | Phao | Chưa có | S142 |
| tau-b-sau | Tàu 12 | Chưa có | S142 |
| tau-c-sau | Tàu 21 | Chưa có | S142 |
| not-giua-sau | Nốt giữa | Chưa có | S149 |
| not-phai-sau | Nốt phải | Chưa có | S149 |
| do-dai-bien-sau | Độ dài | Chưa có | S150 |
| huong-bien-sau | Hướng | Chưa có | S150 |
| phao-dich-sau | Phao | Chưa có | S150 |
| phao-dinh-sau | Phao | Chưa có | S173 |
| bang-net-sau | Bảng nét | Chưa có | S199 |
| xoa-net-sau | Xóa nét | Chưa có | S199 |
| tam-quay-sau | Tâm quay | Chưa có | S199 |
| sach-dau-sau | Sách dấu | Chưa có | S334 |
| sach-b-sau | Sách B | Chưa có | S334 |
| sach-c-sau | Sách C | Chưa có | S334 |
| khoanh-cut-sau | Mốc vàng | Chưa có | S335 |
| bang-mot-chieu-sau | Bảng đường | Chưa có | S335 |
| qua-mot-sau | Quả 1 | Chưa có | S336 |
| qua-hai-sau | Quả 2 | Chưa có | S336 |
| qua-ba-sau | Quả 3 | Chưa có | S336 |
| phao-troi-sau | Phao | Chưa có | S341, S392 |
| vong-neo-sau | Vòng an toàn | Chưa có | S341 |
| chot-neo-sau | Chốt neo | Chưa có | S341 |
| ke-cap-sau | Kệ sách | Chưa có | S342 |
| dich-gio-sau | Vạch đích | Chưa có | S392 |
| sach-cap-sau | Sách | Chưa có | S342 |
| bac-bien-sau | Bậc | Chưa có | S377 |
| tram-a-sau | Trạm A | Chưa có | S391 |
| tram-b-sau | Trạm B | Chưa có | S391 |
| tram-c-sau | Trạm C | Chưa có | S391 |
| sach-chan-sau | Sách | Chưa có | S217 |
| hoa-luong-sau | Hoa | Chưa có | S230 |
| binh-hai-sau | Bình | Chưa có | S232 |
| nuoc-hai-sau | Giọt nước | Chưa có | S232 |
| nuoc-keo-sau | Giọt nước | Chưa có | S267 |
| coc-trai-sau | Cọc trái | Chưa có | S280 |
| coc-phai-sau | Cọc phải | Chưa có | S280 |
| dau-khan-sau | Dấu khẩn | Chưa có | S282 |
| ban-kiem-sau | Bàn kiểm | Chưa có | S282 |
| luoi-pixel-sau | Lưới điểm ảnh | Chưa có | S200 |
| hoan-tac-sau | Hoàn tác | Chưa có | S200 |

| trung-am-sau | Trứng | Chưa có | S416 |
| giay-kho-sau | Giấy sạch | Chưa có | S417 |
| giay-uot-sau | Giấy ướt | Chưa có | S417 |
| giay-ban-sau | Giấy bẩn | Chưa có | S417 |
| gio-den-sau | Giờ | Chưa có | S431 |
| trung-vong-sau | Trứng | Chưa có | S432 |
| sau-vong-sau | Sâu | Chưa có | S432 |
| nhong-vong-sau | Nhộng | Chưa có | S432 |
| buom-vong-sau | Bướm hình | Chưa có | S432 |
| diem-hai-sau | Điểm 2 | Chưa có | S494 |
| diem-bon-sau | Điểm 4 | Chưa có | S494 |
| diem-sau-sau | Điểm 6 | Chưa có | S494 |
| muon-a-sau | Bạn A | Chưa có | S495 |
| muon-b-sau | Bạn B | Chưa có | S495 |
| muon-c-sau | Bạn C | Chưa có | S495 |
| tra-sach-sau | Trả | Chưa có | S495 |
| kien-hai-sau | Kiện 2 | Chưa có | S496 |
| kien-bon-sau | Kiện 4 | Chưa có | S496 |
| kien-sau-sau | Kiện 6 | Chưa có | S496 |
| chot-xe-sau | Xong | Chưa có | S496 |
| bang-so-sau | Bảng số | Chưa có | S500 |
| kiem-so-sau | Kiểm | Chưa có | S500 |
| loi-so-sau | Lỗi cột | Chưa có | S500 |
| bang-mach-sau | Bảng dây | Chưa có | S415 |
| den-a-sau | Đèn A | Chưa có | S431 |
| den-b-sau | Đèn B | Chưa có | S431 |

| den-mach-sau | Đèn | Chưa có | S415 |
| the-che-sau | Thẻ che | Chưa có | S500 |

## Nhân vật dùng lại

Có 25 bộ nhân vật và 24 phông nền. Thẻ số, Giỏ sao, Ngọc, Chuông, Đồng hồ, Đèn và Ổ khóa đã nằm ở `nhan-vat/`. Dùng lại các bộ này khi lập kế hoạch. Tên A và B chỉ hai vai cùng dùng một bộ hình.

| Nhân vật | Mã trong nhan-vat |
|---|---|
| Thỏ | tho |
| Rùa | rua |
| Bạn nhỏ | ban-nho |
| Bạn đồng hành | ban-dong-hanh |
| Ong | ong |
| Cá | ca |
| Ếch | ech |
| Thuyền buồm | thuyen-buom |
| Xe nhỏ | xe-nho |
| Rô-bốt | ro-bot-nho |
| Cáo | cao |
| Cú | cu |
| Chim sẻ | chim-se |
| Đèn | den |
| Mầm cây | mam-cay |
| Nốt nhạc | not-nhac |
| Chuông | chuong |
| Bút vẽ | but-ve |
| Mặt Trời | mat-troi |
| Đồng hồ | dong-ho |
| Ngọc | vien-ngoc |
| Thẻ số | the-so |
| Bướm | buom |
| Giỏ sao | gio-sao |
| Ổ khóa | o-khoa |

## Đợt 1 · Tài nguyên tạm

Giữ riêng 19 mã và 22 SVG của M. Thư mục dot-1 có 51 mã, 66 SVG. Tâm tính từ góc trên trái. Thay hình theo phong cách 3D chibi, giữ nguyên khung và tâm. Trạng thái từ trái sang phải theo thứ tự trang phục.

| Mã | Tên | Khung | Tâm | Trạng thái | Vùng chạm | Bài |
|---|---|---|---|---|---|---|
| chon2 | Chọn 2 | 90×62 | 45, 31 | Chọn 2 | Phần tô đặc | S057, S203, S209, S454 |
| chon4 | Chọn 4 | 90×62 | 45, 31 | Chọn 4 | Phần tô đặc | S205, S209, S260, S310, S353, S355, S357, S407, S455 |
| chon5 | Chọn 5 | 90×62 | 45, 31 | Chọn 5 | Phần tô đặc | S304, S454 |
| chon6 | Chọn 6 | 90×62 | 45, 31 | Chọn 6 | Phần tô đặc | S057, S202, S203, S204, S205, S206, S208, S209, S260, S304, S310, S353, S355, S357, S405, S407, S455 |
| chon7 | Chọn 7 | 90×62 | 45, 31 | Chọn 7 | Phần tô đặc | S208, S405 |
| chon9 | Chọn 9 | 90×62 | 45, 31 | Chọn 9 | Phần tô đặc | S204, S206 |
| chon10 | Chọn 10 | 90×62 | 45, 31 | Chọn 10 | Phần tô đặc | S202 |
| hong | Ô hồng | 94×94 | 47, 47 | Ô hồng | Phần tô đặc | S259, S302, S307 |
| doc | Dốc trượt | 180×210 | 90, 105 | Dốc trượt | Mặt dốc nhận bấm để xem gợi ý | S006 |
| suoi | Suối | 120×120 | 60, 60 | Suối | Mốc tọa độ, không bắt va chạm | S009 |
| lan | Năm cổng | 330×58 | 165, 29 | Năm cổng | Mốc tọa độ, không bắt va chạm | S308 |
| trams | Ba trạm | 280×50 | 140, 25 | Ba trạm | Mốc tọa độ, không bắt va chạm | S359 |
| bong-nang | Bóng nắng | 120×20 | 60, 10 | Bóng nắng | Mốc tọa độ, không bắt va chạm | S406 |
| nha | Nhà Thỏ | 88×72 | 44, 36 | Nhà Thỏ | Theo phần hình đặc | S003 |
| rem-do | Rèm sân khấu | 134×145 | 67, 72.5 | Rèm sân khấu | Theo phần hình đặc | S053, S056 |
| nui | Núi | 110×68 | 55, 34 | Núi | Theo phần hình đặc | S057 |
| bien | Biển | 114×60 | 57, 30 | Biển | Theo phần hình đặc | S057 |
| dau | Điểm hẹn | 44×44 | 22, 22 | Điểm hẹn | Theo phần hình đặc | S008, S058, S108, S110, S154, S158, S159, S160, S210 |
| mua | Bốn mùa | 286×44 | 143, 22 | Bốn mùa | Theo phần hình đặc | S060 |
| keo-do | Kẹo | 376×82 | 188, 41 | Chờ chia / Hai phần năm viên / Hai phần ba viên | Theo phần hình đặc | S202 |
| to-bon | Nhóm bốn | 360×66 | 180, 33 | Hai nhóm dư một / Một nhóm dư hai / Chờ xếp | Theo phần hình đặc | S204 |
| bac-tong | Đường cộng | 344×100 | 172, 50 | Đường cộng | Theo phần hình đặc | S205 |
| la-so | Lá năm và mười | 296×56 | 148, 28 | Lá năm và mười | Theo phần hình đặc | S206 |
| uoc-so | Hàng số | 357×44 | 178.5, 22 | Hàng số | Theo phần hình đặc | S208 |
| tinh-cap | Cặp số | 176×54 | 88, 27 | Cặp số | Theo phần hình đặc | S210, S310 |
| chot-do | Thanh chốt | 110×92 | 55, 46 | Đóng / Mở | Không bắt chạm, mở theo tín hiệu | S260, S304 |
| vong-an | Vòng an toàn | 268×268 | 134, 134 | Đường tròn | Khoảng cách đến tâm nhỏ hơn 130 | S257 |
| cong-do | Cửa nâng | 94×98 | 47, 49 | Đóng / Mở | Không bắt chạm, mở khi đủ điều kiện | S256, S354 |
| sao-cau | Nhịp sao | 76×58 | 38, 29 | Nhịp sao | Theo phần hình đặc | S356 |
| dao-xanh | Đảo | 144×88 | 72, 44 | Đảo | Theo phần hình đặc | S355 |
| nhac-bac | Ba bậc nhạc | 180×92 | 90, 46 | Ba bậc nhạc | Theo phần hình đặc | S357 |
| do-duong | Cách đo | 255×44 | 127.5, 22 | Hai cách chọn | Bảng chỉ dẫn, cảm biến xét toàn sân khấu | S404 |
| ban-do | Bản đồ | 336×156 | 168, 78 | Đoạn trái 4 cm / Hai đường / Đoạn phải 6 cm | Thả hoặc giữ trên sân khấu, không xét vị trí | S404 |
| tuan | Lịch tuần | 350×46 | 175, 23 | Lịch tuần | Theo phần hình đặc | S405 |
| vuon-o | Vườn | 198×132 | 99, 66 | Bốn hàng bốn ô / Bốn hàng sáu ô | Theo phần hình đặc | S407 |
| hop-giay | Hộp giấy | 94×74 | 47, 37 | Hộp giấy | Theo phần hình đặc | S408 |
| chai-nhua | Chai nhựa | 72×90 | 36, 45 | Chai nhựa | Theo phần hình đặc | S408 |
| cot-nuoc | Thước nước | 64×186 | 32, 93 | Thước nước | Theo phần hình đặc | S403, S409 |
| gio-3 | Giỏ 3 quả | 126×94 | 63, 47 | Giỏ 3 quả | Theo phần hình đặc | S452 |
| gio-7 | Giỏ 7 quả | 126×94 | 63, 47 | Giỏ 7 quả | Theo phần hình đặc | S452 |
| phieu-a | Vé A | 82×54 | 41, 27 | Vé A | Theo phần hình đặc | S453 |
| phieu-b | Vé B | 82×54 | 41, 27 | Vé B | Theo phần hình đặc | S453 |
| phieu-1 | Vé 1 | 82×54 | 41, 27 | Vé 1 | Theo phần hình đặc | S456 |
| phieu-2 | Vé 2 | 82×54 | 41, 27 | Vé 2 | Theo phần hình đặc | S456 |
| phieu-3 | Vé 3 | 82×54 | 41, 27 | Vé 3 | Theo phần hình đặc | S456 |
| so-tam | Thẻ 8 | 90×62 | 45, 31 | Thẻ 8 | Theo phần hình đặc | S454 |
| hat-mam | Hạt giống | 114×78 | 57, 39 | Bốn hạt / Sáu hạt | Theo phần hình đặc | S455 |
| doi-xung | Hàng thẻ | 334×74 | 167, 37 | 1 2 trống trống / 1 2 2 trống / 1 2 2 1 | Theo phần hình đặc | S458 |
| diem-7 | Điểm 7 | 82×80 | 41, 40 | Chưa chấm / Đã phân loại | Theo phần hình đặc | S459 |
| diem-8 | Điểm 8 | 82×80 | 41, 40 | Chưa chấm / Đã phân loại | Theo phần hình đặc | S459 |
| diem-9 | Điểm 9 | 82×80 | 41, 40 | Chưa chấm / Đã phân loại | Theo phần hình đặc | S459 |

Mốc vàng dùng lại mã moc ở S004, S010, S106, S109, S254, S255, S256, S257, S258, S306, S309, S354, S356, S358, S359, S360.

## Đợt 1b · Danh sách riêng để D rà

Giữ bộ hình gốc của 10 bài đầu nhóm. Dùng lại ba mã của M với tâm, khung và bản SVG gốc. Các bảng Đợt mẫu và Đợt 1 ở trên vẫn thống kê theo lô cũ.

- S151 dùng `dich`, 32×224, tâm (16, 112), một trạng thái. Xe về tâm vạch ở (−80, 80). Vạch hiển thị ở 40%.
- S351 dùng `cong-do`, 94×98, tâm (47, 49), hai trạng thái đóng và mở. Cổng chỉ đổi khi đủ ba điểm trong hạn. Ngọc dùng khoảng cách đến con trỏ dưới 25 bước.
- S401 dùng `bong-nang`, 120×20, tâm (60, 10), một trạng thái. Bóng co giãn theo giờ, không bắt chạm.

Các chi tiết cần thêm trong phong cách cũ được dựng trong `art.js`. Không còn vật thiếu để chơi. Danh sách dưới đây giúp D đối chiếu nếu muốn thay hình về sau. Mỗi hình có khung 80×80, tâm (40, 40), một trạng thái và dùng riêng trong 10 bài này. Các tên tham chiếu bên dưới không cộng vào 70 mã và 88 SVG của M.

| Bài | Chi tiết | Vị trí và vùng tương tác |
|---|---|---|
| S001 | Bến có cờ | Tách bến khỏi phông. Bấm phần đặc của cờ, chữ hoặc cầu tàu tại (174, 100). Tàu chạm bến khi tới (140, 80). |
| S051 | Giọt nước | Bấm phần đặc ở (−139, 40). Mặt Trời lấy từ S401. |
| S151 | Góc 60 và Góc 90 | Hai mặt nút bo góc, vùng đặc x từ 1 đến 79 và y từ 10 đến 70 trong khung. |
| S201 | Thêm, Bớt và Giỏ | Dùng lại khuôn nút của S151. Giỏ lấy từ S301, thêm nhãn, chỉ báo số quả. |
| S251 | Nhiệt kế | Khi nhấn giữ trên sân khấu, nhiệt kế di chuyển theo chiều dọc ở x = −78. Mốc y = 0 ứng với 30 °C. |
| S351 | Đồng hồ | Biểu tượng ở (177, 135), đọc số giây tại ô Còn lại. Không bắt chạm. |
| S401 | Mây | Trôi sang trái theo giờ. Không bắt chạm. |
| S451 | Kiện, Giỏ nhẹ, Giỏ nặng và Dãy trống | Kiện tới x = −160 hoặc 160 theo khối lượng. Hai giỏ dùng thân giỏ S301, có nhãn riêng. Nút Trống ở (−46, 126) dùng khuôn nút S151. |

S101 và S351 dùng lại bạn máy của S451. S301 dùng đèn của S251. Đèn, giỏ và bạn máy giữ nguyên hình cơ sở.
