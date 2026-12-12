/***********************************************
> Locket Gold • Nguyễn Văn Trường (@06_chunn)
> Cá nhân hóa cho Locket: giữ nguyên filter/khung mới nhất từ server,
> mở khóa Gold, Video dài, Camera Styles, AI Looks & Photobooth.
***********************************************/

var CHUNN_CAPTION_NEWS_ENABLED = ("true" === "true");
var CHUNN_BASE_URL = "https://chunn-suite.hoortoo-nvt.workers.dev";
var CHUNN_FIREBASE_PROJECT_NUMBER = "";
if (CHUNN_BASE_URL.indexOf("__CHUNN_") === 0) {
  CHUNN_BASE_URL = "https://chunn-suite.hoortoo-nvt.workers.dev";
}
var CHUNN_WIDGET_FRAME_URL = "https://chunn-suite.hoortoo-nvt.workers.dev/assets/frame_gold_royal.png";
if (!CHUNN_WIDGET_FRAME_URL || CHUNN_WIDGET_FRAME_URL.indexOf("__CHUNN_") === 0) {
  CHUNN_WIDGET_FRAME_URL = CHUNN_BASE_URL + "/assets/frame_gold_royal.png";
}

var CHUNN_ASSET_VERSION = "2.2.50";

var CHUNN_PB_DATA = {"groups":[{"id":"group_idol","title":{"vi":"Chụp Cùng Idol ⭐","en":"Take Photo With Idol ⭐"},"filter_ids":["ai_idol_admin","ai_idol_domixi","ai_idol_jack","ai_idol_sontung","ai_idol_atus","ai_idol_lyly","ai_idol_phuongly","ai_idol_tlinh","ai_idol_hieuthuhai","ai_idol_quanghung","ai_idol_rhyder","ai_idol_denvau","ai_idol_gdragon","ai_idol_lisa","ai_idol_jennie","ai_idol_rose","ai_idol_messi","ai_idol_ronaldo","ai_idol_neymar","pb_khung1_luffy","pb_khung1_spiderred","pb_khung1_shin_chan","pb_khung4_shin1","pb_khung4_shin2","pb_khung4_shin3","ai_idol_eimi_fukada","ai_idol_shigeo_tokuda","ai_idol_isaac","ai_idol_bich_phuong","ai_idol_amee","ai_idol_truong_giang","ai_idol_sora_aoi","ai_idol_yui_hatano"]},{"id":"group_pb4","title":{"vi":"Khung 4 Tấm • Studio","en":"4-Cut Studio"},"filter_ids":["pb_khung4_4cut","pb_khung4_berry_days","pb_khung4_cham_bi","pb_khung4_cham_bi_den","pb_khung4_christmas_palette","pb_khung4_denim_ripped_2x2","pb_khung4_dream_cream","pb_khung4_equinox","pb_khung4_fairy_film","pb_khung4_film","pb_khung4_foto_lush","pb_khung4_happy_birthday","pb_khung4_happy_snap","pb_khung4_holo_4cut","pb_khung4_i_love_you","pb_khung4_inspire_arena","pb_khung4_likeble","pb_khung4_merry_christmas","pb_khung4_mimi","pb_khung4_my_vault","pb_khung4_photoism","pb_khung4_razzle","pb_khung4_ripped_paper_4cut","pb_khung4_scrapbook","pb_khung4_scrapbook_do","pb_khung4_scrapbook_ripped_4cut","pb_khung4_shin1","pb_khung4_shin2","pb_khung4_shin3","pb_khung4_sky_diary","pb_khung4_smile","pb_khung4_so_cool","pb_khung4_soulmate_film","pb_khung4_twinkle_booth","pb_khung4_your_title","pb_new_cherry_bow_4cut","pb_new_blue_denim_4cut","pb_new_campus_diary_4cut","pb_new_film_1999_4cut","pb_new_lucky_tet_4cut","pb_new_matcha_cafe_4cut","pb_new_night_star_4cut","pb_new_ocean_glass_4cut","pb_new_tet_cute_4cut","pb_new_tet_modern_4cut"]},{"id":"group_pb2","title":{"vi":"Khung Đôi 2 Tấm 💞","en":"2-Cut Couple 💞"},"filter_ids":["pb_khung2_anhco","pb_khung2_anhdep","pb_khung2_camera_pic","pb_khung2_di_choi_thoi","pb_khung2_dieu_em_uoc_ao","pb_khung2_khi_e_vang","pb_khung2_khi_tinh_iu_den","pb_khung2_ki_niem","pb_khung2_len_do","pb_khung2_love_postcard","pb_khung2_may_anh","pb_khung2_merry_christmas","pb_khung2_outfit","pb_khung2_Polaroid_vintage","pb_khung2_soulmate","pb_khung2_thang_ngay_ben_nhau","pb_khung2_thelove","pb_khung2_thu_tinh","pb_khung2_tin_nong","pb_new_cherry_bow_2cut","pb_new_blue_denim_2cut","pb_new_campus_diary_2cut","pb_new_film_1999_2cut","pb_new_lucky_tet_2cut","pb_new_matcha_cafe_2cut","pb_new_night_star_2cut","pb_new_ocean_glass_2cut","pb_new_tet_cute_2cut","pb_new_tet_modern_2cut"]},{"id":"group_pb3","title":{"vi":"Khung 3 Tấm • Kỷ Niệm","en":"3-Cut Memories"},"filter_ids":["pb_khung3_christmas1","pb_khung3_christmas2","pb_khung3_christmas3","pb_khung3_da_bao","pb_khung3_google","pb_khung3_hen_nha","pb_khung3_hoi_ban_than","pb_khung3_love_so_much","pb_khung3_memory","pb_khung3_mothaiba","pb_khung3_ngay_mai_tuoi_sang","pb_khung3_photo_iphone","pb_khung3_photodump","pb_khung3_Polaroid","pb_khung3_polaroid2","pb_khung3_taste_of_love","pb_khung3_Vinyl","pb_khung3_we_are_friend","pb_new_cherry_bow_3cut","pb_new_blue_denim_3cut","pb_new_campus_diary_3cut","pb_new_film_1999_3cut","pb_new_lucky_tet_3cut","pb_new_matcha_cafe_3cut","pb_new_night_star_3cut","pb_new_ocean_glass_3cut","pb_new_tet_cute_3cut","pb_new_tet_modern_3cut"]},{"id":"group_uni","title":{"vi":"Đại Học Việt Nam 🎓","en":"Universities 🎓"},"filter_ids":["pb_uni_uth","pb_uni_hcmut","pb_uni_fpt","pb_uni_ueh","pb_uni_vlu","pb_uni_hutech","pb_uni_ou","pb_uni_neu","pb_uni_ftu"]},{"id":"group_city","title":{"vi":"Tỉnh Thành Việt Nam 🇻🇳","en":"Vietnam Cities 🇻🇳"},"filter_ids":["pb_city_59_sg","pb_city_29_hn","pb_city_43_dn","pb_city_82_kt","pb_city_49_dl","pb_city_75_hue","pb_city_65_ct","pb_city_15_hp","pb_city_72_vt","pb_city_14_qn","pb_city_35_nb","pb_city_36_th","pb_city_37_na","pb_city_79_kh","pb_city_86_bt","pb_city_81_gl","pb_city_66_dt","pb_city_67_ag"]},{"id":"group_noel","title":{"vi":"Giáng Sinh Noel 🎄","en":"Christmas Noel 🎄"},"filter_ids":["pb_noel_santa","pb_noel_winter","pb_noel_ginger","pb_noel_tree","pb_noel_rudolph","pb_noel_cafe","pb_noel_starry","pb_noel_nutcracker","pb_noel_retro"]},{"id":"group_tet","title":{"vi":"Tết 2027 & Lễ Hội 🧧","en":"Tet 2027 🧧"},"filter_ids":["pb_lixi_nho","pb_lixi_vua","pb_lixi_full","pb_lixi_viec","pb_tet_xua","pb_tet_lixi","pb_tet_lich","pb_tet_dao","pb_tet_mualan","pb_tet_mai","pb_tet_banhchung","pb_tet_cungdinh","pb_tet_y2k","pb_tet_cyber","pb_tet_polaroid","pb_tet_ticket","pb_tet_cassette","pb_tet_arcade","pb_tet_chrome","pb_tet_film","pb_tet_cafe","pb_tet_meme","pb_khung2_tet_doi_a","pb_khung2_tet_doi_b","pb_khung3_tet_ba_a","pb_khung3_tet_ba_b","pb_khung4_tet_bon_a","pb_khung4_tet_bon_b"]},{"id":"group_cmt","title":{"vi":"Trend & Meme 💬","en":"Trend & Meme 💬"},"filter_ids":["cmt_anhdim","cmt_binh_luan_minh_tue","cmt_chi_can_mot_vet_xuoc","cmt_chuano","cmt_dichup","cmt_duanma","cmt_flash","cmt_locket","cmt_phai_luon_tu_te","cmt_posst","cmt_siuu","cmt_sontung","cmt_xinh"]},{"id":"group_cute","title":{"vi":"Cute & Pastel ✨","en":"Cute & Pastel ✨"},"filter_ids":["pb_khung1_anh_hellokitty_v_sao","pb_khung1_anh_tho","pb_khung1_cute","pb_khung1_cute_fruit","pb_khung1_hello_kitty_hong_pastel","pb_khung1_hello_kitty_pastel_ngot_ngao","pb_khung1_hoa_pastel_vien_xanh_xinh","pb_khung1_khong_gian_xanh_pastel","pb_khung1_meow","pb_khung1_ngoi_sao_hong_pastel","pb_khung1_pastel_so_hai_cau","pb_khung1_pastel_vien_ren","pb_khung1_photobooth_cute","pb_khung1_sao_nen_trang","pb_khung1_shin_chan","pb_khung1_sunshine","pb_new_cherry_bow_1cut","pb_new_blue_denim_1cut","pb_new_campus_diary_1cut","pb_new_film_1999_1cut","pb_new_lucky_tet_1cut","pb_new_matcha_cafe_1cut","pb_new_night_star_1cut","pb_new_ocean_glass_1cut","pb_new_tet_cute_1cut","pb_new_tet_modern_1cut"]},{"id":"group_film","title":{"vi":"Film Retro & Cá Tính 🎞️","en":"Film & Vintage 🎞️"},"filter_ids":["pb_khung1_99_phan_tram_co_the_la_ngai","pb_khung1_ban_la_gi_ma_toi_phai_ban_tam","pb_khung1_Camera_iPhone","pb_khung1_camfuji","pb_khung1_card","pb_khung1_chua_som","pb_khung1_chuong_cuoi","pb_khung1_color","pb_khung1_dech_quan_tam","pb_khung1_denim_ripped","pb_khung1_dia","pb_khung1_film_nostalgia","pb_khung1_frame_classic_pb","pb_khung1_han_toan","pb_khung1_hoang_tu_am_o","pb_khung1_hoi_chieu_troi_mua","pb_khung1_ins","pb_khung1_iphone","pb_khung1_kho_do_danh","pb_khung1_khong_buong","pb_khung1_khong_can_ai_duyet","pb_khung1_khong_tin_dan_ong","pb_khung1_locket","pb_khung1_locket_camera","pb_khung1_loi_cua_tao_a","pb_khung1_luffy","pb_khung1_mat_tin_hieu","pb_khung1_maytinh","pb_khung1_me_con_dien","pb_khung1_menu_ios","pb_khung1_met5_ma_cai_toi5m1","pb_khung1_mo_long_lan_nao_la_du_ma_lan_do","pb_khung1_nen_mua","pb_khung1_noi_ko_buon_la_noi_doi","pb_khung1_ong_troi_that_bat_cong","pb_khung1_ptb","pb_khung1_sinh_nhat_hello_kitty","pb_khung1_song_basic","pb_khung1_spiderred","pb_khung1_spotify_hong","pb_khung1_spotifyPC","pb_khung1_tao_song_sao","pb_khung1_thieu_vang_ngot_ngao_cua_em","pb_khung1_tivi","pb_khung1_tuyet_vong","pb_khung1_uoc_gi_buon_cung_ra_tien","pb_khung1_xanh_tay_sao_vang","pb_khung1_xinh_gai_tinh_quai","pb_khung1_y2k_silver_holo","pb_khung1_yeu_giau_chu_co_phai_yeu_dau_dau_ma_doi_ghen"]},{"id":"group_love","title":{"vi":"Love & Couple 💖","en":"Love & Couple 💖"},"filter_ids":["pb_khung1_ki_niem_tuoi_dep","pb_khung1_love_e_nhiu","pb_khung1_oi_tinh_yeu","pb_khung1_selflove","pb_khung1_the_gioi_cua_2_ta","pb_khung1_thu_tinh"]}],"items":[["pb_lixi_nho","Lì Xì Vui (1K–50K)","pb4"],["pb_lixi_vua","Lì Xì Xịn (10K–200K)","pb4"],["pb_lixi_full","Gacha Nhân Phẩm (Full)","pb4"],["pb_lixi_viec","Thẻ Thử Thách Tết","pb4"],["cmt_anhdim","Bạn Thân Giữ Ảnh Dìm","cmt"],["cmt_binh_luan_minh_tue","Trend Tíc Tóc","cmt"],["cmt_chi_can_mot_vet_xuoc","Chỉ Cần Một Vết Xước","cmt"],["cmt_chuano","Đừng Khinh Thường Hoa","cmt"],["cmt_dichup","Chụp 3 Tấm Lựa 3 Tiếng","cmt"],["cmt_duanma","Dự án ma","cmt"],["cmt_flash","Flash Đổi Nhân Cách","cmt"],["cmt_locket","Locket Việt Nam","cmt"],["cmt_phai_luon_tu_te","Phải Luôn Tử Tế","cmt"],["cmt_posst","Tấm Cuối Đáng Đăng","cmt"],["cmt_siuu","Ronaldo SIUUU","cmt"],["cmt_sontung","Sơn Tùng MTP","cmt"],["cmt_xinh","Ai Cho Xinh Vậy","cmt"],["pb_khung1_99_phan_tram_co_the_la_ngai","99% Cơ Thể Là Ngại","film"],["pb_khung1_anh_hellokitty_v_sao","Hello Kitty & Sao","cute"],["pb_khung1_anh_tho","Ảnh Thờ 🤡","cute"],["pb_khung1_ban_la_gi_ma_toi_phai_ban_tam","Bạn Là Gì?","film"],["pb_khung1_Camera_iPhone","Camera iPhone","film"],["pb_khung1_camfuji","Fuji Film","film"],["pb_khung1_card","Thẻ Thanh Xuân","film"],["pb_khung1_chua_som","Chửa Sớm","film"],["pb_khung1_chuong_cuoi","Chương Cuối Thanh Xuân","film"],["pb_khung1_color","Cầu Vồng Kẹo Ngọt","film"],["pb_khung1_cute","Cute Hết Cứu 🎀","cute"],["pb_khung1_cute_fruit","pb_khung1_cute_fruit","cute"],["pb_khung1_dech_quan_tam","Đếch Quan Tâm","film"],["pb_khung1_denim_ripped","Khung Denim Cá Tính","film"],["pb_khung1_dia","Chiếc Đĩa Kỷ Niệm","film"],["pb_khung1_film_nostalgia","Khung Film Hoài Cổ","film"],["pb_khung1_frame_classic_pb","Photobooth Cổ Điển","film"],["pb_khung1_han_toan","Hận Toán","film"],["pb_khung1_hello_kitty_hong_pastel","Khung Hello Kitty Hồng","cute"],["pb_khung1_hello_kitty_pastel_ngot_ngao","Hello Kitty Ngọt Ngào","cute"],["pb_khung1_hoa_pastel_vien_xanh_xinh","Hoa Xinh Pastel","cute"],["pb_khung1_hoang_tu_am_o","Hoàng Tử Ẩm Ơ","film"],["pb_khung1_hoi_chieu_troi_mua","Hồi Chiều Trời Mưa","film"],["pb_khung1_ins","Instagram Moments","film"],["pb_khung1_iphone","Now Playing","film"],["pb_khung1_kho_do_danh","Khó Dỗ Dành","film"],["pb_khung1_khong_buong","Không Buông","film"],["pb_khung1_khong_can_ai_duyet","Không Cần Ai Duyệt","film"],["pb_khung1_khong_gian_xanh_pastel","Không Gian Xanh","cute"],["pb_khung1_khong_tin_dan_ong","Không Tin Đàn Ông","film"],["pb_khung1_ki_niem_tuoi_dep","Kỷ Niệm Tươi Đẹp","love"],["pb_khung1_locket","Practical Magic 2","film"],["pb_khung1_locket_camera","Locket Camera","film"],["pb_khung1_loi_cua_tao_a","Lỗi Của Tao À?","film"],["pb_khung1_love_e_nhiu","Love Em Nhiều","love"],["pb_khung1_luffy","Truy Nã","film"],["pb_khung1_mat_tin_hieu","No Signal","film"],["pb_khung1_maytinh","Màn Hình Hoài Niệm","film"],["pb_khung1_me_con_dien","Mẹ Con Điên","film"],["pb_khung1_menu_ios","Menu iOS","film"],["pb_khung1_meow","Meow","cute"],["pb_khung1_met5_ma_cai_toi5m1","Mét 5 Mà Cái Tôi 5m1","film"],["pb_khung1_mo_long_lan_nao_la_du_ma_lan_do","Mở Lòng Lần Nào Là Đủ Má Lần Đó","film"],["pb_khung1_nen_mua","Nền Mưa","film"],["pb_khung1_ngoi_sao_hong_pastel","Ngôi Sao Hồng","cute"],["pb_khung1_noi_ko_buon_la_noi_doi","Nói Không Buồn Là Nói Dối","film"],["pb_khung1_oi_tinh_yeu","Ôi, Tình Yêu!","love"],["pb_khung1_ong_troi_that_bat_cong","Ông Trời Thật Bất Công","film"],["pb_khung1_pastel_so_hai_cau","Sò Hải Cẩu Pastel","cute"],["pb_khung1_pastel_vien_ren","Nơ Pastel Viền Ren","cute"],["pb_khung1_photobooth_cute","Photobooth Cute","cute"],["pb_khung1_ptb","MIXTAPE VOIL.1","film"],["pb_khung1_sao_nen_trang","Sao Nền Trắng","cute"],["pb_khung1_selflove","Self Love Club","love"],["pb_khung1_shin_chan","Shin-Chan","cute"],["pb_khung1_sinh_nhat_hello_kitty","Sinh Nhật Hello Kitty","film"],["pb_khung1_song_basic","Sống Basic Cho Đời Cơ Bản","film"],["pb_khung1_spiderred","Nhện Đỏ","film"],["pb_khung1_spotify_hong","Spotify Hồng","film"],["pb_khung1_spotifyPC","Spotify PC","film"],["pb_khung1_sunshine","pb_khung1_sunshine","cute"],["pb_khung1_tao_song_sao","Tao Sống Sao Kệ Tao?","film"],["pb_khung1_the_gioi_cua_2_ta","Thế Giới Của Hai Ta","love"],["pb_khung1_thieu_vang_ngot_ngao_cua_em","Thiếu Vắng Ngọt Ngào Của Em","film"],["pb_khung1_thu_tinh","Thư Tình Gửi Cậu 💌","love"],["pb_khung1_tivi","Ký Ức Màn Hình","film"],["pb_khung1_tuyet_vong","Tuyệt Vọng","film"],["pb_khung1_uoc_gi_buon_cung_ra_tien","Ước Gì Buồn Cũng Ra Tiền","film"],["pb_khung1_xanh_tay_sao_vang","Sao Vàng Xanh","film"],["pb_khung1_xinh_gai_tinh_quai","Xinh Gái Tinh Quái","film"],["pb_khung1_y2k_silver_holo","Khung Y2K Silver Holo","film"],["pb_khung1_yeu_giau_chu_co_phai_yeu_dau_dau_ma_doi_ghen","Yêu Giấu Chứ Có Phải Yêu Dấu","film"],["pb_khung2_anhco","Ký Ức Polaroid","pb2"],["pb_khung2_anhdep","Hai Tấm Xinh Xinh","pb2"],["pb_khung2_camera_pic","Camera Kỷ Niệm","pb2"],["pb_khung2_di_choi_thoi","Hẹn Nhau Đi Chơi","pb2"],["pb_khung2_dieu_em_uoc_ao","Điều Em Ước Ao","pb2"],["pb_khung2_khi_e_vang","Khi Em Vắng Anh","pb2"],["pb_khung2_khi_tinh_iu_den","Khi Tình Yêu Đến","pb2"],["pb_khung2_ki_niem","Kỷ Niệm Chúng Mình","pb2"],["pb_khung2_len_do","Lên Đồ Đi Chơi","pb2"],["pb_khung2_love_postcard","Love Postcard","pb2"],["pb_khung2_may_anh","Góc Máy Thanh Xuân","pb2"],["pb_khung2_merry_christmas","Giáng Sinh Len Ấm","pb2"],["pb_khung2_outfit","Outfit Check","pb2"],["pb_khung2_Polaroid_vintage","Polaroid Vintage","pb2"],["pb_khung2_soulmate","Soulmate","pb2"],["pb_khung2_thang_ngay_ben_nhau","Tháng Ngày Bên Nhau","pb2"],["pb_khung2_thelove","The Love Times","pb2"],["pb_khung2_thu_tinh","Thư Tình Ngọt Ngào","pb2"],["pb_khung2_tin_nong","Tin Nóng Hôm Nay","pb2"],["pb_khung3_christmas1","Giáng Sinh Tuần Lộc","pb3"],["pb_khung3_christmas2","Giáng Sinh Selfie","pb3"],["pb_khung3_christmas3","Ho Ho Ho!","pb3"],["pb_khung3_da_bao","Da Báo","pb3"],["pb_khung3_google","Google: Tình Yêu Là Gì?","pb3"],["pb_khung3_hen_nha","Hẹn Nhau Nha","pb3"],["pb_khung3_hoi_ban_than","Hội Bạn Thân","pb3"],["pb_khung3_love_so_much","Love So Much","pb3"],["pb_khung3_memory","Memory Lane","pb3"],["pb_khung3_mothaiba","Một Hai Ba","pb3"],["pb_khung3_ngay_mai_tuoi_sang","Ngày Mai Tươi Sáng","pb3"],["pb_khung3_photo_iphone","Photo iPhone","pb3"],["pb_khung3_photodump","Photo Dump Hôm Nay ✨","pb3"],["pb_khung3_Polaroid","Polaroid Nhật Ký 📸","pb3"],["pb_khung3_polaroid2","Polaroid Kỷ Niệm","pb3"],["pb_khung3_taste_of_love","Hương Vị Tình Yêu","pb3"],["pb_khung3_Vinyl","Vinyl Memories 🎵","pb3"],["pb_khung3_we_are_friend","Chúng Mình Là Bạn","pb3"],["pb_khung4_4cut","Photobooth 4 ô","pb4"],["pb_khung4_berry_days","Photobooth Berry Days","pb4"],["pb_khung4_cham_bi","Chấm Bi","pb4"],["pb_khung4_cham_bi_den","Chấm Bi Đen","pb4"],["pb_khung4_christmas_palette","Giáng Sinh Tuyết Xanh","pb4"],["pb_khung4_denim_ripped_2x2","Photobooth Denim 4 ô","pb4"],["pb_khung4_dream_cream","Denim & Kem","pb4"],["pb_khung4_equinox","Equinox Studio","pb4"],["pb_khung4_fairy_film","Fairy Film","pb4"],["pb_khung4_film","Cuộn Phim 35mm","pb4"],["pb_khung4_foto_lush","Foto Lush","pb4"],["pb_khung4_happy_birthday","Sinh Nhật Y2K","pb4"],["pb_khung4_happy_snap","Photobooth Happy Snap","pb4"],["pb_khung4_holo_4cut","Photobooth Y2K Holo","pb4"],["pb_khung4_i_love_you","I Love You","pb4"],["pb_khung4_inspire_arena","Inspire Arena","pb4"],["pb_khung4_likeble","Likeble","pb4"],["pb_khung4_merry_christmas","Thư Giáng Sinh","pb4"],["pb_khung4_mimi","Mimi Say Cheese","pb4"],["pb_khung4_my_vault","My Vault","pb4"],["pb_khung4_photoism","Photoism","pb4"],["pb_khung4_razzle","Razzle Dazzle","pb4"],["pb_khung4_ripped_paper_4cut","Photobooth Ripped Paper","pb4"],["pb_khung4_scrapbook","Scrapbook Kỷ Niệm","pb4"],["pb_khung4_scrapbook_do","Scrapbook Đỏ","pb4"],["pb_khung4_scrapbook_ripped_4cut","Photobooth Scrapbook","pb4"],["pb_khung4_shin1","Shin Xanh Tinh Nghịch","pb4"],["pb_khung4_shin2","Shin Hồng Dễ Thương","pb4"],["pb_khung4_shin3","Shin Cam Năng Động","pb4"],["pb_khung4_sky_diary","Photobooth Sky Diary","pb4"],["pb_khung4_smile","Smile!","pb4"],["pb_khung4_so_cool","So Cool","pb4"],["pb_khung4_soulmate_film","Soulmate Film","pb4"],["pb_khung4_twinkle_booth","Twinkle Booth","pb4"],["pb_khung4_your_title","Your Title","pb4"],["pb_uni_uth","UTH • Harvard Bình Thạnh","cute"],["pb_uni_hcmut","Bách Khoa • HCMUT","cute"],["pb_uni_fpt","FPT University","cute"],["pb_uni_ueh","UEH • Kinh Tế TP.HCM","cute"],["pb_uni_vlu","Văn Lang • VLU","cute"],["pb_uni_hutech","HUTECH","cute"],["pb_uni_ou","ĐH Mở • OU","cute"],["pb_uni_neu","KTQD • NEU","cute"],["pb_uni_ftu","Ngoại Thương • FTU","cute"],["pb_city_59_sg","59 • Sài Gòn","film"],["pb_city_29_hn","29 • Hà Nội","film"],["pb_city_43_dn","43 • Đà Nẵng","film"],["pb_city_82_kt","82 • Kon Tum","film"],["pb_city_49_dl","49 • Đà Lạt","film"],["pb_city_75_hue","75 • Huế","film"],["pb_city_65_ct","65 • Cần Thơ","film"],["pb_city_15_hp","15 • Hải Phòng","film"],["pb_city_72_vt","72 • Vũng Tàu","film"],["pb_noel_santa","Merry Christmas • Santa","love"],["pb_noel_winter","Winter Wonderland","love"],["pb_noel_ginger","Gingerbread Bakery","love"],["pb_noel_tree","Deck The Halls","love"],["pb_noel_rudolph","Hello Rudolph","love"],["pb_noel_cafe","Christmas Cafe","love"],["pb_noel_starry","Starry Night Noel","love"],["pb_noel_nutcracker","Nutcracker Workshop","love"],["pb_noel_retro","Retro Noel Pink","love"],["pb_city_14_qn","14 • Quảng Ninh","film"],["pb_city_35_nb","35 • Ninh Bình","film"],["pb_city_36_th","36 • Thanh Hóa","film"],["pb_city_37_na","37 • Nghệ An","film"],["pb_city_79_kh","79 • Khánh Hòa","film"],["pb_city_86_bt","86 • Bình Thuận","film"],["pb_city_81_gl","81 • Gia Lai","film"],["pb_city_66_dt","66 • Đồng Tháp","film"],["pb_city_67_ag","67 • An Giang","film"],["pb_tet_xua","Tết Xưa Hoài Niệm","pb4"],["pb_tet_lixi","Bao Lì Xì May Mắn","pb4"],["pb_tet_lich","Lịch Bloc Mùng 1","pb4"],["pb_tet_dao","Cổng Hoa Đào Bắc","pb4"],["pb_tet_mualan","Múa Lân Trẩy Hội","pb4"],["pb_tet_mai","Mai Vàng Tết Nam","pb4"],["pb_tet_banhchung","Bánh Chưng Đoàn Viên","pb4"],["pb_tet_cungdinh","Tết Cung Đình","pb4"],["pb_tet_y2k","Tết Chill Y2K","pb4"],["pb_tet_cyber","Tết 2027 Cyber","pb4"],["pb_tet_polaroid","Polaroid Tết 2027","pb4"],["pb_tet_ticket","Boarding Pass Tết","pb4"],["pb_tet_cassette","Cassette Giao Thừa","pb4"],["pb_tet_arcade","Tết Arcade Game","pb4"],["pb_tet_chrome","Rich & Lucky Chrome","pb4"],["pb_tet_film","Film Tết 4Cuts","pb4"],["pb_tet_cafe","Pastel Tết Cafe","pb4"],["pb_tet_meme","Tết Không Áp Lực","pb4"],["pb_khung2_tet_doi_a","Tết Có Đôi (2 Tấm)","pb4"],["pb_khung2_tet_doi_b","Besties Tết (2 Tấm)","pb4"],["pb_khung3_tet_ba_a","Trio Besties (3 Tấm)","pb4"],["pb_khung3_tet_ba_b","Tết Chill Ba Đứa (3 Tấm)","pb4"],["pb_khung4_tet_bon_a","Lucky 4-Cuts (4 Tấm)","pb4"],["pb_khung4_tet_bon_b","Hội 4 Đứa Tết (4 Tấm)","pb4"],["pb_new_cherry_bow_1cut","Cherry Bow · 1 ảnh","cute"],["pb_new_cherry_bow_2cut","Cherry Bow · 2 ảnh","pb2"],["pb_new_cherry_bow_3cut","Cherry Bow · 3 ảnh","pb3"],["pb_new_cherry_bow_4cut","Cherry Bow · 4 ảnh","pb4"],["pb_new_blue_denim_1cut","Blue Denim · 1 ảnh","cute"],["pb_new_blue_denim_2cut","Blue Denim · 2 ảnh","pb2"],["pb_new_blue_denim_3cut","Blue Denim · 3 ảnh","pb3"],["pb_new_blue_denim_4cut","Blue Denim · 4 ảnh","pb4"],["pb_new_campus_diary_1cut","Campus Diary · 1 ảnh","cute"],["pb_new_campus_diary_2cut","Campus Diary · 2 ảnh","pb2"],["pb_new_campus_diary_3cut","Campus Diary · 3 ảnh","pb3"],["pb_new_campus_diary_4cut","Campus Diary · 4 ảnh","pb4"],["pb_new_film_1999_1cut","Film 1999 · 1 ảnh","cute"],["pb_new_film_1999_2cut","Film 1999 · 2 ảnh","pb2"],["pb_new_film_1999_3cut","Film 1999 · 3 ảnh","pb3"],["pb_new_film_1999_4cut","Film 1999 · 4 ảnh","pb4"],["pb_new_lucky_tet_1cut","Lộc Tết · 1 ảnh","cute"],["pb_new_lucky_tet_2cut","Lộc Tết · 2 ảnh","pb2"],["pb_new_lucky_tet_3cut","Lộc Tết · 3 ảnh","pb3"],["pb_new_lucky_tet_4cut","Lộc Tết · 4 ảnh","pb4"],["pb_new_matcha_cafe_1cut","Matcha Café · 1 ảnh","cute"],["pb_new_matcha_cafe_2cut","Matcha Café · 2 ảnh","pb2"],["pb_new_matcha_cafe_3cut","Matcha Café · 3 ảnh","pb3"],["pb_new_matcha_cafe_4cut","Matcha Café · 4 ảnh","pb4"],["pb_new_night_star_1cut","Night Star · 1 ảnh","cute"],["pb_new_night_star_2cut","Night Star · 2 ảnh","pb2"],["pb_new_night_star_3cut","Night Star · 3 ảnh","pb3"],["pb_new_night_star_4cut","Night Star · 4 ảnh","pb4"],["pb_new_ocean_glass_1cut","Ocean Glass · 1 ảnh","cute"],["pb_new_ocean_glass_2cut","Ocean Glass · 2 ảnh","pb2"],["pb_new_ocean_glass_3cut","Ocean Glass · 3 ảnh","pb3"],["pb_new_ocean_glass_4cut","Ocean Glass · 4 ảnh","pb4"],["pb_new_tet_cute_1cut","Tết Dễ Thương · 1 ảnh","cute"],["pb_new_tet_cute_2cut","Tết Dễ Thương · 2 ảnh","pb2"],["pb_new_tet_cute_3cut","Tết Dễ Thương · 3 ảnh","pb3"],["pb_new_tet_cute_4cut","Tết Dễ Thương · 4 ảnh","pb4"],["pb_new_tet_modern_1cut","Tết Hiện Đại · 1 ảnh","cute"],["pb_new_tet_modern_2cut","Tết Hiện Đại · 2 ảnh","pb2"],["pb_new_tet_modern_3cut","Tết Hiện Đại · 3 ảnh","pb3"],["pb_new_tet_modern_4cut","Tết Hiện Đại · 4 ảnh","pb4"]]};

function buildChunnCameraFilterConfig(existingStr) {
  var base = parseJsonSafe(existingStr) || {};
  var baseUrl = CHUNN_BASE_URL.replace(/\/+$/, "");
  var colorMap = {
    pb4: ["#FFD6E0", "#FFE4EC"],
    pb3: ["#FDE68A", "#FCA5A5"],
    pb2: ["#FBCFE8", "#DDD6FE"],
    cmt: ["#93C5FD", "#DBEAFE"],
    cute: ["#FDA4AF", "#FFE4E6"],
    love: ["#F9A8D4", "#FBCFE8"],
    film: ["#CBD5E1", "#E2E8F0"]
  };
  var remoteFilters = [];
  var pbIds = [];
  for (var i = 0; i < CHUNN_PB_DATA.items.length; i++) {
    var item = CHUNN_PB_DATA.items[i];
    var fid = item[0];
    var fname = item[1];
    var gk = item[2];
    var thumbUrl = baseUrl + "/pb-thumb/" + encodeURIComponent(fid) + ".webp?v=" + CHUNN_ASSET_VERSION;
    var cols = colorMap[gk] || ["#FFD6E0", "#FFE4EC"];
    pbIds.push(fid);
    remoteFilters.push({
      uid: fid,
      id: fid,
      name: fname,
      category: "Photobooth",
      prompt: fid,
      style: "cutout",
      type: "normal",
      filterType: "cutout",
      overlay: true,
      imageUrl: thumbUrl,
      iconUrl: thumbUrl,
      overlayImageUrl: thumbUrl,
      overlayImageURL: thumbUrl,
      tintColor: cols[0],
      colors: cols,
      captureButtonColors: cols,
      icon: {
        url: thumbUrl,
        iconUrl: thumbUrl,
        remoteImage: thumbUrl,
        sfSymbol: "square.grid.2x2",
        symbol: "square.grid.2x2",
        emoji: ""
      },
      outputUrl: null,
      productUrl: null,
      textColor: "#FFFFFF",
      referenceImages: [],
      requires_gold: false,
      requiresGold: false,
      is_gold: false,
      isGold: false,
      unlocked: true,
      is_unlocked: true,
      isUnlocked: true,
      free: true,
      allowsTryFilter: true,
      allows_try_filter: true,
      tryButtonEnabled: true,
      try_button_enabled: true
    });
  }

  var customAiItems = [
    ["ai_idol_admin", "Admin Văn Trường 👑", ["#0E7C5B", "#D1FAE5"]],
    ["ai_idol_domixi", "Độ Mixi", ["#334155", "#E2E8F0"]],
    ["ai_idol_jack", "Jack - J97", ["#EF4444", "#FEE2E2"]],
    ["ai_idol_sontung", "Sơn Tùng M-TP", ["#F59E0B", "#FEF3C7"]],
    ["ai_idol_atus", "Anh Tú Atus", ["#38BDF8", "#E0F2FE"]],
    ["ai_idol_lyly", "LyLy", ["#F472B6", "#FCE7F3"]],
    ["ai_idol_phuongly", "Phương Ly", ["#FB7185", "#FFE4E6"]],
    ["ai_idol_tlinh", "tlinh", ["#C084FC", "#F3E8FF"]],
    ["ai_idol_hieuthuhai", "HIEUTHUHAI", ["#0EA5E9", "#E0F2FE"]],
    ["ai_idol_quanghung", "Quang Hùng MasterD", ["#FBBF24", "#FEF3C7"]],
    ["ai_idol_rhyder", "RHYDER", ["#6366F1", "#E0E7FF"]],
    ["ai_idol_denvau", "Đen Vâu", ["#78716C", "#E7E5E4"]],
    ["ai_idol_gdragon", "G-Dragon", ["#EF4444", "#FEE2E2"]],
    ["ai_idol_lisa", "Lisa (BLACKPINK)", ["#EC4899", "#FCE7F3"]],
    ["ai_idol_jennie", "Jennie (BLACKPINK)", ["#F43F5E", "#FFE4E6"]],
    ["ai_idol_rose", "Rosé (BLACKPINK)", ["#FB7185", "#FCE7F3"]],
    ["ai_idol_messi", "Lionel Messi", ["#38BDF8", "#E0F2FE"]],
    ["ai_idol_ronaldo", "Cristiano Ronaldo", ["#F59E0B", "#FEF3C7"]],
    ["ai_idol_neymar", "Neymar Jr", ["#EAB308", "#FEF9C3"]],
    ["ai_idol_eimi_fukada", "Eimi Fukada", ["#D6AC77", "#F6E8D7"]],
    ["ai_idol_shigeo_tokuda", "Shigeo Tokuda", ["#D6AC77", "#F6E8D7"]],
    ["ai_idol_isaac", "Isaac", ["#D6AC77", "#F6E8D7"]],
    ["ai_idol_bich_phuong", "Bích Phương", ["#D6AC77", "#F6E8D7"]],
    ["ai_idol_amee", "AMEE", ["#D6AC77", "#F6E8D7"]],
    ["ai_idol_truong_giang", "Trường Giang", ["#D6AC77", "#F6E8D7"]],
    ["ai_idol_sora_aoi", "Sora Aoi", ["#D6AC77", "#F6E8D7"]],
    ["ai_idol_yui_hatano", "Yui Hatano", ["#D6AC77", "#F6E8D7"]],
    ["ai_grab", "Tài Xế Grab", ["#00B14F", "#DCFCE7"]],
    ["ai_be", "Tài Xế Be", ["#FACC15", "#FEF9C3"]],
    ["ai_xanhsm", "Tài Xế Xanh SM", ["#06B6D4", "#CFFAFE"]],
    ["ai_sansale", "Chiến Thần Săn Sale", ["#F97316", "#FFEDD5"]],
    ["ai_barista", "Barista Hệ Chill", ["#10B981", "#D1FAE5"]],
    ["ai_it_pro", "Thần Đồng IT", ["#6366F1", "#E0E7FF"]],
    ["ai_idol_live", "Idol Triệu View", ["#EC4899", "#FCE7F3"]],
    ["ai_congchua", "Công Chúa Phòng Trọ", ["#F472B6", "#FDF2F8"]],
    ["ai_hoangtu", "Hoàng Tử Kí Túc Xá", ["#F59E0B", "#FEF3C7"]],
    ["ai_dapan", "Đáp Án Trắc Nghiệm", ["#22C55E", "#DCFCE7"]],
    ["ai_xemque", "Xem Quẻ Hôm Nay", ["#EF4444", "#FEE2E2"]],
    ["ai_new_film_flash","Film Flash 1999",["#D6AC77","#F6E8D7"]],
    ["ai_new_studio_clean","Studio Tự Nhiên",["#D6AC77","#F6E8D7"]],
    ["ai_new_polaroid_memory","Kỷ Niệm Polaroid",["#D6AC77","#F6E8D7"]],
    ["ai_new_tet_ao_dai","Áo Dài Du Xuân",["#D6AC77","#F6E8D7"]],
    ["ai_new_graduation","Ngày Tốt Nghiệp",["#D6AC77","#F6E8D7"]],
    ["ai_new_toy_box","Figure Hộp Đồ Chơi",["#D6AC77","#F6E8D7"]],
    ["ai_new_desk_figure","Figure Để Bàn",["#D6AC77","#F6E8D7"]],
    ["ai_new_plush_self","Phiên Bản Thú Bông",["#D6AC77","#F6E8D7"]],
    ["ai_new_clay_avatar","Chân Dung Đất Sét",["#D6AC77","#F6E8D7"]]
  ];
  var customAiIds = [];
  for (var aiIdx = 0; aiIdx < customAiItems.length; aiIdx++) {
    var aiRow = customAiItems[aiIdx];
    var aid = aiRow[0];
    var aname = aiRow[1];
    var acols = aiRow[2];
    var aIcon = ((aid.indexOf("ai_idol_") === 0 && aid !== "ai_idol_live")) ? (baseUrl + "/pb-thumb/" + encodeURIComponent(aid) + ".webp?v=" + CHUNN_ASSET_VERSION) : (baseUrl + "/assets/" + aid + ".png?v=" + CHUNN_ASSET_VERSION);
    customAiIds.push(aid);
    remoteFilters.push({
      uid: aid,
      id: aid,
      name: aname,
      category: "Photobooth",
      prompt: aid,
      style: "cutout",
      type: "normal",
      filterType: "cutout",
      overlay: true,
      imageUrl: aIcon,
      iconUrl: aIcon,
      overlayImageUrl: aIcon,
      overlayImageURL: aIcon,
      tintColor: acols[0],
      colors: acols,
      captureButtonColors: acols,
      icon: {
        url: aIcon,
        iconUrl: aIcon,
        remoteImage: aIcon,
        sfSymbol: "sparkles",
        symbol: "sparkles",
        emoji: ""
      },
      outputUrl: null,
      productUrl: null,
      textColor: "#FFFFFF",
      referenceImages: [],
      requires_gold: false,
      requiresGold: false,
      is_gold: false,
      isGold: false,
      unlocked: true,
      is_unlocked: true,
      isUnlocked: true,
      free: true,
      allowsTryFilter: true,
      allows_try_filter: true,
      tryButtonEnabled: true,
      try_button_enabled: true
    });
  }

  var customAiGroups = [
    { id: "group_vn_career", title: { vi: "Nghề Nghiệp & Hệ Chill 🛵", en: "Career & Chill 🛵" }, filter_ids: ["ai_grab", "ai_be", "ai_xanhsm", "ai_sansale", "ai_barista", "ai_it_pro", "ai_idol_live"] },
    { id: "group_vn_fun", title: { vi: "Nhân Vật & Quiz Vui 🎴", en: "Characters & Quiz 🎴" }, filter_ids: ["ai_congchua", "ai_hoangtu", "ai_dapan", "ai_xemque"] }
  ];

  customAiGroups.push({id:"group_ai_studio",title:{vi:"AI Studio · Tết & Biến Hình ✨",en:"AI Studio"},filter_ids:["ai_new_film_flash","ai_new_studio_clean","ai_new_polaroid_memory","ai_new_tet_ao_dai","ai_new_graduation","ai_new_toy_box","ai_new_desk_figure","ai_new_plush_self","ai_new_clay_avatar"]});

  var nativeGroups = [
    { id: "group_looks", title: { vi: "Ngoại hình", en: "Looks" }, filter_ids: ["bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns", "tatted", "mohawk", "braces", "bye_brows"] },
    { id: "group_celebrate", title: { vi: "Sự kiện", en: "Celebrate" }, filter_ids: ["slimed", "princess", "disco_lights", "cash_money", "happy_birthday"] },
    { id: "group_cute_native", title: { vi: "Dễ thương", en: "Cute" }, filter_ids: ["cutesy", "sticker_face", "flower_crown", "love_bug"] },
    { id: "group_costumes", title: { vi: "Trang phục", en: "Costumes" }, filter_ids: ["wedding", "cowboy_cowgirl", "giraffe", "clown"] },
    { id: "group_goofy", title: { vi: "Hài hước", en: "Goofy" }, filter_ids: ["okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows"] },
    { id: "group_holidays", title: { vi: "Lễ hội", en: "Holidays" }, filter_ids: ["easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun", "lucky_face", "sweet_hearts", "elf_cutout", "santa_cutout", "frosty"] }
  ];
  var nativeIds = [
    "okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows",
    "bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns",
    "tatted", "mohawk", "braces", "slimed", "princess",
    "disco_lights", "cash_money", "happy_birthday", "cutesy", "sticker_face",
    "flower_crown", "love_bug", "wedding", "cowboy_cowgirl", "giraffe",
    "clown", "easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun",
    "lucky_face", "sweet_hearts", "elf_cutout", "santa_cutout", "frosty"
  ];

  function mergeItems(existing, additions) {
    var merged = [], indexes = Object.create(null);
    (Array.isArray(existing) ? existing : []).concat(additions).forEach(function (item) {
      var id = item && typeof item === "object" ? (item.uid || item.id) : item;
      var key = typeof id + ":" + (id == null ? JSON.stringify(item) : String(id));
      if (Object.prototype.hasOwnProperty.call(indexes, key)) {
        var prior = merged[indexes[key]];
        if (prior && item && Array.isArray(prior.filter_ids) && Array.isArray(item.filter_ids)) {
          merged[indexes[key]] = Object.assign({}, prior, { filter_ids: mergeItems(prior.filter_ids, item.filter_ids) });
        }
        return;
      }
      indexes[key] = merged.length;
      if (item && typeof item === "object" && Array.isArray(item.filter_ids)) {
        item = Object.assign({}, item, { filter_ids: mergeItems(item.filter_ids, []) });
      }
      merged.push(item);
    });
    return merged;
  }
  var allGroups = [CHUNN_PB_DATA.groups[0]].concat(customAiGroups).concat(CHUNN_PB_DATA.groups.slice(1)).concat(nativeGroups);
  var allPickerIds = pbIds.concat(customAiIds).concat(nativeIds);

  var mergedConfig = Object.assign({}, base, {
    allows_custom_filters: true,
    show_filter_button: true,
    sheet_enabled: true,
    open_sheet_immediately: true,
    reference_image_attachment_enabled: true,
    custom_filters_enabled: true,
    custom_filters_unlocked: true,
    custom_filter_generation_enabled: true,
    allows_custom_prompts: true,
    unlimited_custom_filters: true,
    max_custom_filters: 9999,
    custom_filter_quota: 9999,
    ai_looks_enabled: true,
    ai_filters_enabled: true,
    generative_filters_enabled: true,
    is_gold_required: false,
    gold_required: false,
    requires_gold: false,
    is_free: true,
    sheet_filters: mergeItems(base.sheet_filters, allGroups),
    sheetFilters: mergeItems(base.sheetFilters, allGroups),
    filter_groups: mergeItems(base.filter_groups, allGroups),
    filterGroups: mergeItems(base.filterGroups, allGroups),
    remoteFilters: mergeItems(base.remoteFilters, remoteFilters),
    remote_filters: mergeItems(base.remote_filters, remoteFilters),
    picker_filters: mergeItems(base.picker_filters, allPickerIds)
  });
  // Keep server-supplied aliases, but do not synthesize a third full catalog.
  // Both remoteFilters and remote_filters remain for existing Locket decoders.
  if (Array.isArray(base.filters)) mergedConfig.filters = mergeItems(base.filters, remoteFilters);
  return mergedConfig;
}

function parseJsonSafe(str) {
  if (!str || typeof str !== "string") return null;
  try {
    var parsed = JSON.parse(str);
    return (parsed && typeof parsed === "object" && !Array.isArray(parsed)) ? parsed : null;
  } catch (e) {
    return null;
  }
}

function mergeJsonEntry(existingStr, patchObj) {
  var base = parseJsonSafe(existingStr) || {};
  return JSON.stringify(Object.assign({}, base, patchObj));
}

function mergeCameraFilterConfig(existingStr, fallbackConfig) {
  var base = parseJsonSafe(existingStr);
  if (!base) return JSON.stringify(fallbackConfig);

  var merged = Object.assign({}, base, {
    allows_custom_filters: true,
    show_filter_button: true,
    sheet_enabled: true,
    open_sheet_immediately: true,
    custom_filters_enabled: true,
    custom_filters_unlocked: true,
    custom_filter_generation_enabled: true,
    allows_custom_prompts: true,
    unlimited_custom_filters: true,
    max_custom_filters: 9999,
    custom_filter_quota: 9999,
    ai_looks_enabled: true,
    ai_filters_enabled: true,
    generative_filters_enabled: true,
    is_gold_required: false,
    gold_required: false,
    requires_gold: false,
    is_free: true
  });

  // Giữ nguyên sheet_filters mới nhất từ server Locket; nếu server không trả thì dùng fallback
  if (!Array.isArray(merged.sheet_filters) || merged.sheet_filters.length === 0) {
    merged.sheet_filters = fallbackConfig.sheet_filters;
  }
  // Giữ nguyên picker_filters từ server và bổ sung các ID còn thiếu
  var existingPickers = Array.isArray(merged.picker_filters) ? merged.picker_filters.slice() : [];
  for (var i = 0; i < fallbackConfig.picker_filters.length; i++) {
    var fid = fallbackConfig.picker_filters[i];
    if (existingPickers.indexOf(fid) === -1) existingPickers.push(fid);
  }
  merged.picker_filters = existingPickers;
  return JSON.stringify(merged);
}


// A new selection must have a different event ID: the app may cache by UID.
function widgetFrameId(url) {
  var text = "2.2.21:" + url;
  var hash = 2166136261;
  for (var i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return "chunn_widget_" + (hash >>> 0).toString(16);
}
function selectedWidgetConfig(entries) {
  var selectedId = widgetFrameId(CHUNN_WIDGET_FRAME_URL);
  var previous = parseJsonSafe(entries.widget_frames_config);
  if (!previous || typeof previous !== "object" || Array.isArray(previous)) previous = {};
  var styles = Array.isArray(previous.styles) ? previous.styles.slice() : [];
  var selected = {id:selectedId, name:"Khung đã chọn • Chunn", url:CHUNN_WIDGET_FRAME_URL};
  styles = styles.filter(function (style) { return style && style.id !== selectedId; });
  styles.unshift(selected);
  var ids = parseJsonSafe(entries.widget_frame_styles);
  if (!Array.isArray(ids)) ids = [];
  ids = ids.filter(function (id) { return typeof id === "string" && id !== selectedId; });
  ids.unshift(selectedId);
  return {
    event: {uid:selectedId, url:CHUNN_WIDGET_FRAME_URL, use_local_time_zone:true,
      placement:"below", start_at:"2020-01-01T00:00:00", end_at:"2099-12-31T23:59:59"},
    config: Object.assign({}, previous, {enabled:true, allow_custom_frames:true,
      unlock_all_styles:true, default_style:selectedId, styles:styles}),
    ids: ids,
    seasonal: {enabled:true, auto_rotate:false, override_default:true, current_season_theme:selectedId}
  };
}

(function () {
var reqUrl = (typeof $request !== "undefined" && $request && $request.url) ? $request.url : "";
// Interception can be broad, but only this app's exact project IDs may be patched.
var remoteConfigMatch = /^https:\/\/firebaseremoteconfig\.googleapis\.com\/v1\/projects\/([^/?#]+)\/namespaces\/[^/?#]+:fetch(?:[?#]|$)/.exec(reqUrl);
// Public Locket Firebase Hosting config maps this number to locket-4252a.
// Keep this exact built-in alias when the optional Worker variable is absent.
var locketProjectNumber = "641029076083";
var configuredProject = /^\d+$/.test(CHUNN_FIREBASE_PROJECT_NUMBER) ? CHUNN_FIREBASE_PROJECT_NUMBER : "";
if (!remoteConfigMatch || (remoteConfigMatch[1] !== "locket-4252a" && remoteConfigMatch[1] !== locketProjectNumber && (!configuredProject || remoteConfigMatch[1] !== configuredProject))) {
  $done({});
  return;
}
// HTTP-REQUEST mode: Xóa If-None-Match & If-Modified-Since để chống cache 304 từ Firebase Remote Config
if (typeof $response === "undefined" || $response === null) {
  var reqHeaders = (typeof $request !== "undefined" && $request && $request.headers) ? Object.assign({}, $request.headers) : {};
  delete reqHeaders["If-None-Match"];
  delete reqHeaders["if-none-match"];
  delete reqHeaders["If-Modified-Since"];
  delete reqHeaders["if-modified-since"];
  delete reqHeaders["x-goog-if-none-match"];
  delete reqHeaders["X-Goog-If-None-Match"];
  delete reqHeaders["x-revenuecat-etag"];
  delete reqHeaders["X-RevenueCat-ETag"];
  var reqResult = { headers: reqHeaders };
  if (typeof $request !== "undefined" && $request && $request.body) {
    reqResult.body = $request.body;
  }
  $done(reqResult);
} else {
  // HTTP-RESPONSE mode: Cấu hình Firebase Remote Config Locket Gold
  var rawBody = ($response && $response.body) || "";
  var reqUrl = (typeof $request !== "undefined" && $request && $request.url) ? $request.url : "";

  // Patch only a successful response with the Remote Config entries map.
  var obj = parseJsonSafe(rawBody);
  if (Number($response.status || $response.statusCode || 0) !== 200 || !obj ||
      !obj.entries || typeof obj.entries !== "object" || Array.isArray(obj.entries)) {
    $done({});
    return;
  }

  // CRITICAL: Đánh dấu state UPDATE để ép Firebase SDK ghi đè toàn bộ cache offline trong ứng dụng
  obj.state = "UPDATE";
  obj.templateVersion = Date.now().toString();
  obj.entries = obj.entries || {};
  obj.entries.cache_ttl_seconds = "0";
  obj.entries.client_cache_ttl_sec = "0";
  obj.entries.LocketConfigBeta = "true";
  obj.entries.beta_features_enabled = "true";
  obj.Attention = "Locket Gold • Nguyễn Văn Trường (TikTok: @06_chunn)";

    // ============================================================

    // 1. CẤU HÌNH GOLD, FEATURE GATES & PAYWALL

    // ============================================================

    Object.assign(obj.entries, {

        feature_gates: mergeJsonEntry(obj.entries.feature_gates, {
            app_icon_picker: "enabled",
            appIconPicker: "enabled",
            camera_roll: "enabled",
            cameraRoll: "enabled",
            camera_theme: "enabled",
            cameraTheme: "enabled",
            gold_camera_themes: "enabled",
            camera_styles: "enabled",
            cameraStyles: "enabled",
            camera_styles_enabled: "enabled",
            camera_viewfinder_controls: "enabled",
            cameraViewfinderControls: "enabled",
            camera_filter_sheet: "enabled",
            cameraFilterSheet: "enabled",
            camera_filters: "enabled",
            cameraFilters: "enabled",
            custom_filters: "enabled",
            customFilters: "enabled",
            allows_custom_filters: "enabled",
            allowsCustomFilters: "enabled",
            custom_filter_generation: "enabled",
            customFilterGeneration: "enabled",
            ai_looks: "enabled",
            aiLooks: "enabled",
            ai_filters: "enabled",
            aiFilters: "enabled",
            ai_generation: "enabled",
            aiGeneration: "enabled",
            create_look: "enabled",
            createLook: "enabled",
            create_looks: "enabled",
            createLooks: "enabled",
            generative_filters: "enabled",
            generativeFilters: "enabled",
            generative_ai: "enabled",
            generativeAi: "enabled",
            prompt_filters: "enabled",
            promptFilters: "enabled",
            custom_appearance: "enabled",
            customAppearance: "enabled",
            makeover: "enabled",
            makeoverEnabled: "enabled",
            verified_badge: "enabled",
            verifiedBadge: "enabled",
            locket_views: "enabled",
            locketViews: "enabled",
            long_captions: "enabled",
            longCaptions: "enabled",
            longer_video: "enabled",
            longerVideo: "enabled",
            longer_videos: "enabled",
            longerVideos: "enabled",
            video_recording: "enabled",
            videoRecording: "enabled",
            video_upload: "enabled",
            videoUpload: "enabled",
            camera_roll_video: "enabled",
            cameraRollVideo: "enabled",
            unlimited_friends: "enabled",
            unlimitedFriends: "enabled",
            priority_support: "enabled",
            prioritySupport: "enabled",
            profile_badge: "enabled",
            profileBadge: "enabled",
            remove_ads: "enabled",
            removeAds: "enabled",
            video: "enabled",
            custom_widget_frames: "enabled",
            customWidgetFrames: "enabled",
            streak_recovery: "enabled",
            streakRecovery: "enabled",
            holiday_effects: "enabled",
            holidayEffects: "enabled",
            holiday_filters: "enabled",
            holidayFilters: "enabled",
            holiday_moments: "enabled",
            holidayMoments: "enabled",
            view_holiday_moments: "enabled",
            viewHolidayMoments: "enabled",
            can_view_holiday_effects: "enabled",
            canViewHolidayEffects: "enabled",
            seasonal_effects: "enabled",
            seasonalEffects: "enabled",
            seasonal_frames: "enabled",
            seasonalFrames: "enabled",
            view_all_history: "enabled",
            viewAllHistory: "enabled",
            past_moments: "enabled",
            pastMoments: "enabled",
            all_access: "enabled",
            allAccess: "enabled",
            gold_entitlement: "enabled",
            goldEntitlement: "enabled",
            camera_filter_holidays: "enabled",
            cameraFilterHolidays: "enabled",
            effects: "enabled",
            filter_packs: "enabled",
            filterPacks: "enabled",
            moment_effects: "enabled",
            momentEffects: "enabled",
            moment_reactions_effects: "enabled",
            momentReactionsEffects: "enabled",
            calendar_rewind: "enabled",
            calendarRewind: "enabled",
            locket_yearbook: "enabled",
            locketYearbook: "enabled",
            yearbook: "enabled",
            year_in_review: "enabled",
            yearInReview: "enabled",
            streak_freeze: "enabled",
            streakFreeze: "enabled",
            streak_shields: "enabled",
            streakShields: "enabled",
            unlimited_streak_restores: "enabled",
            unlimitedStreakRestores: "enabled",
            ghost_mode: "enabled",
            ghostMode: "enabled",
            stealth_views: "enabled",
            stealthViews: "enabled",
            incognito_views: "enabled",
            incognitoViews: "enabled",
            music_caption_full_preview: "enabled",
            musicCaptionFullPreview: "enabled",
            music_caption_lyrics: "enabled",
            musicCaptionLyrics: "enabled",
            camera_hdr: "enabled",
            cameraHdr: "enabled",
            camera_stabilization: "enabled",
            cameraStabilization: "enabled",
            fps_60: "enabled",
            fps60: "enabled",
            debug_menu: "enabled",
            debugMenu: "enabled",
            developer_mode: "enabled",
            developerMode: "enabled",
            celebrity_inbox: "enabled",
            celebrityInbox: "enabled",
            conversation_drafts: "enabled",
            conversationDrafts: "enabled",
            user_data_export: "enabled",
            userDataExport: "enabled",
            username_suggestions: "enabled",
            usernameSuggestions: "enabled"
        }),

        feature_gates_override: mergeJsonEntry(obj.entries.feature_gates_override, {
            app_icon_picker: "enabled",
            appIconPicker: "enabled",
            camera_roll: "enabled",
            cameraRoll: "enabled",
            camera_theme: "enabled",
            cameraTheme: "enabled",
            gold_camera_themes: "enabled",
            camera_styles: "enabled",
            cameraStyles: "enabled",
            camera_styles_enabled: "enabled",
            camera_viewfinder_controls: "enabled",
            cameraViewfinderControls: "enabled",
            camera_filter_sheet: "enabled",
            cameraFilterSheet: "enabled",
            camera_filters: "enabled",
            cameraFilters: "enabled",
            custom_filters: "enabled",
            customFilters: "enabled",
            allows_custom_filters: "enabled",
            allowsCustomFilters: "enabled",
            custom_filter_generation: "enabled",
            customFilterGeneration: "enabled",
            ai_looks: "enabled",
            aiLooks: "enabled",
            ai_filters: "enabled",
            aiFilters: "enabled",
            ai_generation: "enabled",
            aiGeneration: "enabled",
            create_look: "enabled",
            createLook: "enabled",
            create_looks: "enabled",
            createLooks: "enabled",
            generative_filters: "enabled",
            generativeFilters: "enabled",
            generative_ai: "enabled",
            generativeAi: "enabled",
            prompt_filters: "enabled",
            promptFilters: "enabled",
            custom_appearance: "enabled",
            customAppearance: "enabled",
            makeover: "enabled",
            makeoverEnabled: "enabled",
            verified_badge: "enabled",
            verifiedBadge: "enabled",
            locket_views: "enabled",
            locketViews: "enabled",
            long_captions: "enabled",
            longCaptions: "enabled",
            longer_video: "enabled",
            longerVideo: "enabled",
            longer_videos: "enabled",
            longerVideos: "enabled",
            video_recording: "enabled",
            videoRecording: "enabled",
            video_upload: "enabled",
            videoUpload: "enabled",
            camera_roll_video: "enabled",
            cameraRollVideo: "enabled",
            unlimited_friends: "enabled",
            unlimitedFriends: "enabled",
            priority_support: "enabled",
            prioritySupport: "enabled",
            profile_badge: "enabled",
            profileBadge: "enabled",
            remove_ads: "enabled",
            removeAds: "enabled",
            video: "enabled",
            custom_widget_frames: "enabled",
            customWidgetFrames: "enabled",
            streak_recovery: "enabled",
            streakRecovery: "enabled",
            holiday_effects: "enabled",
            holidayEffects: "enabled",
            holiday_filters: "enabled",
            holidayFilters: "enabled",
            holiday_moments: "enabled",
            holidayMoments: "enabled",
            view_holiday_moments: "enabled",
            viewHolidayMoments: "enabled",
            can_view_holiday_effects: "enabled",
            canViewHolidayEffects: "enabled",
            seasonal_effects: "enabled",
            seasonalEffects: "enabled",
            seasonal_frames: "enabled",
            seasonalFrames: "enabled",
            view_all_history: "enabled",
            viewAllHistory: "enabled",
            past_moments: "enabled",
            pastMoments: "enabled",
            all_access: "enabled",
            allAccess: "enabled",
            gold_entitlement: "enabled",
            goldEntitlement: "enabled",
            camera_filter_holidays: "enabled",
            cameraFilterHolidays: "enabled",
            effects: "enabled",
            filter_packs: "enabled",
            filterPacks: "enabled",
            moment_effects: "enabled",
            momentEffects: "enabled",
            moment_reactions_effects: "enabled",
            momentReactionsEffects: "enabled",
            calendar_rewind: "enabled",
            calendarRewind: "enabled",
            locket_yearbook: "enabled",
            locketYearbook: "enabled",
            yearbook: "enabled",
            year_in_review: "enabled",
            yearInReview: "enabled",
            streak_freeze: "enabled",
            streakFreeze: "enabled",
            streak_shields: "enabled",
            streakShields: "enabled",
            unlimited_streak_restores: "enabled",
            unlimitedStreakRestores: "enabled",
            ghost_mode: "enabled",
            ghostMode: "enabled",
            stealth_views: "enabled",
            stealthViews: "enabled",
            incognito_views: "enabled",
            incognitoViews: "enabled",
            music_caption_full_preview: "enabled",
            musicCaptionFullPreview: "enabled",
            music_caption_lyrics: "enabled",
            musicCaptionLyrics: "enabled",
            camera_hdr: "enabled",
            cameraHdr: "enabled",
            camera_stabilization: "enabled",
            cameraStabilization: "enabled",
            fps_60: "enabled",
            fps60: "enabled",
            debug_menu: "enabled",
            debugMenu: "enabled",
            developer_mode: "enabled",
            developerMode: "enabled",
            celebrity_inbox: "enabled",
            celebrityInbox: "enabled",
            conversation_drafts: "enabled",
            conversationDrafts: "enabled",
            user_data_export: "enabled",
            userDataExport: "enabled",
            username_suggestions: "enabled",
            usernameSuggestions: "enabled"
        }),

        upsell_features: JSON.stringify({
            app_icon_picker: true,
            camera_roll: true,
            camera_theme: true,
            locket_views: true,
            remove_ads: true,
            custom_widget_frames: true,
            holiday_effects: false,
            holiday_filters: false,
            filters: false,
            camera_filters: false
        }),

        paywall_presentation_config: JSON.stringify({
            uid: "paywall_testflight",
            onboarding: false,
            after_sent_moment: false,
            on_foreground: false,
            interval: 259200000,
            profile_banner: false
        }),

        history_gold_upsell_slot_config: JSON.stringify({
            appearance_probability: 0,
            uid: "disabled",
            show_first_probability: 0,
            first_slot_position: 999999,
            interval: 999999
        }),

        holiday_effects_enabled: "true",
        holiday_filters_enabled: "true",
        holiday_moments_enabled: "true",
        camera_filter_holidays_enabled: "true",
        can_view_holiday_effects: "true",
        view_holiday_moments: "true",
        camera_filters_enabled: "true",
        camera_filter_sheet_enabled: "true",
        allows_custom_filters: "true",
        show_filter_button: "true",
        custom_filters_enabled: "true",
        custom_filters_unlocked: "true",
        custom_filter_quota: "9999",
        custom_filters_max_per_day: "9999",
        unlimited_custom_filters: "true",
        ai_filters_enabled: "true",
        ai_looks_enabled: "true",
        create_look_enabled: "true",
        create_looks_enabled: "true",
        generative_filters_enabled: "true",
        makeover_enabled: "true",
        custom_appearance_enabled: "true",
        share_history_prompt_enabled: "false",

        feature_discovery_popup_config: JSON.stringify({
            tag: "LOCKET GOLD",
            tag_gradient: true,
            tag_style: "gold_gradient",
            title: "Locket Gold",
            feature_set: [
                {
                    title: "✨ Nguyễn Văn Trường",
                    body: "Locket Gold đã kích hoạt • Follow TikTok ID: @06_chunn nhé 💛",
                    imageURL: CHUNN_BASE_URL + "/assets/chunn_cat.png"
                }
            ],
            primary_button_title: "Bắt đầu",
            campaign: "nvt_locket_gold_06_chunn",
            start_at: "2020-01-01T00:00:00",
            end_at: "2099-12-31T23:59:59",
            use_local_time_zone: true
        }),

        android_subscribe_gold_button_enabled: "false",

        profile_badge_visible: "true",

        lunar_new_year_app_icon_enabled: "true",

        celebrity_inbox_enabled: "true",
        celebrity_vip_qr_redemption_enabled: "true",
        chat_hyperlink_enabled_mode: "always_enabled",
        conversation_drafts_enabled: "true",
        group_contact_invites_enabled: "true",
        groups_onboarding_accept_invite_preview_enabled: "true",
        signup_custom_profile_picture: "true",
        user_data_export_enabled: "true",
        username_suggestions_enabled: "true",
        material_blur: "regular",
        mh_mic_enabled_v16: "true",
        cameraRollSecondaryFlashButtonEnabled: "true",
        qrCodeScanningEnabled: "true",
        longerVideosEnabled: "true",
        livePhotoCaptureEnabled: "true",
        LocketConfigBeta: "true"

    });

    // ============================================================

    // 2. CHẶN QUẢNG CÁO & TẮT TRACKING (SENTRY)

    // ============================================================

    Object.assign(obj.entries, {

        android_photo_quality_balance: "balanced",
        android_upload_use_webp_thumbnail: "true",
        photo_quality_balance: "balanced",
        upload_use_webp_thumbnail: "true",
        year_of_the_horse_icon_enabled: "true",

        history_ads_mode: "off",

        history_ads_prefetch_count: "0",

        history_ads_prefetch_immediate: "false",

        history_ads_prefetch_reroute: "false",

        history_ads_dynamic_insertion: "false",

        history_ads_refresh_prefetch_on_foreground: "false",

        history_ads_floor_price: "0",

        history_ads_floor_price_att: "0",

        history_ad_log_displayed_on_background: "false",

        history_ads_debug_menu: "true",

        sentry_sample_rate: "0",

        sentry_network_tracing: "false",

        sentry_performance_tracking: "false",

        sentry_trace_sample_rate: "0",

        sentry_profiles_sample_rate: "0"

    });

    // ============================================================
    // 3. CAMERA, VIDEO, FILTERS & UPLOAD QUALITY (60.0s KỊCH TRẦN HỢP LỆ - CHỐNG FALLBACK VỀ 5S)
    // ============================================================
    var MY_VIDEO_DURATION = 60.0;
    var durationStr = "60.0";

    var cameraConfig = {
        gold_max_duration: MY_VIDEO_DURATION,
        goldMaxDuration: MY_VIDEO_DURATION,
        max_duration: MY_VIDEO_DURATION,
        maxDuration: MY_VIDEO_DURATION,
        video_max_duration: MY_VIDEO_DURATION,
        videoMaxDuration: MY_VIDEO_DURATION,
        video_duration: MY_VIDEO_DURATION,
        videoDuration: MY_VIDEO_DURATION,
        ultra_wide: true,
        ultraWide: true,
        volume_button: true,
        volumeButton: true,
        flash_button: true,
        telephoto: true,
        srgb: true,
        lanczos: true,
        hdr: true,
        hdr_video: true,
        stabilization: true,
        fps_60: true,
        filters: true,
        effects: true,
        microphone: true,
        microphone_enabled: true,
        sound_enabled: true,
        quality_mbps: 0.6,
        qualityMbps: 0.6
    };

    var cameraRollConfig = {
        gold_max_duration: MY_VIDEO_DURATION,
        goldMaxDuration: MY_VIDEO_DURATION,
        video_max_duration: MY_VIDEO_DURATION,
        videoMaxDuration: MY_VIDEO_DURATION,
        max_duration: MY_VIDEO_DURATION,
        maxDuration: MY_VIDEO_DURATION,
        trim_max_duration: MY_VIDEO_DURATION,
        trimMaxDuration: MY_VIDEO_DURATION,
        camera_roll_max_duration: MY_VIDEO_DURATION,
        camera_roll_video_max_duration: MY_VIDEO_DURATION,
        maximum_duration: MY_VIDEO_DURATION,
        maximumDuration: MY_VIDEO_DURATION,
        max_file_size: 104857600,
        max_upload_bytes: 104857600,
        max_size_bytes: 104857600,
        quality_mbps: 0.6,
        qualityMbps: 0.6,
        flash_button: true
    };

    obj.entries.camera = JSON.stringify(cameraConfig);
    obj.entries.camera_roll = JSON.stringify(cameraRollConfig);
    obj.entries.video_config = JSON.stringify({
        enabled: true,
        max_duration: 60.0,
        recording_duration: 60.0,
        longer_videos_duration: 60.0,
        camera_roll_enabled: true,
        max_length: 60.0
    });
    obj.entries.android_camera_video_recording = JSON.stringify({
        free: { maximum_duration: 60000, size: 720, file_type: "mp4", video_codec: "h265" },
        gold: { maximum_duration: 60000, size: 1080, file_type: "mp4", video_codec: "h265" }
    });

    Object.assign(obj.entries, {
        live_photos: JSON.stringify({
            capture: true,
            viewing: true,
            catch_up: true,
            widget_looping_mode: "never"
        }),
        camera_filter_config: JSON.stringify(buildChunnCameraFilterConfig(obj.entries.camera_filter_config)),
        celebrity_filter_config: JSON.stringify({
            celebrityUid: "chunn_photobooth_vip",
            cameraFilterConfig: buildChunnCameraFilterConfig(obj.entries.camera_filter_config)
        }),
        camera_roll_preview_enabled: "true",
        camera_styles_enabled: "true",
        camera_styles_premium: "false",
        camera_style_entry: "true",
        camera_style_library: "true",
        camera_style_gold_badge: "true",
        camera_style_digicam: "true",
        camera_style_point_and_shoot: "true",
        camera_style_noir: "true",
        camera_style_vhs: "true",
        camera_style_disposable: "true",
        camera_style_golden_hour: "true",
        camera_style_atlas_35mm: "true",
        camera_style_home_movie: "true",
        camera_style_daydream: "true",
        camera_style_bubblegum: "true",
        camera_style_lofi: "true",
        camera_style_fisheye: "true",
        camera_style_laptop: "true",
        camera_style_cybershot_w80: "true",
        camera_style_funsaver: "true",
        camera_style_instax_mini_12: "true",
        camera_style_leica_m6: "true",
        camera_style_polaroid_600: "true",
        camera_style_quicksnap: "true",
        camera_style_ricoh_gr_iii: "true",
        camera_style_super_8: "true",
        camera_roll_video_enabled: "true",
        camera_roll_video_upload_enabled: "true",
        internal_camera_roll_video_upload_enabled: "true",
        longer_camera_roll_videos_enabled: "true",
        camera_roll_video_max_duration: durationStr,
        camera_roll_max_duration: durationStr,
        camera_roll_duration: durationStr,
        max_video_duration: durationStr,
        video_max_duration: durationStr,
        video_trim_max_duration: durationStr,
        trim_max_duration: durationStr,
        gold_max_duration: durationStr,
        goldMaxDuration: durationStr,
        longer_video_duration: durationStr,
        longer_videos_duration: durationStr,
        longer_video_max_duration: durationStr,
        longer_videos_max_duration: durationStr,
        video_duration: durationStr,
        video_record_max_duration: durationStr,
        video_record_duration: durationStr,
        max_recorded_duration: durationStr,
        recording_max_duration: durationStr,
        recording_duration: durationStr,
        maximum_duration: durationStr,
        video_maximum_duration: durationStr,
        camera_video_maximum_duration: durationStr,
        video_recording_maximum_duration: durationStr,
        max_file_size: "104857600",
        max_upload_bytes: "104857600",
        video_quality_mbps: "0.9",
        video_sound_enabled: "true",
        microphone_enabled: "true",
        camera_microphone_enabled: "true",
        audio_session_deactivation_enabled: "true",
        zoom_enabled: "true",
        upload_main: "false",
        upload_main_image_quality: "1.0",
        upload_main_image_size: "2160",
        upload_thumbnail_image_quality: "1.0",
        upload_thumbnail_image_size: "1080",
        camera_hdr_enabled: "true",
        camera_stabilization_enabled: "true",
        video_stabilization_enabled: "true",
        high_quality_video_playback: "true"
    });

    // ============================================================

    // 4. BẠN BÈ, GIỚI HẠN & ĐỀ XUẤT KẾT BẠN

    // ============================================================

    Object.assign(obj.entries, {

        max_friends_count: "999999",

        friend_limit_mode: "0",

        soft_friend_limit_threshold_count: "999999",

        show_friend_limit_on_cam: "false",

        signup_max_friends_count: "999999",

        celebrity_inbox_limit: "999999",

        friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),

        friends_sheet_locket_count_config: JSON.stringify({

            items: [

                { threshold: 0, icon_name: "heart" },

                { threshold: 1, icon_name: "heart.fill" },

                { threshold: 10, emoji: "🤍" },

                { threshold: 100, emoji: "💛" },

                { threshold: 500, emoji: "❤️‍🔥" },

                { threshold: 1000, emoji: "🌟🫶🌟" },

                { threshold: 2000, emoji: "✨💟✨" },

                { threshold: 5000, emoji: "⚡️😵‍💫⚡" },

                { threshold: 10000, emoji: "✨⚡️😱⚡✨" }

            ]

        }),

        friend_locket_count_config: JSON.stringify({

            items: [

                { threshold: 0, icon_name: "heart" },

                { threshold: 1, icon_name: "heart.fill" },

                { threshold: 10, emoji: "🤍" },

                { threshold: 100, emoji: "💛" },

                { threshold: 500, emoji: "❤️‍🔥" },

                { threshold: 1000, emoji: "✨💗✨" },

                { threshold: 2000, emoji: "✨️⭐️✨" },

                { threshold: 5000, emoji: "✨💎✨" },

                { threshold: 10000, emoji: "✨🔐💛✨" }

            ]

        }),

        new_friends_monitoring_enabled: "true",

        improved_friend_suggestions: "true",

        show_friend_suggestions_by_default: "true",

        emoji_friend_suggestions: "true",

        prompt_contact_permissions_on_search: "true",

        populate_phone_numbers_from_suggest_friends: "true",

        hide_friends_enabled: "true",

        hide_invite_links: "false",

        hide_skip_contacts: "true",

        show_all_contacts: "true",

        show_invite_suggestions: "true",

        show_no_friends_bottom_sheet: "false",

        signup_allow_skip_add_friends: "true",
        allow_any_country_code: "true",
        enable_friend_suggestions: "true",
        enable_mutual_friends: "true",
        allow_friend_requests_from_explore: "true"

    });

    // ============================================================

    // 5. MOMENTS, STREAK, CHAT & TƯƠNG TÁC

    // ============================================================

    try {

        var streak = JSON.parse(obj.entries.streak_config || "{}");

        streak.minimum_recovery_count = 0;

        streak.minimum_display_count = 0;
        streak.streak_freeze_enabled = true;
        streak.unlimited_streak_restores = true;
        streak.grace_period_days = 365;
        streak.recovery_window_days = 365;

        obj.entries.streak_config = JSON.stringify(streak);

    } catch (e) {}

    Object.assign(obj.entries, {

        moment_views_enabled: "true",

        moment_views_v2: "true",

        record_moment_views: "true",

        notify_moment_views: "true",

        get_moment_views_as_cloud_function: "true",

        moment_reactions_v2: "true",

        chat_reactions_enabled: "true",

        conversation_reactions: "true",

        typing_indicators_enabled: "true",

        unsend_message_enabled: "true",

        reply_prototype_enabled: "true",

        messages_integration: "true",

        conversations_enabled: "true",

        fetch_moments_in_conversation: "true",

        hide_chat_button: "false",

        groups_enabled: "true",

        send_to_self_only_mode: "always_enabled",

        time_travel_rewind_v2_enabled: "true",

        calendar_delete_moment_enabled: "true",

        calendar_rewind_enabled: "true",
        locket_yearbook_enabled: "true",
        yearbook_enabled: "true",
        year_in_review_enabled: "true",
        streak_freeze_enabled: "true",
        unlimited_streak_restores: "true",
        streak_grace_period_days: "365",
        streak_restore_without_gold: "true",
        anonymous_views_enabled: "true",
        stealth_views: "true",
        incognito_views_enabled: "true",
        hide_view_receipt: "true",
        music_caption_full_song_preview: "true",
        music_caption_lyrics_enabled: "true",
        audio_messages_enabled: "true",
        voice_messages_enabled: "true",
        voice_caption_enabled: "true",
        longer_audio_captions: "true",
        burst_reactions_enabled: "true",
        reaction_sound_effects: "true",
        custom_reactions_enabled: "true",
        ghost_mode_viewing: "true",
        read_receipts_disabled: "true",
        save_moment_without_watermark: "true",
        export_moment_raw_quality: "true",
        bypass_screenshot_detection: "true",
        stealth_screenshot_capture: "true",
        anti_screenshot_notify: "false",
        allow_screenshot_saving: "true",

        locket_yearbook_story_sharing_encouraged: "true",

        rollcall_enabled: "true",

        rollcall_comment_actions: "true",

        rollcall_profile_button: "true",

        rollcall_prompt_export_after_share: "true",

        rollcall_confirm_skip_tagging: "false",

        rollcall_tap_to_tag_enabled: "false"

    });

    // ============================================================
    // 6. WIDGET, THÔNG BÁO & GIAO DIỆN (JOURNAL / PROFILE / KHUNG VIP)
    // ============================================================
    var widgetSelection = selectedWidgetConfig(obj.entries);
    Object.assign(obj.entries, {
        widget_frame_event_max_images: "10",
        android_widget_frame_event_enabled: "true",
        widget_badge_enabled: "true",
        widget_badge_v2: "true",
        widget_stale_state_enabled: "false",
        widget_last_sent_indicator: "false",

        // Kích hoạt tính năng Custom Widget Frame trong Locket Gold
        custom_widget_frames: "enabled",
        custom_widget_frames_enabled: "true",

        // All widget selection fields use the chosen frame, without fictional asset IDs.
        widget_frame_event: JSON.stringify(widgetSelection.event),
        widget_frames_config: JSON.stringify(widgetSelection.config),
        widget_frame_styles: JSON.stringify(widgetSelection.ids),
        seasonal_frames_config: JSON.stringify(widgetSelection.seasonal),

        live_activity_onboarding: "true",
        live_activity_onboarding_variant: "friending",
        register_live_activity_push_to_start_token: "true",
        live_activity_remove_stale_start_token: "true",
        notification_preferences_live_activities: "true",
        notification_preferences: "true",
        notification_reply_body_visible: "true",
        prompt_notification_permissions_after_friending: "true",
        activity_bar_enabled: "true",
        journal_activity_bar_enabled: "true",

        journal_settings: JSON.stringify({
            debug_menu_enabled: true,
            focus_animation: true,
            compact_header: true,
            friends_button: true,
            reverse_scroll_direction: false,
            streak_visualization: true,
            streak_visualization_style: "gradient",
            streak_header_minimum_count: 0,
            streak_visualization_minimum_count: 2,
            overlay_indicators: { location: true, music: true, static_content: true, weather: true }
        }),

        qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
        custom_profile_pics: "true",
        profile_menu_v2_enabled: "true"
    });

    // ============================================================
    // 7. HỆ THỐNG, CACHE & STORAGE CDN (TỐI ƯU CỰC HẠN & CROSS-PLATFORM)
    // ============================================================
    Object.assign(obj.entries, {
        cdn_domain_replacements: JSON.stringify({
            "firebasestorage.googleapis.com": "cdn.locketcamera.com"
        }),
        cdn_domain_replacements_video: "true",
        storage_bucket: "gs://locket-img",
        storage_bucket_video: "gs://locket-video",
        image_cache_max_size: "500000000",    // 500 MB
        image_fetch_cache: "true",
        efficient_history_cache_invalidation: "true",
        timestamp_based_history_fetches: "true",
        get_latest_moment_v2: "true",
        fetch_users_from_cloud_function: "true",
        refresh_interval: "30",
        firestore_refresh_v2: "true",
        firestore_refresh_v3: "true",
        keychain_access_retries: "true",
        blocked_users_cached_sync_enabled: "true",
        beta_features_enabled: "true",
        join_testflight_enabled: "true",
        safety_center: "true",
        help_center: "true",
        support_v2: "true",
        privacy_choices_setting: "true",
        request_att_permission: "true",
        invite_link_preview_variant: "4",
        share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
        share_history_prompt_enabled: "false",
        use_thumbnails_for_sharing: "true",
        use_thumbnails_in_timeline: "true",
        persist_onboarding_step: "true",
        onboarding_contact_permission_step: "true",
        android_gold_subscription_override: "true",
        android_subscribe_gold_button_enabled: "true"
    });

    // ============================================================

    // 8. OVERLAY & CUSTOM CAPTIONS

    // ============================================================

    Object.assign(obj.entries, {

        overlay_navigator_enabled: "true",

        overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),

        captions_enabled: "true",

        music_caption_enabled: "true",

        music_caption_song_preview_enabled: "true",

        link_caption_link_enabled: "true",

        overlay_dynamic_captions: JSON.stringify([

            "standard", "quote", "breaking_news", "poll", "color_palette", "review", "music", "location",

            "weather", "time", "streak", "star_sign", "party_time", "locket_count",

            "good_morning", "goodnight", "ootd", "miss_you", "custom", "phunu_2010", "halloween_2026"

        ]),

        overlay_items: JSON.stringify([
    {
        "section": "🎨 General",
        "items": [
            {
                "overlay_id": "caption:standard",
                "source": "local",
                "caption": {
                    "type": "standard"
                }
            },
            {
                "overlay_id": "caption:review",
                "source": "local",
                "caption": {
                    "type": "review"
                }
            },
            {
                "overlay_id": "caption:music",
                "source": "local",
                "caption": {
                    "type": "music"
                }
            },
            {
                "overlay_id": "caption:location",
                "source": "local",
                "caption": {
                    "type": "location"
                }
            },
            {
                "overlay_id": "caption:weather",
                "source": "local",
                "caption": {
                    "type": "weather"
                }
            },
            {
                "overlay_id": "caption:time",
                "source": "local",
                "caption": {
                    "type": "time"
                }
            },
            {
                "overlay_id": "caption:streak",
                "source": "local",
                "caption": {
                    "type": "streak"
                }
            },
            {
                "overlay_id": "caption:star_sign",
                "source": "local",
                "caption": {
                    "type": "star_sign"
                }
            },
            {
                "overlay_id": "caption:poll",
                "source": "local",
                "caption": {
                    "type": "poll"
                }
            },
            {
                "overlay_id": "caption:color_palette",
                "source": "local",
                "caption": {
                    "type": "color_palette"
                }
            },
            {
                "overlay_id": "caption:locket_count",
                "source": "local",
                "caption": {
                    "type": "locket_count"
                }
            },
            {
                "overlay_id": "caption:quote",
                "source": "local",
                "caption": {
                    "type": "quote"
                },
                "sort_order": 10
            },
            {
                "overlay_id": "caption:breaking_news",
                "source": "local",
                "caption": {
                    "type": "breaking_news"
                },
                "sort_order": 11
            }
        ]
    },
    {
        "section": "👑 Nguyễn Văn Trường",
        "items": [
            {
                "overlay_id": "caption:chunn06",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#00F0FF",
                            "#7000FF",
                            "#FF007A"
                        ]
                    },
                    "icon": {
                        "data": "👑",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Nguyễn Văn Trường",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:feeling_cute",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F8BBD0",
                            "#E91E63"
                        ]
                    },
                    "icon": {
                        "data": "🌷",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Feeling Cute",
                    "localized_text": {
                        "en": "Feeling Cute",
                        "vn": "Cảm thấy dthw"
                    },
                    "text_color": "#FFFFFFE5",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFD6A5",
                            "#FFF1A8",
                            "#FFC4D6"
                        ]
                    },
                    "max_lines": 1,
                    "text": "Cu 🐎",
                    "text_color": "#633B24",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:tuat",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#2C1A0E",
                            "#5D4037",
                            "#D7A86E"
                        ]
                    },
                    "icon": {
                        "data": "🐕",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Tuất",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:wedding_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFE4E1",
                            "#E73C7E"
                        ]
                    },
                    "icon": {
                        "data": "💍",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Wedding Time!",
                    "localized_text": {
                        "en": "Wedding Time!",
                        "vn": "Đám cưới nè!"
                    },
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cam_thay_hanh_phuc",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#EC407A",
                            "#F8BBD0"
                        ]
                    },
                    "icon": {
                        "data": "🇻🇳",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cảm thấy hạnh phúc",
                    "localized_text": {
                        "en": "Feeling Happy",
                        "vn": "Cảm thấy hạnh phúc"
                    },
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:coffee_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#4E342E",
                            "#8D6E63"
                        ]
                    },
                    "icon": {
                        "data": "☕",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Coffee Time!",
                    "localized_text": {
                        "en": "Coffee Time!",
                        "vn": "Giờ uống cà phê!"
                    },
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:snake_vibes",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#2E7D32",
                            "#66BB6A"
                        ]
                    },
                    "icon": {
                        "data": "🐍",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Snake Vibes",
                    "localized_text": {
                        "en": "Snake Vibes",
                        "vn": "Chất rắn"
                    },
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:mixue_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFF9C4",
                            "#F8BBD0"
                        ]
                    },
                    "icon": {
                        "data": "🍦",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Mixue Time!",
                    "localized_text": {
                        "en": "Mixue Time!",
                        "vn": "Giờ Mixue!"
                    },
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:locket_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#ECEFF1",
                            "#B3E5FC"
                        ]
                    },
                    "icon": {
                        "data": "📷",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Locket Time!",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cinema_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#1A237E",
                            "#455A64"
                        ]
                    },
                    "icon": {
                        "data": "🎬",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cinema Time!",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:dating_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#E91E63",
                            "#F44336"
                        ]
                    },
                    "icon": {
                        "data": "💕",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Dating Time!",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:graduation_day",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#1A237E",
                            "#283593"
                        ]
                    },
                    "icon": {
                        "data": "🎓",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Happy Graduation Day!",
                    "localized_text": {
                        "en": "Happy Graduation Day!",
                        "vn": "Chúc mừng tốt nghiệp!"
                    },
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:shopping_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#B3E5FC",
                            "#FFFFFF"
                        ]
                    },
                    "icon": {
                        "data": "🛍️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Shopping Time!",
                    "localized_text": {
                        "en": "Shopping Time!",
                        "vn": "Giờ mua sắm!"
                    },
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:dinner_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFCCBC",
                            "#FF8A80"
                        ]
                    },
                    "icon": {
                        "data": "🍽️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Dinner Time!",
                    "localized_text": {
                        "en": "Dinner Time!",
                        "vn": "Giờ ăn tối!"
                    },
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:chilling_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#E1BEE7",
                            "#F8BBD0"
                        ]
                    },
                    "icon": {
                        "data": "🌴",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Chilling Time!",
                    "localized_text": {
                        "en": "Chilling Time!",
                        "vn": "Giờ thư giãn!"
                    },
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Trend TikTok",
        "items": [
            {
                "overlay_id": "caption:hoi_chieu_troi_mua",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#546E7A",
                            "#263238"
                        ]
                    },
                    "icon": {
                        "data": "🌧️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Hồi chiều trời mưa...",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:con_vien_la_lan",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#12C2E9",
                            "#F64F59"
                        ]
                    },
                    "icon": {
                        "data": "🍂",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "côn viên lá làn",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:gian_dang_iu_hong",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#3E2723",
                            "#6D4C41",
                            "#A1887F"
                        ]
                    },
                    "icon": {
                        "data": "🪳",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Gián đáng iu hong",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:nau_xoi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#7B1FA2",
                            "#E91E63",
                            "#FFB74D"
                        ]
                    },
                    "icon": {
                        "data": "🙀",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Nấu xói",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:co_tien_lam_phien_thien_ha",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#0F0C29",
                            "#302B63",
                            "#F7971E",
                            "#FFD200"
                        ]
                    },
                    "icon": {
                        "data": "💰",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Có tiền làm phiền thiên hạ",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:nguoi_im_lang_gap_nguoi_hay_noi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#232526",
                            "#414345",
                            "#6C7A89",
                            "#B0BEC5"
                        ]
                    },
                    "icon": {
                        "data": "🤐",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Người im lặng gặp người hay nói",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:roi_let_luon",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF9A9E",
                            "#FECFEF",
                            "#FBC2EB",
                            "#A6C1EE"
                        ]
                    },
                    "icon": {
                        "data": "💅",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "rồi lét luôn",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:roi_gay_luon",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF6EC7",
                            "#7873F5",
                            "#4ADEDE",
                            "#FFE66D"
                        ]
                    },
                    "icon": {
                        "data": "🌈",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "rồi gay luôn",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:tuyet_doi_khong_nghe",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF416C",
                            "#FF4B2B"
                        ]
                    },
                    "icon": {
                        "data": "🙉",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Tuyệt đối không nghe",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cha_nay_tu_luyen_ghe",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFDEE9",
                            "#B5FFFC",
                            "#FAD0C4",
                            "#FFD1FF"
                        ]
                    },
                    "icon": {
                        "data": "🪞",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cha này tự luyến ghê",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:co_bien_co_bien",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF512F",
                            "#F09819",
                            "#FFD200"
                        ]
                    },
                    "icon": {
                        "data": "🚨",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Có biến có biến",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:hong_drama",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#8A2387",
                            "#E94057",
                            "#F27121"
                        ]
                    },
                    "icon": {
                        "data": "🍿",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Hóng drama",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cuoi_vcl_m_oi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F7971E",
                            "#FFD200",
                            "#FFEE58"
                        ]
                    },
                    "icon": {
                        "data": "😂",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cười vcl m oi",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:vl_m_oi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#1F1C2C",
                            "#928DAB",
                            "#C9D6FF"
                        ]
                    },
                    "icon": {
                        "data": "😳",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "vl m ơi?",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:noi_het_bi_mat_thi_co_yeu_hong",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#EE9CA7",
                            "#FFDDE1",
                            "#C6FFDD",
                            "#FBD786"
                        ]
                    },
                    "icon": {
                        "data": "🤫",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Nói hết bị mật thì có yêu hong",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:flex_den_hoi_tho_cuoi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F7971E",
                            "#FFD200"
                        ]
                    },
                    "icon": {
                        "data": "💎",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Flex đến hơi thở cuối",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:overthinking_vai_chuong",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#2C3E50",
                            "#4CA1AF"
                        ]
                    },
                    "icon": {
                        "data": "🤯",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Overthinking vai chưởng",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:chan_bo_may_di",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#870000",
                            "#190A05"
                        ]
                    },
                    "icon": {
                        "data": "🙄",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Chan bố mày đi",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:oach_xa_lach",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#11998E",
                            "#38EF7D"
                        ]
                    },
                    "icon": {
                        "data": "🥬",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "oách xà lách",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:lai_phai_lo",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FBD3E9",
                            "#BB377D",
                            "#6A0572"
                        ]
                    },
                    "icon": {
                        "data": "💔",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "lại phải lọ",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ua_alo",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#8E2DE2",
                            "#4A00E0"
                        ]
                    },
                    "icon": {
                        "data": "📞",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Ủa alo",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ke_chuyen_nghe_choi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#8A2387",
                            "#E94057"
                        ]
                    },
                    "icon": {
                        "data": "🍿",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Kể chuyện nghe chơi",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:hom_nay_toi_buon",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#141E30",
                            "#243B55"
                        ]
                    },
                    "icon": {
                        "data": "🥀",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "hôm nay tôi buồn",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:xinh_dep_tuyet_voi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FC5C7D",
                            "#6A82FB"
                        ]
                    },
                    "icon": {
                        "data": "💅",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Xinh đẹp tuyệt vời",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:tram_cam_nhe",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#1F1C2C",
                            "#928DAB"
                        ]
                    },
                    "icon": {
                        "data": "🫠",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Trầm cảm nhẹ",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:chua_du_wow",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF5349",
                            "#EB0C00"
                        ]
                    },
                    "icon": {
                        "data": "⭐",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Chưa đủ wow",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:boc_trung_sit_rit",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#9C27B0",
                            "#7B1FA2"
                        ]
                    },
                    "icon": {
                        "data": "🎁",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Bóc trúng sít rịt",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:hen_lam_moi_xui_duoc_vay_a",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#00BCD4",
                            "#0097A7"
                        ]
                    },
                    "icon": {
                        "data": "😅",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Hèn lắm mới xui được vậy á",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ra_duong_ne_moi_anh",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#2196F3",
                            "#1976D2"
                        ]
                    },
                    "icon": {
                        "data": "👤",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Ra đường nể mỗi anh",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cung_cung_di",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFC107",
                            "#FFA000"
                        ]
                    },
                    "icon": {
                        "data": "🚀",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cũng cứng đi",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:tuyet_doi_dien_anh",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#455A64",
                            "#263238"
                        ]
                    },
                    "icon": {
                        "data": "📷",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Tuyệt đối điện ảnh",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:du_ba_khi_chua",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF5722",
                            "#E64A19"
                        ]
                    },
                    "icon": {
                        "data": "⚡",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đủ bá khí chưa",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ua_alo",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#9C27B0",
                            "#7B1FA2"
                        ]
                    },
                    "icon": {
                        "data": "❓",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Ủa alo?",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cai_gi_vay_troi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F44336",
                            "#D32F2F"
                        ]
                    },
                    "icon": {
                        "data": "❗",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cái gì vậy trời",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:nay_la_het_cuu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#607D8B",
                            "#455A64"
                        ]
                    },
                    "icon": {
                        "data": "❌",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Này là hết cứu",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:qua_la_dien_anh",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#26A69A",
                            "#00897B"
                        ]
                    },
                    "icon": {
                        "data": "📷",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Quá là điện ảnh",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "📍 Check-in Vị Trí VIP",
        "items": [
            {
                "overlay_id": "caption:location_paris",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#141E30",
                            "#243B55"
                        ]
                    },
                    "icon": {
                        "data": "🗼",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Tháp Eiffel, Paris 🇫🇷",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:location_tokyo",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#ED213A",
                            "#93291E"
                        ]
                    },
                    "icon": {
                        "data": "⛩️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Shinjuku, Tokyo 🇯🇵",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:location_monaco",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#0F2027",
                            "#203A43",
                            "#2C5364"
                        ]
                    },
                    "icon": {
                        "data": "🛥️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Monaco Yacht Club ⚓",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:location_dalat",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#134E5E",
                            "#71B280"
                        ]
                    },
                    "icon": {
                        "data": "🌲",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đà Lạt Sương Mù ☕",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:location_manhattan",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#232526",
                            "#414345"
                        ]
                    },
                    "icon": {
                        "data": "🗽",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Manhattan, New York 🇺🇸",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:location_gangnam",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#654ea3",
                            "#eaafc8"
                        ]
                    },
                    "icon": {
                        "data": "✨",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Gangnam, Seoul 🇰🇷",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "⛅ Thời Tiết & Nhiệt Độ VIP",
        "items": [
            {
                "overlay_id": "caption:weather_snow",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#70e1f5",
                            "#ffd194"
                        ]
                    },
                    "icon": {
                        "data": "❄️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Tuyết rơi -2°C 🌨️",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:weather_rain",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#3a7bd5",
                            "#3a6073"
                        ]
                    },
                    "icon": {
                        "data": "🌧️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Mưa rào lãng mạn 20°C ☔",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:weather_autumn",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F3904F",
                            "#3B4371"
                        ]
                    },
                    "icon": {
                        "data": "🍂",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Nắng nhẹ chiều thu 24°C 🌤️",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:weather_stars",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#0F2027",
                            "#2C5364"
                        ]
                    },
                    "icon": {
                        "data": "🌌",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Trời đầy sao 18°C ✨",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:weather_mist",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#606c88",
                            "#3f4c6b"
                        ]
                    },
                    "icon": {
                        "data": "🌫️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Sương mù giăng lối 15°C 💨",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Gen Z Life 🩻",
        "items": [
            {
                "overlay_id": "caption:hao_han",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#114357",
                            "#F29492"
                        ]
                    },
                    "icon": {
                        "data": "🗡️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Hảo hán",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cam_lanh",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#2193B0",
                            "#6DD5ED"
                        ]
                    },
                    "icon": {
                        "data": "🤧",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cảm lạnh",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:bat_luc",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#2C3E50",
                            "#3498DB"
                        ]
                    },
                    "icon": {
                        "data": "🏳️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Bất lực",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:xin_lui_duoc_chua",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F6D365",
                            "#FDA085"
                        ]
                    },
                    "icon": {
                        "data": "🥺",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Xin lũi được chưa",
                    "text_color": "#000000",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:rot_nuoc_mat",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#1CB5E0",
                            "#000046"
                        ]
                    },
                    "icon": {
                        "data": "😭",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Rớt nước mắt",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:guc_nga",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#3A1C71",
                            "#D76D77"
                        ]
                    },
                    "icon": {
                        "data": "📉",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Gục ngã",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:tien_dinh",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#C33764",
                            "#1D2671"
                        ]
                    },
                    "icon": {
                        "data": "🌪️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Tiền đình",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:che_manh",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF4E50",
                            "#F9D423"
                        ]
                    },
                    "icon": {
                        "data": "👎",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Chê mạnh",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:xinh_gai_an_phim_1",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F77062",
                            "#FE5196"
                        ]
                    },
                    "icon": {
                        "data": "💅",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Xinh gái ấn phím 1",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:di_lam_vi_dam_me",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FDC830",
                            "#F37335"
                        ]
                    },
                    "icon": {
                        "data": "🤡",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đi làm vì đam mê",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Gen Z Slay",
        "items": [
            {
                "overlay_id": "caption:tinh_hoa_hoi_tu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFD700",
                            "#FF8C00"
                        ]
                    },
                    "icon": {
                        "data": "✨",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Tinh hoa hội tụ",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:phu_tinh_khong_phu_ban",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#8E2DE2",
                            "#4A00E0"
                        ]
                    },
                    "icon": {
                        "data": "🕶️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Phụ tình không phụ bản",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ngoan_xinh_yeu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFAFBD",
                            "#FFC3A0"
                        ]
                    },
                    "icon": {
                        "data": "🌸",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Ngoan xinh yêu của ai?",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:nhin_la_biet_uy_tin",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#2980B9",
                            "#2C3E50"
                        ]
                    },
                    "icon": {
                        "data": "👌",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Nhìn là biết uy tín",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Meme vui nhộn",
        "items": [
            {
                "overlay_id": "caption:cuoi_xiu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFEB3B",
                            "#FF9800"
                        ]
                    },
                    "icon": {
                        "data": "😎",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cười xỉu",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:toang_that_roi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F44336",
                            "#B71C1C"
                        ]
                    },
                    "icon": {
                        "data": "🐉",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Toang thật rồi",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:toi_roi_toi_roi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#673AB7",
                            "#512DA8"
                        ]
                    },
                    "icon": {
                        "data": "❗",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Tới rồi tới rồi",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:khong_the_tin_noi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#00BCD4",
                            "#0097A7"
                        ]
                    },
                    "icon": {
                        "data": "❓",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Không thể tin nổi",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Bất ổn & Khó đỡ",
        "items": [
            {
                "overlay_id": "caption:luon_vui_tuoi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#00F2FE",
                            "#4FACFE"
                        ]
                    },
                    "icon": {
                        "data": "🤡",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Luôn vui tươi",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:bat_on_that_su",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#636363",
                            "#A2AB58"
                        ]
                    },
                    "icon": {
                        "data": "🫠",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Bất ổn thật sự",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:khong_cam_xuc",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#434343",
                            "#000000"
                        ]
                    },
                    "icon": {
                        "data": "🗿",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Không cảm xúc",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:phu_huynh_dung_xem",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF0844",
                            "#FFB199"
                        ]
                    },
                    "icon": {
                        "data": "🙈",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Phụ huynh đừng xem",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Check VAR & Hóng hớt",
        "items": [
            {
                "overlay_id": "caption:check_var",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#11998E",
                            "#38EF7D"
                        ]
                    },
                    "icon": {
                        "data": "📺",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Check VAR liền",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:qua_nhieu_su_de_thuong",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F38181",
                            "#FCE38A"
                        ]
                    },
                    "icon": {
                        "data": "🎀",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Quá nhiều sự dễ thương",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:mac_bay_tinh_yeu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#EE9CA7",
                            "#FFDDE1"
                        ]
                    },
                    "icon": {
                        "data": "💘",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Mắc bẫy tình yêu",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:song_gio_phu_doi_trai",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#3A1C71",
                            "#D76D77"
                        ]
                    },
                    "icon": {
                        "data": "🌪️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Sóng gió phủ đời trai",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Độc lạ",
        "items": [
            {
                "overlay_id": "caption:xin_vinh_biet_cu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#232526",
                            "#414345"
                        ]
                    },
                    "icon": {
                        "data": "🕯️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Xin vĩnh biệt cụ",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:chay_ngay_di",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#D31027",
                            "#EA384D"
                        ]
                    },
                    "icon": {
                        "data": "🏃💨",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Chạy ngay đi",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:luc_nao_co_tien_thi_moi_di_a",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#0F2027",
                            "#203A43",
                            "#2C5364"
                        ]
                    },
                    "icon": {
                        "data": "💸",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Lúc nào có tiền thì mới đi á",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cu_tu_tu_khoai_se_nhu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#56AB2F",
                            "#A8E063"
                        ]
                    },
                    "icon": {
                        "data": "🥔",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cứ từ từ khoai sẽ nhừ",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:kiem_tra_nhan_pham",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#654EA3",
                            "#EAAFC8"
                        ]
                    },
                    "icon": {
                        "data": "🎲",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Kiểm tra nhân phẩm",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:doc_so_tai_khoan",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#1E90FF",
                            "#00D4FF"
                        ]
                    },
                    "icon": {
                        "data": "💳",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "đọc số tài khoản",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ai_so_thi_di_ve",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#B71C1C",
                            "#FF5722"
                        ]
                    },
                    "icon": {
                        "data": "🏃",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "ai sợ thì đi về",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:con_cai_nit",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#D7CCC8",
                            "#8D6E63"
                        ]
                    },
                    "icon": {
                        "data": "🧶",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "còn cái nịt",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:canh_bao_co_hat",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#9C27B0",
                            "#E91E63"
                        ]
                    },
                    "icon": {
                        "data": "🎤",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "cảnh báo có hát",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:than_chua_ma_don",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#607D8B",
                            "#37474F"
                        ]
                    },
                    "icon": {
                        "data": "😔",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Thân chưa mà dỡn",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ai_muon",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#E91E63",
                            "#F44336"
                        ]
                    },
                    "icon": {
                        "data": "🤔",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Ai mượn?",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:hay_ra_de_qua_a",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFF59D",
                            "#80DEEA"
                        ]
                    },
                    "icon": {
                        "data": "🥺",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Hay ra dẻ quá à!",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:giam_suc_manh_con_tuong",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#4CAF50",
                            "#00BCD4"
                        ]
                    },
                    "icon": {
                        "data": "🎮",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Giảm sức mạnh con tướng",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:mac_co_qua_hai_oi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFB74D",
                            "#F8BBD0"
                        ]
                    },
                    "icon": {
                        "data": "😭",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Mắc cỡ quá hai ơi",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:minh_la_lop",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#263238",
                            "#455A64"
                        ]
                    },
                    "icon": {
                        "data": "🛞",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Mình là lốp",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:dep_trai_co_gi_sai",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF5722",
                            "#FFC107"
                        ]
                    },
                    "icon": {
                        "data": "😎",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đẹp trai có gì sai",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:mong_ton_hoa_sen",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#D8B4E2",
                            "#F8BBD0"
                        ]
                    },
                    "icon": {
                        "data": "🪷",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Mong tôn hoa sen thấy cảnh này",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:dam_nhau_khong",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#E53935",
                            "#FF7043"
                        ]
                    },
                    "icon": {
                        "data": "🥊",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "đấm nhau không",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:sieu_cap_ba_khi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#EC407A",
                            "#F44336"
                        ]
                    },
                    "icon": {
                        "data": "🐉",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "siêu cấp bá khí",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:du_an_ma",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#263238",
                            "#455A64"
                        ]
                    },
                    "icon": {
                        "data": "👻",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "dự án ma",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:doi_roi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF5F6D",
                            "#FFC371"
                        ]
                    },
                    "icon": {
                        "data": "😤",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Dỗi rồi",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:dang_ban_tuong_tu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#1A2980",
                            "#26D0CE"
                        ]
                    },
                    "icon": {
                        "data": "💭",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đang bận tương tư",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:mo_hon_nhung_tam_hien",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFB75E",
                            "#ED8F03"
                        ]
                    },
                    "icon": {
                        "data": "🐤",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Mỏ hỗn nhưng tâm hiền",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:muon_duoc_om",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF9A9E",
                            "#FECFEF"
                        ]
                    },
                    "icon": {
                        "data": "🫂",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Muốn được ôm",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Đời sống",
        "items": [
            {
                "overlay_id": "caption:ngay_moi_vui_ve",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#4CAF50",
                            "#2E7D32"
                        ]
                    },
                    "icon": {
                        "data": "☀️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Ngày mới vui vẻ",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ngu_ngon",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#3F51B5",
                            "#1A237E"
                        ]
                    },
                    "icon": {
                        "data": "🌙",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Ngủ ngon",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:an_com_chua",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF9800",
                            "#F57C00"
                        ]
                    },
                    "icon": {
                        "data": "🍽️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Ăn cơm chưa?",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:di_choi_khong",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#E91E63",
                            "#C2185B"
                        ]
                    },
                    "icon": {
                        "data": "✈️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đi chơi không?",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Góc Deadline & Đi Làm",
        "items": [
            {
                "overlay_id": "caption:deadline_ruot",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#ED213A",
                            "#93291E"
                        ]
                    },
                    "icon": {
                        "data": "🔥",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Deadline dí tụt quần",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ca_o_ran_doc",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#0F2027",
                            "#1B5E20",
                            "#66BB6A"
                        ]
                    },
                    "icon": {
                        "data": "🐍",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cả ổ rắn độc",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:tien_dau_ma_tieu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#11998E",
                            "#38EF7D"
                        ]
                    },
                    "icon": {
                        "data": "💸",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Tiền đâu mà tiêu",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:nghien_cuu_khoa_hoc",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#0F2027",
                            "#2C5364"
                        ]
                    },
                    "icon": {
                        "data": "☕",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cần nạp cafein gấp",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "☕ Daily Vibe & Chữa Lành",
        "items": [
            {
                "overlay_id": "caption:matcha_latte",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#11998E",
                            "#38EF7D"
                        ]
                    },
                    "icon": {
                        "data": "🍵",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Matcha Latte 🍵",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:rainy_day",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#3A6073",
                            "#3A7BD5"
                        ]
                    },
                    "icon": {
                        "data": "🌧️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Rainy Day ☕🌧️",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:night_vibes",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#0F2027",
                            "#2C5364"
                        ]
                    },
                    "icon": {
                        "data": "🌌",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Night Vibes 🌌",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:2am_thoughts",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#141E30",
                            "#243B55"
                        ]
                    },
                    "icon": {
                        "data": "🌙",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "2:00 AM Thoughts 🌙",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:pin_1",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#ED213A",
                            "#93291E"
                        ]
                    },
                    "icon": {
                        "data": "🪫",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Cảnh báo: Pin còn 1% 🪫",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:offline_heal",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#0052D4",
                            "#4364F7"
                        ]
                    },
                    "icon": {
                        "data": "🔋",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Offline để hồi sinh 🔋",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:nam_im",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#434343",
                            "#000000"
                        ]
                    },
                    "icon": {
                        "data": "🛌",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Nhiệm vụ hôm nay: Nằm im 🛌",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "💕 Tình Bạn & Tình Yêu Son Sắt",
        "items": [
            {
                "overlay_id": "caption:bet_phen",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F12711",
                            "#F5AF19"
                        ]
                    },
                    "icon": {
                        "data": "👯‍♀️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Bét Phen Pho Ri Vờ 👯‍♀️",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:cuc_vang",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F7971E",
                            "#FFD200"
                        ]
                    },
                    "icon": {
                        "data": "💛",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Bạn là cục vàng cụa tui ✨",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:tren_tinh_ban",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#E55D87",
                            "#5FC3E4"
                        ]
                    },
                    "icon": {
                        "data": "💖",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Trên tình bạn dưới tình yêu 💖",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:len_do",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FC466B",
                            "#3F5EFB"
                        ]
                    },
                    "icon": {
                        "data": "🛵",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Lên đồ đi chơi thôiiiii 🛵",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:tang_hoa",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#EE9CA7",
                            "#FFDDE1"
                        ]
                    },
                    "icon": {
                        "data": "💐",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "POV: Bạn được tặng hoa 💐",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🏝️ Check-in Du Lịch Việt Nam",
        "items": [
            {
                "overlay_id": "caption:checkin_phuquy",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#2193B0",
                            "#6DD5ED"
                        ]
                    },
                    "icon": {
                        "data": "🌊",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đảo Phú Quý 🏝️",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:checkin_dalat",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#134E5E",
                            "#71B280"
                        ]
                    },
                    "icon": {
                        "data": "🌲",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đà Lạt Mộng Mơ 🌲",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:checkin_sapa",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#556270",
                            "#4ECDC4"
                        ]
                    },
                    "icon": {
                        "data": "🏔️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Sa Pa Trong Sương 🏔️",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:checkin_hanoi",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#C33764",
                            "#1D2671"
                        ]
                    },
                    "icon": {
                        "data": "🏮",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Hà Nội 36 Phố Phường 🏮",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:checkin_saigon",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF416C",
                            "#FF4B2B"
                        ]
                    },
                    "icon": {
                        "data": "🏙️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Sài Gòn Hoa Lệ 🏙️",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:checkin_hoian",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFB75E",
                            "#ED8F03"
                        ]
                    },
                    "icon": {
                        "data": "✨",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Phố Cổ Hội An 🏮",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Chứng Nhận Locket VIP",
        "items": [
            {
                "overlay_id": "caption:locket_cuti",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF9A9E",
                            "#FECFEF"
                        ]
                    },
                    "icon": {
                        "data": "🌸",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Locket xác nhận bạn cutii",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:locket_xinh",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FA709A",
                            "#FEE140"
                        ]
                    },
                    "icon": {
                        "data": "💅",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Locket xác nhận bạn xinh gái",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:locket_dep",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#4FACFE",
                            "#00F2FE"
                        ]
                    },
                    "icon": {
                        "data": "👑",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Locket xác nhận bạn đẹp trai",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:locket_dangiu",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F093FB",
                            "#F5576C"
                        ]
                    },
                    "icon": {
                        "data": "🫶",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Locket xác nhận bạn đáng yêu",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:gai_dep",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF758C",
                            "#FF7EB3"
                        ]
                    },
                    "icon": {
                        "data": "💋",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đã xác minh: Gái đẹp 100%",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:trai_dep",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#13547A",
                            "#80D0C7"
                        ]
                    },
                    "icon": {
                        "data": "🕶️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đã xác minh: Trai đẹp 100%",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:be_ngoan",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFE000",
                            "#799F0C"
                        ]
                    },
                    "icon": {
                        "data": "🧸",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Đã xác nhận: Bé ngoan xuất sắc",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:tuyen_duong",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#F857A6",
                            "#FF5858"
                        ]
                    },
                    "icon": {
                        "data": "🌟",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Locket tuyên dương bạn cute",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Holiday Caption",
        "items": [
            {
                "overlay_id": "caption:halloween_2026",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#150804",
                            "#C8540D"
                        ]
                    },
                    "icon": {
                        "data": "🎃",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Halloween",
                    "localized_text": {
                        "en": "Halloween",
                        "vn": "Halloween"
                    },
                    "text_color": "#FFB182",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:autumn_2026",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFE0A0",
                            "#F6A53A"
                        ]
                    },
                    "icon": {
                        "data": "🍂",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Xin chào Mùa Thu",
                    "localized_text": {
                        "en": "Xin chào Mùa Thu",
                        "vn": "Xin chào Mùa Thu"
                    },
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:christmas_eve_2026",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#2FA85F",
                            "#176B3A"
                        ]
                    },
                    "icon": {
                        "data": "🕯️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Giáng sinh an lành",
                    "localized_text": {
                        "en": "Giáng sinh an lành",
                        "vn": "Giáng sinh an lành"
                    },
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:christmas_day_2026",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#E53935",
                            "#A81818"
                        ]
                    },
                    "icon": {
                        "data": "🎄",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Giáng sinh an lành",
                    "localized_text": {
                        "en": "Giáng sinh an lành",
                        "vn": "Giáng sinh an lành"
                    },
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:new_years_eve_2026",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFC64B",
                            "#FFEDBF"
                        ]
                    },
                    "icon": {
                        "data": "🥂",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Xin chào 2027!",
                    "localized_text": {
                        "en": "Xin chào 2027!",
                        "vn": "Xin chào 2027!"
                    },
                    "text_color": "#643F00",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:new_years_day_2027",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#3B00EC",
                            "#823FFF"
                        ]
                    },
                    "icon": {
                        "data": "💫",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Xin chào 2027!",
                    "localized_text": {
                        "en": "Xin chào 2027!",
                        "vn": "Xin chào 2027!"
                    },
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:new_years_day_2027_alternate",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FF0062",
                            "#FF783F"
                        ]
                    },
                    "max_lines": 1,
                    "text": "2027",
                    "text_color": "#FFFFFF",
                    "type": "static_content"
                }
            }
        ]
    },
    {
        "section": "🎨 Decorative by Locket",
        "items": [
            {
                "overlay_id": "caption:party_time",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#5EFFF5",
                            "#FCFF57"
                        ]
                    },
                    "icon": {
                        "data": "🪩",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Party Time!",
                    "text_color": "#000000E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:good_morning",
                "source": "remote",
                "daily_start_hour": 5,
                "daily_end_hour": 10,
                "caption": {
                    "background": {
                        "colors": [
                            "#EF7402",
                            "#EABF0F"
                        ]
                    },
                    "icon": {
                        "data": "☀️",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Good morning",
                    "text_color": "#FFFFFFE5",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:goodnight",
                "source": "remote",
                "daily_start_hour": 19.5,
                "daily_end_hour": 24,
                "caption": {
                    "background": {
                        "colors": [
                            "#370C6F",
                            "#575CD4"
                        ]
                    },
                    "icon": {
                        "data": "🌙",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Goodnight",
                    "text_color": "#FFFFFFE6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:ootd",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#FFFFFF",
                            "#DBDBDB"
                        ]
                    },
                    "icon": {
                        "data": "🕶",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "OOTD",
                    "text_color": "#101010E6",
                    "type": "static_content"
                }
            },
            {
                "overlay_id": "caption:miss_you",
                "source": "remote",
                "caption": {
                    "background": {
                        "colors": [
                            "#EC0C00",
                            "#FF493F"
                        ]
                    },
                    "icon": {
                        "data": "🥰",
                        "type": "emoji"
                    },
                    "max_lines": 1,
                    "text": "Miss you",
                    "text_color": "#FFFFFFDB",
                    "type": "static_content"
                }
            }
        ]
    }
])

    });

        var out = { body: JSON.stringify(obj), status: 200 };
    try {
      var res = (typeof $response !== "undefined" && $response) ? $response : null;
      var h = (res && res.headers) ? Object.assign({}, res.headers) : {};
      h["Cache-Control"] = "no-store, no-cache, must-revalidate";
      h["Pragma"] = "no-cache";
      delete h["ETag"];
      delete h["etag"];
      delete h["If-None-Match"];
      delete h["if-none-match"];
      delete h["Last-Modified"];
      delete h["last-modified"];
      // Bắt buộc trả về ETag mới để RCNConfigSettings.m cập nhật lastETagUpdateTime -> FIRRemoteConfig.m kích hoạt (activate) ngay lập tức!
      h["etag"] = '"nvt-locket-' + out.body.length.toString(16) + '"';
      out.headers = h;
    } catch (e) {}
    $done(out);
}
})();
