# Cơ sở dữ liệu FAQ OneSupport – JarvisX (Full)

> Tài liệu được chuyển đổi đầy đủ dữ liệu và cấu trúc từ tệp gốc `OneSupport_FAQ_Database_JarvisX_Full.xlsx` (bao gồm cả 3 sheet: `Tong_hop`, `OneSupport_FAQ_Database_AddOn_T`, và `Mapping_Nguon`).

## Phần 1: Tổng hợp (`Tong_hop`)

### 1.1. Tổng quan số lượng & nguồn dữ liệu

| Chỉ tiêu | Giá trị |
| :--- | ---: |
| Tổng số FAQ | 148 |
| Nguồn Q&A v14 (52 STT → sau gộp) | 48 |
| Nguồn KB v2 (97 Q&A → sau gộp) | 81 |
| Trạng thái hồ sơ (Activity) | 19 |

### 1.2. Phân bổ theo Nhóm FAQ (`NHOM_FAQ`)

| Chỉ tiêu | Giá trị |
| :--- | ---: |
| NHOM_FAQ: IT | 16 |
| NHOM_FAQ: KYC / eKYC | 18 |
| NHOM_FAQ: Nhập liệu hồ sơ | 30 |
| NHOM_FAQ: Sản phẩm / Chính sách | 14 |
| NHOM_FAQ: CPC / Thẩm định | 17 |
| NHOM_FAQ: LOS / Giải ngân | 31 |
| NHOM_FAQ: Quy trình phối hợp | 15 |
| NHOM_FAQ: Cập nhật hệ thống | 3 |
| NHOM_FAQ: Dữ liệu & Báo cáo | 4 |

### 1.3. Phân bổ theo Trạng thái vận hành (`TRANG_THAI_VAN_HANH`)

| Chỉ tiêu | Giá trị |
| :--- | ---: |
| Vận hành: Đang áp dụng | 107 |
| Vận hành: Đang xử lý | 17 |
| Vận hành: Chưa có câu trả lời | 20 |
| Vận hành: Đề xuất – chờ chốt | 4 |

### 1.4. Quy tắc gộp & ghi chú cấu trúc

- **Quy tắc gộp**: Câu hỏi trùng bản chất được gộp; Q&A v14 là bản gốc, nội dung Teams/email bổ sung có ghi ngày. Mâu thuẫn được đánh dấu 'Cần xác nhận lại'. Không tự điền ngày hiệu lực khi nguồn không ghi.
- **Cột trống có chủ đích**: NGAY_HIEU_LUC_DEN; NGAY_HIEU_LUC_TU/NGUOI_XAC_NHAN/NGAY_XAC_NHAN khi nguồn không có thông tin.

## Phần 2: Chi tiết 148 câu hỏi FAQ (`OneSupport_FAQ_Database_AddOn_T`)

### 2.1. Nhóm FAQ: IT (16 câu hỏi)

#### Chủ đề: Hiển thị chứng từ

##### FAQ-0001 — Trưởng nhóm không xem được chứng từ trên bản web?

**Câu trả lời chuẩn:**

CX đề nghị IT thông báo kế hoạch xử lý; chưa có phản hồi.
Cách xử lý: Tạm xem trên mobile app.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0001 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Hiển thị chứng từ |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.USC) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | web; chứng từ; teamlead |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 27/10/2026 \| Xác nhận: — \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-019. |

#### Chủ đề: Lỗi chưa xác định

##### FAQ-0002 — Lỗi '5000' khi thao tác?

**Câu trả lời chuẩn:**

Chưa có hướng dẫn được xác nhận; IT xin mã HS để kiểm tra.
Cách xử lý: Gửi mã HS cho IT.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0002 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Lỗi chưa xác định |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.MobApp) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | lỗi 5000 |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 05/11/2026; 17/11/2026 \| Xác nhận: — \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-026. |

#### Chủ đề: Phân quyền / User

##### FAQ-0003 — CBQL không tìm được hồ sơ trên hệ thống để duyệt

**Câu trả lời chuẩn:**

ĐVKD kiểm tra lại phân quyền phê duyệt hồ sơ của các cấp user Quản lý:
- Đối với hồ sơ CC: cấp duyệt là TP & GĐCN
- Đối với hồ sơ UPL < 100tr: cấp duyệt là TP
- Đối với hồ sơ UPL > 100tr: cấp duyệt là GĐCN
Trong trường hợp CBQL đã đúng với phân quyền nhưng vẫn không tìm được hồ sơ => ĐVKD tạo ticket ITSM kiểm tra

[Bổ sung từ trao đổi Teams/email – cập nhật 26/06/2026]: (1) CBQL tìm kiếm theo khoảng ngày – cần mở rộng ngày tìm kiếm. (2) Hồ sơ > 100tr do Dept-head duyệt; user không đủ thẩm quyền sẽ không duyệt được. (3) GĐCN không có quyền duyệt hồ sơ CC. (4) User mới/kiêm nhiệm phải được cấp quyền trước.
Nguyên nhân: Bộ lọc ngày / thẩm quyền / phân quyền.
Cách xử lý: Kiểm tra bộ lọc ngày, cấp duyệt theo số tiền, quyền user; thiếu quyền gửi ITSM.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0003 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Phân quyền / User |
| `TRANG_THAI_XAC_NHAN` | Cần xác nhận lại – có mâu thuẫn |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT; CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hao Hoang Van (IT); Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 26/06/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | CBQL; phê duyệt; cấp duyệt; TP; GĐCN; 100tr |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 16 ; JX-BDM-004: Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 20/03/2026; 26/06/2026 \| Xác nhận: Hao Hoang Van (IT); Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Mâu thuẫn cần làm rõ: Q&A v14 ghi hồ sơ CC cấp duyệt là TP & GĐCN; trao đổi Teams 26/06/2026 (CX) ghi GĐCN không có quyền duyệt hồ sơ CC trong case cụ thể. Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0004 — Lực lượng Dịch vụ khách hàng (CSR, CSM, KSV) có được tạo user/sử dụng JarvisX không?

**Câu trả lời chuẩn:**

Hiện tại không. Do hiện tại MTPQ chưa được xây dựng cho Phòng DVKH nên IT không có cơ sở thực hiện cấp quyền đối với chức danh CSR/CSM. Khi có MTPQ sẽ truyền thông để đơn vị đăng ký sau

[Gộp từ Q&A v14 STT 6]: Hệ thống JarvisX chưa có phân quyền đối với lực lượng Dịch vụ khách hàng

[Bổ sung từ trao đổi Teams/email – cập nhật 25/08/2026]: MTPQ đã bổ sung chức danh CSR (role SALE, phê duyệt bởi GĐCN). CSM chưa có MTPQ nên chưa phân quyền. Đầu mối tổng hợp danh sách CSR gửi IT theo lô, tránh ticket lẻ.
Nguyên nhân: MTPQ DVKH.
Cách xử lý: Tổng hợp danh sách CSR tập trung gửi IT.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0004 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Phân quyền / User |
| `TRANG_THAI_XAC_NHAN` | Cần xác nhận lại – có mâu thuẫn |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT Service Desk; BDM |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Nhi Hoang Lan (IT Service Desk) |
| `NGAY_XAC_NHAN` | 25/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | CSR; CSM; KSV; DVKH; MTPQ |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 38 ; QnA v14 > STT 6 ; JX-UPD-003: Email 'RE: Cấp quyền JarvisX chức danh CSR/CSM phòng DVKH' \| 25/08/2026 \| Xác nhận: Nhi Hoang Lan (IT Service Desk) \| (email) |
| `GHI_CHU` | Mâu thuẫn: Q&A v14 (STT 6, 38) ghi chưa có MTPQ cho DVKH; email IT Service Desk 25/08/2026 ghi CSR đã được bổ sung MTPQ (role SALE, GĐCN duyệt), CSM chưa có. Cần CX/IT xác nhận nội dung hiện hành. Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0005 — Tạo mới/cập nhật user JarvisX, kiêm nhiệm, lấy danh sách user?

**Câu trả lời chuẩn:**

Tạo mới: gửi ticket ITSM (theo template đăng ký user). Kiêm nhiệm: sau khi tạo mới thì báo CX (chị Dung) cấu hình. Lấy danh sách user đang tồn tại: gửi ticket ITSM. Tên trung tâm phải đúng tên có trên hệ thống (VD chưa có DSA NORTH2 thì dùng CLNorth_2 – tại thời điểm 05/2026).
Nguyên nhân: Quy trình phân quyền.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0005 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Phân quyền / User |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (ITSM, DF.DPD); CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dieu Phan Dinh (PTKD); Luong Bui Thi (IT - DF.DPD) |
| `NGAY_XAC_NHAN` | 18/05/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | user; phân quyền; kiêm nhiệm; ITSM |
| `NGUON_THAM_CHIEU` | Sale Support DS & PTKD \| 15/05/2026 \| Xác nhận: Dieu Phan Dinh (PTKD) \| (link không có trong kết quả truy xuất) ; [IT, CX, Thúc đẩy bán] Quy trình tạo mới/cập nhật tài khoản Jarvis X \| 18/05/2026 \| Xác nhận: Luong Bui Thi (IT - DF.DPD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-BDM-005. |

##### FAQ-0006 — Lỗi chữ ký số user khi xử lý hồ sơ?

**Câu trả lời chuẩn:**

User (VD buudk1) chưa có thông tin chữ ký số trên hệ thống nên lỗi; đơn vị kiểm tra lại thông tin chữ ký số của user.
Nguyên nhân: Thiếu cấu hình chữ ký số của user.
Cách xử lý: Đăng ký/cập nhật chữ ký số cho user rồi xử lý lại.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0006 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Phân quyền / User |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (ADO) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Phuoc Huynh Ngoc (IT - ADO) |
| `NGAY_XAC_NHAN` | 20/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | chữ ký số; user |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 20/08/2026 \| Xác nhận: Phuoc Huynh Ngoc (IT - ADO) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-034. |

#### Chủ đề: Đăng nhập / MFA

##### FAQ-0007 — Có thể bỏ bước nhập OTP, lưu mật khẩu hoặc dùng FaceID để duy trì đăng nhập không?

**Câu trả lời chuẩn:**

OTP là quy định bắt buộc của Ngân hàng. FaceID đã được trao đổi nhưng hiện chưa hỗ trợ. Chưa có kế hoạch/thời điểm thay đổi (IT báo sẽ hỏi lại).
Nguyên nhân: Yêu cầu bảo mật bắt buộc (MFA).
Cách xử lý: Tiếp tục đăng nhập 2 bước; theo dõi phản hồi của IT về lộ trình FaceID.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0007 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập / MFA |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.USC) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Tan Pham Duy (IT - DF.USC) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | FaceID; OTP; đề xuất; đăng nhập |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 15/12/2026 \| Xác nhận: Tan Pham Duy (IT - DF.USC) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-001. |

##### FAQ-0008 — Đã logout/login lại nhưng vẫn báo lỗi phiên đăng nhập hàng loạt?

**Câu trả lời chuẩn:**

Lỗi do user không logout sau thời gian dài nên hết session. Cần logout hết 1 lượt rồi login lại; IT kiểm tra được thời điểm last login theo user.
Nguyên nhân: Phiên (session) hết hạn do chưa logout.
Cách xử lý: 1) Báo CBBH logout toàn bộ thiết bị. 2) Login lại. 3) Nếu vẫn lỗi: gửi user cụ thể để IT kiểm tra last login.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0008 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập / MFA |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.USC) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hao Hoang Van; Tan Pham Duy (IT - DF.USC) |
| `NGAY_XAC_NHAN` | 05/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | session; logout; đăng nhập |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 04–05/12/2026 \| Xác nhận: Hao Hoang Van; Tan Pham Duy (IT - DF.USC) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-002. |

#### Chủ đề: Đăng nhập / Thiết bị

##### FAQ-0009 — Hồ sơ đã bị đăng ký bởi 1 thiết bị khác

**Câu trả lời chuẩn:**

Đây là thông báo khi CBBH đang mở 2 thiết bị cùng lúc (Thường là vừa desktop, vừa mobi app) =>CBB tắt 1 thiết bị đi và F5 lại để hệ thống đồng bộ trạng thái và thông tin mới nhất.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0009 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập / Thiết bị |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | 2 thiết bị; desktop; mobile; F5 |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 37 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0010 — Tài khoản BDM có dùng JarvisX trên điện thoại không?

**Câu trả lời chuẩn:**

Không – tài khoản BDM chỉ dùng desktop.
Nguyên nhân: Phân quyền role BDM.
Cách xử lý: Dùng bản web trên máy tính.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0010 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập / Thiết bị |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 09/11/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | BDM; desktop |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 09/11/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-BDM-006. |

#### Chủ đề: Đăng nhập / Truy cập

##### FAQ-0011 — Đường link truy cập JarvisX trên máy tính là gì?

**Câu trả lời chuẩn:**

https://tinchapcanhan.vpbank.com.vn/cms

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0011 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập / Truy cập |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | link web; máy tính; truy cập; tinchapcanhan |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 1 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0012 — JarvisX có thể sử dụng trên điện thoại không?

**Câu trả lời chuẩn:**

Có. ĐVKD truy cập App Store/CH Play, tìm kiếm JarvisX và tải ứng dụng
(*) Lưu ý: ĐVKD luôn thường xuyên cập nhật bản mới nhất (Chủ động kiểm tra trên chợ app)

[Bổ sung từ trao đổi Teams/email – cập nhật 15/12/2026]: Web: tinchapcanhan.vpbank.com.vn/cms; App: tìm 'JarvisX' trên App Store/Google Play; đăng nhập bằng tài khoản & mật khẩu email (từ 16/12/2026 thêm OTP). Luôn cập nhật phiên bản mới nhất (các mốc từng truyền thông: 1.0.8-72 (12/2025), 1.1.2 (02/2026), bản 28/3/2026).
Cách xử lý: Cài app bản mới nhất; lỗi đăng nhập xem câu MFA.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0012 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập / Truy cập |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; PTKD |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dieu Phan Dinh (PTKD); Trung Le Xuan (RB - DASP) |
| `NGAY_XAC_NHAN` | 15/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | app; điện thoại; App Store; CH Play; phiên bản |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 2 ; JX-UPD-004: Chat 1:1 Bich Duong Ngoc – Dieu Phan Dinh \| 09/02/2026 \| Xác nhận: Dieu Phan Dinh (PTKD) \| (link không có trong kết quả truy xuất) ; Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 01/04/2026 \| Xác nhận: Trung Le Xuan (RB - DASP) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0013 — Tại sao ĐVKD đã nhập đúng email & mật khẩu nhưng không đăng nhập được?

**Câu trả lời chuẩn:**

ĐVKD chỉ nhập username, không nhập đuôi "@vpbank.com.vn"

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0013 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập / Truy cập |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | đăng nhập; username; email |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 3 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0014 — Tại sao khi đăng nhập hệ thống báo lỗi Sai mật khẩu?

**Câu trả lời chuẩn:**

ĐVKD thực hiện 2 bước sau:
1. Kiểm tra lại username & mật khẩu đã nhập liệu chính xác hay chưa (tham khảo thêm nội dung ở Câu hỏi 3)
2. Nếu các thông tin đã nhập chính xác nhưng vẫn gặp lỗi Sai mật khẩu => ĐVKD tạo ticket ITSM kiểm tra lỗi

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0014 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập / Truy cập |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | ITSM |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | sai mật khẩu; đăng nhập; ITSM |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 4 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0015 — Tại sao khi đăng nhập hệ thống báo lỗi Vui lòng active tài khoản để sử dụng?

**Câu trả lời chuẩn:**

ĐVKD lâu ngày không sử dụng user, dẫn đến hệ thống tạm khóa user 
TH này user có thể chủ động tự unlock trên trang https://it.vpbank.com.vn/Account/UnlockAccount. TH sau khi unlock trên đây mà vẫn không login được mới gửi yêu cầu lên IT-SM để nhờ active lại

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0015 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập / Truy cập |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT / ITSM |
| `DAU_MOI_PHU_TRACH` | it.vpbank.com.vn/Account/UnlockAccount |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | active tài khoản; khóa user; unlock |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 5 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Đăng nhập IL LOS

##### FAQ-0016 — CPC/CO không đăng nhập được IL LOS hoặc IL rất chậm?

**Câu trả lời chuẩn:**

IT hướng dẫn: reload, clear cache, tắt hẳn trình duyệt rồi đăng nhập lại; kiểm tra đúng link cff-los.vpbank.com.vn/web/portal/landing/index.html. Nếu IT tại HO vẫn đăng nhập bình thường: tạo ticket ITSM để IT SD kiểm tra máy. Thời điểm golive có thể 'nháy' ngắn. Sự cố diện rộng (24/10, 03/12/2026) IT đã xử lý.
Nguyên nhân: Cache trình duyệt / máy cá nhân / sự cố hệ thống / golive.
Cách xử lý: 1) Reload, clear cache, tắt trình duyệt. 2) Kiểm tra link. 3) Vẫn lỗi: ticket ITSM.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0016 |
| `NHOM_FAQ` | IT |
| `CHU_DE` | Đăng nhập IL LOS |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (ADO, LMS); IT SD |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Tu Le Cong, Chi Bui Thi Lan, Huyen Nguyen Thi Thanh, Tin Mai Phuoc (IT - ADO); Hoa Vu Thi, Dung Nguyen Thi Thuy (IT - LMS) |
| `NGAY_XAC_NHAN` | 09/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | IL LOS; đăng nhập; cache; ITSM |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 01/10; 10/10; 24/10; 26–27/10; 01/12; 03/12; 09/12/2026 \| Xác nhận: Tu Le Cong, Chi Bui Thi Lan, Huyen Nguyen Thi Thanh, Tin Mai Phuoc (IT - ADO); Hoa Vu Thi, Dung Nguyen Thi Thuy (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-029. |

### 2.2. Nhóm FAQ: KYC / eKYC (18 câu hỏi)

#### Chủ đề: CCCD mới / địa chỉ 2 cấp

##### FAQ-0017 — Khách hàng sử dụng Căn cước mới (Địa chỉ 2 cấp, mã QR in tại mặt sau) có thể KYC được trên JarvisX không?

**Câu trả lời chuẩn:**

Hệ thống JarvisX có tính năng KYC dành cho Khách hàng sử dụng Căn cước địa chỉ 2 cấp. Hiệu lực: từ 29/03/2026

[Hướng dẫn cũ – áp dụng trước 29/03/2026, đã được thay thế]: Nộp hồ sơ bằng cách chọn 'Miễn/ngoại lệ KYC' ở bước cuối trước khi submit Round 3 (bước check đẩy lên SM) – KHÔNG phải Round 1. Thẻ: bỏ tích TKTT nếu hệ thống tự chọn. UPL: KH cần có TKTT đủ điều kiện (chưa có thì mở trước). Tải ảnh chụp sale + KH.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0017 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | CCCD mới / địa chỉ 2 cấp |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | 29/03/2026 |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (UPLBH); PTKD |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Trang Nguyen Thi Huyen (RB - UPLBH); Dieu Phan Dinh (PTKD) |
| `NGAY_XAC_NHAN` | 13/03/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | CCCD mới; địa chỉ 2 cấp; QR; KYC |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 10 ; JX-SP-005: Chat nhóm (Trang Nguyen Thi Huyen, Dieu Phan Dinh…) \| 06/02/2026 \| Xác nhận: Trang Nguyen Thi Huyen (RB - UPLBH) \| (link không có trong kết quả truy xuất) ; Chat 1:1 Le Nguyen Thi – Dieu Phan Dinh \| 13/03/2026 \| Xác nhận: Dieu Phan Dinh (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Chuyển PKYC

##### FAQ-0018 — Chuyển hồ sơ từ VKYC/EKYC sang PKYC

**Câu trả lời chuẩn:**

Các bước cần thực hiện khi chuyển hồ sơ về PKYC: chi tiết hs > bên tay phải > đúng trạng thái sẽ có nút chuyển PKYC
- CBBH ấn vào nút yêu cầu chuyển PKYC
- Email cho dungth4 yêu cầu phê duyệt
- Dungth4 phê duyệt và báo lại

[Bổ sung từ trao đổi Teams/email – cập nhật 13/07/2026]: Chỉ ấn chuyển 1 lần; ấn nhiều lần thì lần 2, 3 báo fail. Hồ sơ có nhu cầu chuyển PKYC: tổng hợp và gửi email để CX duyệt chính thức.
Nguyên nhân: Thao tác lặp.
Cách xử lý: 1) Ấn chuyển 1 lần. 2) Tổng hợp HS cần bẻ PKYC gửi email CX.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0018 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | Chuyển PKYC |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT |
| `DAU_MOI_PHU_TRACH` | dungth4@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 13/07/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | PKYC; VKYC; eKYC; chuyển phương thức |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 42 ; JX-CPC-004: Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 13/07/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: KYC tại quầy

##### FAQ-0019 — Hồ sơ >100tr có chọn được KYC tại quầy trên JarvisX? CO cancel hồ sơ CCAdmin yêu cầu trình JarvisX?

**Câu trả lời chuẩn:**

Sản phẩm (Card&UPL) xác nhận KYC tại quầy không giới hạn <100tr. Việc CO/CPC cancel hồ sơ trình CCAdmin/UPLadmin và yêu cầu chuyển JarvisX là truyền thông riêng của CPC; Sản phẩm đang trao đổi với CPC.
Nguyên nhân: Truyền thông CPC chưa thống nhất với Sản phẩm.
Cách xử lý: Phản hồi trên luồng email truyền thông của Sản phẩm với CPC kèm mã HS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0019 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | KYC tại quầy |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (Card&UPL); CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Ha Ngo Thi Thu (RB - Card&UPL) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | KYC tại quầy; >100tr; CCAdmin; CPC cancel |
| `NGUON_THAM_CHIEU` | Chat nhóm Ha Ngo Thi Thu – Dung Tran Hanh – PTKD \| 01/07/2026 \| Xác nhận: Ha Ngo Thi Thu (RB - Card&UPL) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-SP-011. |

#### Chủ đề: Liveness

##### FAQ-0020 — KH không liveness được ở bước giải ngân (cả tại quầy)?

**Câu trả lời chuẩn:**

Liên hệ đầu mối DBS: dbs-lending@vpbank.com.vn.
Cách xử lý: Email dbs-lending kèm CCCD/mã HS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0020 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | Liveness |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | DBS |
| `DAU_MOI_PHU_TRACH` | dbs-lending@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | Ngoc Nguyen Thi Bich (PTKD) |
| `NGAY_XAC_NHAN` | 06/07/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | liveness; giải ngân; DBS |
| `NGUON_THAM_CHIEU` | JavisX- Telesales \| 06/07/2026 \| Xác nhận: Ngoc Nguyen Thi Bich (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-BDM-007. |

##### FAQ-0021 — KH STH = Y trên T24 nhưng quét mặt liveness lỗi?

**Câu trả lời chuẩn:**

Nguyên nhân: kho Bio không có gương mặt KH. Kể cả PKYC cũng không được vì có check ngầm gương mặt với Bio. Sản phẩm xem xét cho Miễn KYC theo từng hồ sơ.
Nguyên nhân: Kho Bio thiếu dữ liệu khuôn mặt.
Cách xử lý: Gửi mã HS để Sản phẩm (PSP) xem xét Miễn KYC.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0021 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | Liveness |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (UPLBH); CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 27/10/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | liveness; Bio; STH; miễn KYC |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 27/10/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-SP-004. |

#### Chủ đề: Miễn KYC

##### FAQ-0022 — Áp dụng miễn KYC với KH AF/Private luồng JVX như sau

**Câu trả lời chuẩn:**

Luồng áp dụng: CC (mở thẻ tín dụng);
 Đối tượng áp dụng: KH được định danh là KH Private, KH AF-Private (AF-Elite);
Phương thức KYC: Miễn KYC (đơn vị không cần chụp ảnh và chữ ký KH), ĐV upload ảnh trắng vào folder “miễn KYC”.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0022 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | Miễn KYC |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | miễn KYC; Private; AF-Private; AF-Elite; CC |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 47 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0023 — KH không có vân tay (không lấy được dấu vân tay) xử lý thế nào?

**Câu trả lời chuẩn:**

Trường hợp này luôn đi Miễn KYC.
Nguyên nhân: Đặc điểm sinh trắc của KH.
Cách xử lý: Chọn Miễn KYC; nếu CPC chưa đồng ý, đề nghị PSP truyền thông cho CPC.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0023 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | Miễn KYC |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; Sản phẩm (PSP) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 28/10/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | vân tay; miễn KYC |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 28/10/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-SP-003. |

#### Chủ đề: NFC

##### FAQ-0024 — Hồ sơ khi khởi tạo bị lỗi "Get info nfc error' thì xử lý như thế nào?

**Câu trả lời chuẩn:**

CBB cần  đẩy hồ sơ qua luồng Edoc (CSR nhập liệu).
Lưu ý: ĐVKD cần gửi mail ghi rõ mã hồ sơ, hình ảnh đính kèm và gửi về group tindungcanhantinchap@/Productfeedback_hb@ để được PSP xác nhận trước khi upload hồ sơ.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0024 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | NFC |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (PSP) |
| `DAU_MOI_PHU_TRACH` | tindungcanhantinchap@vpbank.com.vn; productfeedback_hb@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | Get info nfc error; eDoc; CSR; PSP |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 39 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0025 — Vi phạm thông tin NFC

**Câu trả lời chuẩn:**

Đơn vị kiểm tra lại thông tin nhập liệu và thông tin trên giấy tờ của KH xem có trùng khớp hay không. Thông tin cần kiểm tra: tên, số CCCD

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0025 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | NFC |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | vi phạm NFC; tên; số CCCD |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 41 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0026 — NFC/eKYC không qua bước dù đã thử nhiều lần?

**Câu trả lời chuẩn:**

IT hướng dẫn thử lại, gỡ ốp điện thoại, đổi thiết bị khác. Case 14855679 đã đổi thiết bị vẫn không được – BDM nghi lỗi CCCD, chưa có kết luận cuối.
Nguyên nhân: Chưa xác định (thiết bị/ốp lưng/CCCD).
Cách xử lý: 1) Gỡ ốp. 2) Đổi thiết bị. 3) Vẫn lỗi: ticket ITSM kèm mã HS, ảnh CCCD.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0026 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | NFC |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.MobApp) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hiep Le Ngoc (IT - DF.MobApp) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | NFC; eKYC; thiết bị |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 25/11/2026 \| Xác nhận: Hiep Le Ngoc (IT - DF.MobApp) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-005. |

##### FAQ-0027 — NFC/chip trả số CMND khác (hệ thống tự sinh CMND thứ 2) dù không nhập?

**Câu trả lời chuẩn:**

Số này do NFC (chip CCCD) trả về khi KH sinh trắc học; CX không quản trị dữ liệu này nên tiếp nhận theo hệ thống trả về. Cần cung cấp ảnh thể hiện số CCCD/CMND, ảnh CIF T24 thể hiện full doc number, ảnh VNeID để IT JV kiểm tra.
Nguyên nhân: Dữ liệu chip NFC.
Cách xử lý: 1) Chụp ảnh CCCD/CMND + CIF T24 (full doc number) + VNeID. 2) Gửi IT/ITSM.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0027 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | NFC |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT Jarvis; CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | NFC; CMND 9 số; doc number; VNeID |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 04/12/2026; 08/12/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-011. |

#### Chủ đề: OCR / Chụp ảnh

##### FAQ-0028 — KYC/OCR báo lỗi, đứng hình khi chụp – có phải lỗi hệ thống?

**Câu trả lời chuẩn:**

Nhiều case do mạng yếu (3G). Cần kiểm tra độ ổn định 4G/Wi-Fi rồi thử lại; nếu vẫn lỗi, quay video đo tốc độ mạng (fast.com) và thao tác eKYC gửi IT.
Nguyên nhân: Kết nối mạng không ổn định.
Cách xử lý: 1) Kiểm tra mạng 4G/Wi-Fi. 2) Thử lại. 3) Vẫn lỗi: quay màn hình đo mạng + thao tác quét gửi IT kèm user sale & mã HS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0028 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | OCR / Chụp ảnh |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.MobApp); CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hiep Le Ngoc, Hoai Vu Thu (IT - DF.MobApp); Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 03/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | KYC; mạng; 3G; OCR |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 05/11; 20/11; 25/11; 03/12/2026 \| Xác nhận: Hiep Le Ngoc, Hoai Vu Thu (IT - DF.MobApp); Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-004. |

##### FAQ-0029 — KYC lỗi đồng loạt 'giấy tờ tùy thân không hợp lệ/bị chỉnh sửa'?

**Câu trả lời chuẩn:**

IT xác nhận không phải gián đoạn hệ thống chung; phần lớn xuất phát từ CCCD; kết quả do SDK (CAKE) trả ra, IT đang check với CAKE. Chưa có kết luận cuối trong dữ liệu truy xuất.
Nguyên nhân: Kết quả từ SDK đối tác (CAKE)/chất lượng CCCD.
Cách xử lý: Gửi mã HS cụ thể (lead/app ID) cho IT để kiểm tra log.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0029 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | OCR / Chụp ảnh |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.USC, DF.MobApp) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Chinh Do Duc (IT - DF.MobApp); Hao Hoang Van, Luong Bui Thi (IT - DF.USC) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | KYC; CAKE; SDK; giấy tờ chỉnh sửa |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 12/11/2026 \| Xác nhận: Chinh Do Duc (IT - DF.MobApp); Hao Hoang Van, Luong Bui Thi (IT - DF.USC) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-006. |

##### FAQ-0030 — Chụp ảnh xong báo lỗi, vào lại không cho KYC tiếp?

**Câu trả lời chuẩn:**

Do call sang Bio bị timeout. Close hồ sơ và tạo hồ sơ MỚI, không copy hồ sơ cũ.
Nguyên nhân: Timeout khi gọi Bio.
Cách xử lý: 1) Close HS. 2) Tạo HS mới (không copy). 3) KYC lại.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0030 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | OCR / Chụp ảnh |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.MobApp) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hoai Vu Thu (IT - DF.MobApp) |
| `NGAY_XAC_NHAN` | 06/11/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | Bio timeout; KYC; tạo mới |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 06/11/2026 \| Xác nhận: Hoai Vu Thu (IT - DF.MobApp) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-007. |

##### FAQ-0031 — OCR báo lỗi BIO_CARD_134?

**Câu trả lời chuẩn:**

Lỗi 'GTTT hết hạn' – giấy tờ tùy thân của KH đã hết hạn. IT ghi nhận sẽ chỉnh message hiển thị cho rõ.
Nguyên nhân: Giấy tờ tùy thân hết hạn.
Cách xử lý: Yêu cầu KH dùng giấy tờ còn hiệu lực rồi tạo hồ sơ lại.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0031 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | OCR / Chụp ảnh |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.USC) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hao Hoang Van (IT - DF.USC) |
| `NGAY_XAC_NHAN` | 25/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | BIO_CARD_134; GTTT hết hạn; OCR |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 25/08/2026 \| Xác nhận: Hao Hoang Van (IT - DF.USC) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-008. |

##### FAQ-0032 — KYC báo 'tuổi không khớp' dù ngày sinh trùng CCCD?

**Câu trả lời chuẩn:**

Chưa có kết luận: CX kiểm tra thấy hồ sơ chưa có lịch sử KYC, nghi gửi sai mã HS; yêu cầu chụp full màn hình và trao đổi ITSM.
Cách xử lý: Gửi đúng mã HS, chụp full màn hình và toàn bộ trao đổi ITSM.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0032 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | OCR / Chụp ảnh |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT; CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | tuổi không khớp; KYC |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-016. |

#### Chủ đề: Phương thức KYC

##### FAQ-0033 — Ứng xử đối với mỗi phương thức KYC

**Câu trả lời chuẩn:**

KYC trực tiếp: -	CBKD Gặp trực tiếp KH & thực hiện kyc trên Jarvis Mobile (Jarvis X)
-	CBKD hướng dẫn KH hoàn thiện thông tin và ký VĂN BẢN XÁC MINH THÔNG TIN NHẬN BIẾT KHÁCH HÀNG. Sau đó: (1) upload Văn bản lên Jarvis và (2) upload ảnh/file pdf bao gồm Chữ ký và CCCD vào folder "Chữ ký” trên Jarvis
 
-	Thẻ phát hành ở trạng thái Card OK. KH thực hiện kích hoạt thể để sử dụng
Video call KYC: Thẻ phát hành sẽ ở trạng thái Card Not NFC: KH cần thực hiện NFC trên VPNEO/CN của VPBank và thực hiện kích hoạt thẻ trên VPNEO để có thể sử dụng
Liveness: -	Chỉ áp dụng đối với KH hiện hữu của VPBank
-	Thẻ phát hành sẽ ở trạng thái Card Not NFC: KH cần thực hiện NFC trên VPNEO/CN của VPBank và thực hiện kích hoạt thẻ trên VPNEO để có thể sử dụng
Miễn/Ngoại lệ KYC: -	CBKD gặp trực tiếp KH tuy nhiên không thể thực hiện KYC được trên Jarvis Mobile. CBKD cần nộp kèm hồ sơ:
	Truyền thông/xác nhận của Phòng SP/ Risk/ Thúc đẩy bán cho các trường hợp được chọn “Miễn KYC”
	Hình chụp CBKD với KH (tương tự luồng nộp hồ sơ qua CSR)
-	CBKD hướng dẫn KH hoàn thiện thông tin và ký VĂN BẢN XÁC MINH THÔNG TIN NHẬN BIẾT KHÁCH HÀNG. Sau đó: (1) upload Văn bản lên Jarvis và (2) upload ảnh/file pdf bao gồm Chữ ký và CCCD vào folder "Chữ ký” trên Jarvis (tương tự Phương thức KYC gặp mặt trực tiếp)
-	 Thẻ phát hành sẽ ở trạng thái Card Not NFC: KH cần thực hiện NFC trên VPNEO/CN của VPBank và thực hiện kích hoạt thẻ trên VPNEO để có thể sử dụng

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0033 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | Phương thức KYC |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | KYC trực tiếp; VKYC; liveness; miễn KYC; Card Not NFC |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 31 |
| `GHI_CHU` | Liên quan FAQ về Văn bản xác minh thông tin nhận biết KH theo hình thức KYC (KB JX-CPC-008). Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: VKYC

##### FAQ-0034 — Khi nào VKYC được coi là hoàn thành?

**Câu trả lời chuẩn:**

Kết quả phải có chữ 'pass' mới là KYC xong, và sau khi pass vẫn phải có bước KH xác nhận. KSV VKYC có thể đánh fail (VD 'CCCD không trùng khớp với CCCD đăng ký trên hệ thống').
Nguyên nhân: Hiểu sai trạng thái VKYC.
Cách xử lý: Kiểm tra trạng thái VKYC 'pass'; hướng dẫn KH xác nhận.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0034 |
| `NHOM_FAQ` | KYC / eKYC |
| `CHU_DE` | VKYC |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; VKYC 247 |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 24/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | VKYC; pass; 247 |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 21/08/2026; 24/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-003. |

### 2.3. Nhóm FAQ: Nhập liệu hồ sơ (30 câu hỏi)

#### Chủ đề: CCCD không thời hạn

##### FAQ-0035 — Trường hợp ngày hết hạn trên CCCD của KH là “Không thời hạn”

**Câu trả lời chuẩn:**

(1) Luồng trình: Super VIP
(2) Hướng dẫn KH cập nhật các điều kiện liên quan đến rule Need Update CIF như hiện tại và submit lại hồ sơ.

[Bổ sung từ trao đổi Teams/email – cập nhật 27/08/2026]: SP xác nhận: CCCD vô thời hạn thì nhập năm 9999 là đúng, ngày/tháng nhập bất kỳ đều không ảnh hưởng rule phê duyệt; đề nghị CPC xử lý tiếp, không cancel. CPC yêu cầu SP truyền thông bằng email chính thức. Update CIF cho trường hợp này đã đưa vào BRD của CPC.
Nguyên nhân: Cách nhập ngày hết hạn CCCD vô thời hạn chưa được truyền thông chính thức.
Cách xử lý: 1) CBBH/CO nhập năm hết hạn 9999. 2) SP gửi email truyền thông chính thức. 3) Theo dõi fix update CIF theo BRD.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0035 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | CCCD không thời hạn |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (UPLBH); CPC UW |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Trang Nguyen Thi Huyen (RB - UPLBH); Thanh Nguyen Giang (OPS - CPCUW) |
| `NGAY_XAC_NHAN` | 27/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | CCCD không thời hạn; 9999; Super VIP; update CIF |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 43 ; JX-CPC-009: CPC - Jarvis Sales IL \| 27/08/2026 \| Xác nhận: Trang Nguyen Thi Huyen (RB - UPLBH); Thanh Nguyen Giang (OPS - CPCUW) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | CPC yêu cầu Sản phẩm gửi email truyền thông chính thức về cách nhập năm 9999 (Teams 27/08/2026). Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: CIF / T24

##### FAQ-0036 — Hồ sơ cần Update CIF

**Câu trả lời chuẩn:**

Đối với KH ETB đã có CIF tại VPBank, trường hợp CPC trả về note yêu cầu: Cập nhật thông tin CIF + bổ sung chứng từ, ĐVKD cần thực hiện 2 bước bổ sung như sau
·         Bước 1. LOS trả về hồ sơ Need update CIF => thông tin cần update trùng khớp giữa T24 và Jarvis  bao gồm; Họ tên Kh, Ngày tháng năm sinh, Mobile number, số ID chính, số ID phụ,  ngày cấp, ngày hết hạn. Hướng dẫn KH ra quầy cập nhật CIF => submit hồ sơ
·         Bước 2. CPC tiếp tục trả hồ sơ về để bổ sung chứng từ => ĐVKD upload chứng từ bổ sung => submit hồ sơ

[Bổ sung từ trao đổi Teams/email – cập nhật 17/11/2026]: LOS là bên chấm – liên hệ LOS. SP lưu ý: KH phải cập nhật đủ và đúng Họ tên, Ngày sinh, Mobile, Số ID chính, Ngày cấp, Ngày hết hạn (VD ngày cấp CCCD trên T24 khác hồ sơ). Nếu KH không cập nhật hoặc cập nhật chưa đúng mà chuyển bước tiếp, hệ thống auto cancel (bước WA_UPDATE_INFO_NUC_JVS → EP_R3Close).
Nguyên nhân: Thông tin T24 chưa khớp hồ sơ.
Cách xử lý: 1) Đối chiếu 6 trường trên T24. 2) Cập nhật tại quầy. 3) Mới chuyển bước; vẫn lỗi gửi IT LOS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0036 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | CIF / T24 |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT LOS; Sản phẩm (UPLBH); CO |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX); Trang Nguyen Thi Huyen (RB - UPLBH); Anh Nguyen Tuan (OPS - CO) |
| `NGAY_XAC_NHAN` | 17/11/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | update CIF; T24; CPC trả về; bổ sung chứng từ |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 24 ; JX-CPC-007: Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 11/11/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 ; CPC - Jarvis Sales IL \| 11/11/2026; 17/11/2026 \| Xác nhận: Trang Nguyen Thi Huyen (RB - UPLBH); Anh Nguyen Tuan (OPS - CO) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0037 — Ứng xử đối với trường hợp KH có CCCD sai/bị hủy và bắt buộc nhập liệu vào các trường thông tin ID phụ trên hệ thống.

**Câu trả lời chuẩn:**

1. ĐVKD chỉ nhập liệu ID chính và các ID phụ là CMND.
2. CCCD bị sai/bị hủy ĐVKD KHÔNG NHẬP LIỆU TRÊN JARVIS X và note vào mục ghi chú để CPC nhận diện “KH có ID phụ là CCCD bị sai/bị hủy- Số xxxxx”.
3. CPC sẽ hỗ trợ nhập trực tiếp trên hệ thống ILLOS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0037 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | CIF / T24 |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | ID phụ; CCCD sai; CCCD bị hủy; ghi chú CPC |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 35 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0038 — Trường hợp KH có ID phụ là CMND bị trùng với số CMND của KH khác đã có CIF tại VPBank

**Câu trả lời chuẩn:**

• B1: ĐVKD hướng dẫn KH ra quầy mở CIF (nếu KH chưa có CIF tại VPBank) hoặc cập nhật CIF (nếu KH đã có CIF tại VPBank) gắn với số CMND bị trùng (CSR sẽ kiểm tra và thêm dấu chấm vào số CMND bị trùng theo quy định của VPBank từng thời kỳ)
• B2: Sau khi KH đã có CIF gắn với số CMND, ĐVKD thực hiện nhập liệu hồ sơ lên Jarvis X theo luồng Super VIP (nhập đầy đủ ID phụ là CMND có dấu chấm (VD: .012345678) mà đã được cập nhật lên T24)
• Lưu ý: 
- Bắt buộc phải thực hiện B1 trước khi nhập liệu hồ sơ lên Jarvis X. Nếu ĐVKD không hướng dẫn KH thực hiện B1, hồ sơ được duyệt cũng sẽ bị lỗi không giải ngân được.
- Tại bước DC, CPC kiểm tra nếu số CMND có dấu chấm của KH chưa được cập nhật trên T24 thì thực hiện cancel hồ sơ.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0038 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | CIF / T24 |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CSR chi nhánh; CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | CMND trùng; ID phụ; dấu chấm; Super VIP |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 46 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0039 — Hồ sơ báo Multi CIF dù KH đã cập nhật/đóng CIF tại quầy?

**Câu trả lời chuẩn:**

Hệ thống vẫn check ra 2 CIF. Các thông tin CIF, tên, SĐT (mọi số), doc number (mọi số), legal ID ở CIF không dùng đều phải có element 'không sử dụng'. KH ra quầy cập nhật theo câu 58 bộ hướng dẫn; kiểm tra CIF đã close đúng chuẩn và thời điểm close.
Nguyên nhân: CIF trùng chưa được vô hiệu hóa đầy đủ trên T24.
Cách xử lý: 1) Kiểm tra cả 2 CIF trên T24. 2) Ra quầy cập nhật theo câu 58. 3) Đảm bảo mọi trường của CIF không dùng được đánh dấu. 4) Tạo hồ sơ lại.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0039 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | CIF / T24 |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; CSR chi nhánh |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 09/11/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | Multi CIF; T24; câu 58 |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 28/10/2026; 09/11/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-BDM-001. |

##### FAQ-0040 — KH bị từ chối ETB/NTB – không có custtype có gây lỗi không?

**Câu trả lời chuẩn:**

Không có custtype không gây lỗi. Cần kiểm tra tên, SĐT, custtype; CX nhờ IT gọi MSA check nguyên nhân hit ETB/NTB khi cần.
Nguyên nhân: Lệch tên/SĐT/custtype giữa hồ sơ và T24.
Cách xử lý: 1) Kiểm tra tên, SĐT, CCCD/CMND. 2) Vẫn lỗi: gửi lead ID để IT check MSA.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0040 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | CIF / T24 |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; IT (DF.USC) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 29/10/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | ETB; NTB; custtype; MSA |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 29/10/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-BDM-002. |

##### FAQ-0041 — Hồ sơ bị yêu cầu cập nhật CIF do CCCD số 1 và 2 giống nhau, khác ngày cấp?

**Câu trả lời chuẩn:**

Sản phẩm (UPLBH) đã gửi truyền thông qua email sáng 17/11/2026. Với case CSM/ĐVKH không đồng ý thực hiện, gửi email case cụ thể cho Sản phẩm. IT LMS xác nhận một số HS (CFPL2611168320699, CFPL2611168312374) do CIF T24 tồn tại 2 cụm ID có ID number giống nhau – SP hướng dẫn ĐVKD.
Nguyên nhân: 2 document cùng số CCCD nhưng khác ngày cấp/nơi cấp/ngày hết hạn trên T24.
Cách xử lý: 1) Thực hiện theo email truyền thông 17/11. 2) Case ĐVKH không đồng ý: email kèm mã HS cho Sản phẩm.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0041 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | CIF / T24 |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (UPLBH); CSM chi nhánh |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Trang Nguyen Thi Huyen (RB - UPLBH); Dung Nguyen Thi Thuy (IT - LMS) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | cập nhật CIF; CCCD 2 document; ngày cấp |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 17/11/2026 \| Xác nhận: Trang Nguyen Thi Huyen (RB - UPLBH) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 ; CPC - Jarvis Sales IL \| 17/11/2026 \| Xác nhận: Dung Nguyen Thi Thuy (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-SP-002. |

##### FAQ-0042 — Lỗi 'Customer name not match'?

**Câu trả lời chuẩn:**

Tên trên hồ sơ không khớp tên trên T24. Đơn vị kiểm tra lại tên KH trên T24.
Nguyên nhân: Lệch tên giữa hồ sơ và T24.
Cách xử lý: Kiểm tra tên trên T24, điều chỉnh/cập nhật cho khớp rồi tạo lại hồ sơ.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0042 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | CIF / T24 |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 25/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | name not match; T24; tên |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 25/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-009. |

##### FAQ-0043 — Báo 'gián đoạn kết nối' khi check thông tin KH đã có CIF?

**Câu trả lời chuẩn:**

Service đang không gọi check được. Có 2 lựa chọn: (1) chờ; (2) ấn nút xanh – hệ thống sẽ xử lý KH như NTB.
Nguyên nhân: Service check CIF gián đoạn.
Cách xử lý: Chờ service phục hồi hoặc ấn nút xanh (đi như NTB).

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0043 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | CIF / T24 |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 26/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | gián đoạn kết nối; NTB |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 26/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-012. |

#### Chủ đề: Chọn thẻ

##### FAQ-0044 — Lỗi 'chọn thẻ' / không có phần chọn thẻ?

**Câu trả lời chuẩn:**

Đợt 09/11/2026: IT xử lý, xác nhận cả web và mobile đã ổn. Case 08/12/2026 (không có phần chọn thẻ) chưa có phản hồi.
Nguyên nhân: Lỗi hệ thống (09/11).
Cách xử lý: Thử lại; vẫn lỗi gửi ITSM.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0044 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Chọn thẻ |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.MobApp, DF.USC) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hoai Vu Thu (IT - DF.MobApp) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | chọn thẻ |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 09/11/2026; 08/12/2026 \| Xác nhận: Hoai Vu Thu (IT - DF.MobApp) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-024. |

#### Chủ đề: Consent / Link khách hàng

##### FAQ-0045 — Khách hàng không nhận được tin nhắn thông báo đường link Xác nhận đồng thuận cho ĐVKD xử lý hồ sơ (Consent)

**Câu trả lời chuẩn:**

ĐVKD chủ động gửi lại đường link Consent cho khách hàng: https://tinchapcanhan.vpbank.com.vn/theo-doi-ho-so/login
(*) Lưu ý: ĐVKD luôn kiểm tra trước với KH xem có đăng ký tài khoản Zalo = SĐT đang đăng ký hồ sơ hay không vì hệ thống sẽ giao tiếp với KH qua ZNS cho cả Consent + Xác nhận hợp đồng

[Bổ sung từ trao đổi Teams/email – cập nhật 05/12/2026]: (1) Đợt 04–05/12/2026: IT check với Zalo, đến 05/12 xác nhận Zalo đã gửi thành công. (2) Trường hợp KH không có Zalo (SĐT không tồn tại Zalo) thì không gửi được ZNS.
Nguyên nhân: Sự cố phía Zalo (đợt 12/2026) hoặc SĐT KH không đăng ký Zalo.
Cách xử lý: 1) Trước khi nộp, CBBH kiểm tra KH có Zalo trên SĐT khai báo. 2) Sự cố diện rộng: báo IT kèm mã HS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0045 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Consent / Link khách hàng |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Tan Pham Duy (IT - DF.USC); Dieu Phan Dinh (PTKD) dẫn phản hồi IT |
| `NGAY_XAC_NHAN` | 05/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | consent; Zalo; ZNS; link xác nhận |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 7 ; JX-IT-003: Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 05/12/2026 \| Xác nhận: Tan Pham Duy (IT - DF.USC) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 ; Chat 1:1 Ngan Ong Thi Bich – Dieu Phan Dinh \| 12/03/2026 \| Xác nhận: Dieu Phan Dinh (PTKD) dẫn phản hồi IT \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0046 — Khách hàng không nhận được tin nhắn thông báo đường link Xác nhận phát hành thẻ/giải ngân hồ sơ vay UPL; hoặc đường link xác nhận qua tin nhắn bị lỗi

**Câu trả lời chuẩn:**

ĐVKD chủ động gửi lại đường link Xác nhận cho khách hàng: https://tinchapcanhan.vpbank.com.vn/theo-doi-ho-so/login
(*) Lưu ý: ĐVKD luôn kiểm tra trước với KH xem có đăng ký tài khoản Zalo = SĐT đang đăng ký hồ sơ hay không vì hệ thống sẽ giao tiếp với KH qua ZNS cho cả Consent + Xác nhận hợp đồng

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0046 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Consent / Link khách hàng |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | link xác nhận; phát hành thẻ; giải ngân; Zalo |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 17 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0047 — Xác nhận đồng ý với hoạt động xử lý dữ liệu cá nhân (Consent)

**Câu trả lời chuẩn:**

Các hình thức Khách hàng Consent hồ sơ:
- KH xác nhận consent bản cứng: áp dụng bắt buộc HS nào đã KYC bằng App Jarvis trước khi Submit lên Round 1
- KH xác nhận consent trên website: Hình thức này áp dụng cho các trường hợp còn lại, ngoại trừ HS nào đã KYC bằng App Jarvis trước khi submit lên Round 1
TH1: Khách hàng xác nhận Consent bản cứng => các bước thực hiện như sau:
·         Bước 1. CBBH tư vấn đúng “Mẫu văn bản xác nhận đồng ý xử lý dữ liệu cá nhân” (MB02.HDM-RR.HĐ.AN/03  ban hành kèm 342-2025-HDM-TGĐ), Ưu tiên lựa chọn phương án "Tôi đồng ý với toàn bộ mục đích xử lý DLCN của VPBank theo Văn bản này". KH ký tươi, upload vào Folder Chấp thuận chia sẻ dữ liệu cá nhân
·         Bước 2. CBBH chỉ được chọn hình thức “KH xác nhận bản cứng”  và nhập liệu theo lựa chọn KH  trên màn hình Jarvis. CBBH lưu ý cần tích chọn đúng các mục đích lựa chọn của KH trên màn hình Jarvis và chịu trách nhiệm với nội dung này.
·         Bước 3. CBBH submit hồ sơ lên Round 1
TH2: KH xác nhận consent trên website => các bước thực hiện như sau:
·         Bước 1. CBBH nhập liệu 1 số thông tin cơ bản của KH để khởi tạo hồ sơ. CBBH chọn hình thức consent “KH xác nhận trên website”
·         Bước 2. KH nhận Zalo ZNS có nội dung yêu cầu KH xác nhận đăng ký HS và nút "Xác nhận". KH truy cập portal và xác nhận
·         Bước 3. Hệ thống nhận lại kết quả KH đã xác nhận thành công & Tự động nộp hồ sơ lên Round 1
·         Bước 4. Hệ thống Jarvis gen Form Consent và in chữ ký KH dưới dạng OTP timestamp và lưu trữ vào Foler Chấp thuận chia sử dữ liệu

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0047 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Consent / Link khách hàng |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | consent; dữ liệu cá nhân; bản cứng; website |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 21 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0048 — Nội dung dành riêng cho KH Private

**Câu trả lời chuẩn:**

Đã cập nhật bỏ bước Consent cho KH Private > Trên giao diện của CBBH vẫn yêu cầu chọn phương án Consent = Chấp thuận qua website, tuy nhiên chọn xong thì HS sẽ được nộp lên LOS luôn mà không yêu cầu KH/CBBH cung cấp bằng chứng/document

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0048 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Consent / Link khách hàng |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | Private; consent; website |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 48 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0049 — Nội dung dành riêng cho HS đăng ký từ Landing page CC/UPL (HS cho đội bán TLS north)

**Câu trả lời chuẩn:**

Đã cập nhật bỏ bước Consent cho KH > Trên giao diện của CBBH vẫn yêu cầu chọn phương án Consent = Chấp thuận qua website, tuy nhiên chọn xong thì HS sẽ được nộp lên LOS luôn mà không yêu cầu KH/CBBH cung cấp bằng chứng/document

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0049 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Consent / Link khách hàng |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | landing page; TLS North; consent |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 49 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Copy hồ sơ

##### FAQ-0050 — Nếu copy hồ sơ thì có được chuyển luồng hay không (ví dụ: chuyển từ luồng thường sang luồng ngoại lệ)

**Câu trả lời chuẩn:**

Được, cho phép chọn lại loại luồng Thường hay Ngoại lệ khi copy hồ sơ (Trước đây là copy hồ sơ, hồ sơ gốc là luồng gì thì hồ sơ mới là luồng đó)

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0050 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Copy hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | copy hồ sơ; chuyển luồng; ngoại lệ |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 51 |
| `GHI_CHU` | Q&A v14 đánh dấu cập nhật: 14.9. Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0051 — Copy hồ sơ cũ để trình ngoại lệ overriding bị kẹt R1, không đi tiếp/hủy được?

**Câu trả lời chuẩn:**

CX hướng dẫn gửi ITSM.
Cách xử lý: Gửi ticket ITSM.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0051 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Copy hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | overriding; copy hồ sơ; R1 |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 27/10/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-020. |

#### Chủ đề: Danh mục địa danh

##### FAQ-0052 — Thông tin tài sản/địa danh trên JarvisX hiển thị sai (VD 'Long Đất' thay 'Đất Đỏ'), không nhập khác được?

**Câu trả lời chuẩn:**

Chưa có câu trả lời.
Cách xử lý: Gửi ITSM.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0052 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Danh mục địa danh |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | địa danh; danh mục |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 12/11/2026 \| Xác nhận: — \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-027. |

#### Chủ đề: Hồ sơ trùng / hồ sơ tồn

##### FAQ-0053 — Hồ sơ bị từ chối do 'KH đang có thẻ/hồ sơ open' dù KH không có thẻ?

**Câu trả lời chuẩn:**

IT LMS kiểm tra: KH đang có hồ sơ open trên LOS (VD hồ sơ eKYC đã phê duyệt chưa mở thẻ). Trường hợp JarvisX đã cancel nhưng lúc cancel gọi lên LOS bị lỗi → LOS chưa cancel; cần tạo ticket để cancel trên LOS.
Nguyên nhân: Hồ sơ tồn trên LOS.
Cách xử lý: 1) Gửi mã HS cho IT LMS tra hồ sơ tồn. 2) Tạo ticket ITSM cancel hồ sơ tồn trên LOS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0053 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Hồ sơ trùng / hồ sơ tồn |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Nguyen Thi Thuy, Hoa Vu Thi (IT - LMS) |
| `NGAY_XAC_NHAN` | 27/10/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | hồ sơ open; đang có thẻ; LOS |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 09/10/2026; 27/10/2026 \| Xác nhận: Dung Nguyen Thi Thuy, Hoa Vu Thi (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-BDM-010. |

##### FAQ-0054 — Hồ sơ đã close nhưng JarvisX vẫn báo trùng?

**Câu trả lời chuẩn:**

Chưa có kết luận (DBS báo đã close; CX hỏi nguồn xác nhận close).
Cách xử lý: Gửi ảnh xác nhận close của DBS + lead ID.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0054 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Hồ sơ trùng / hồ sơ tồn |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT; DBS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | check trùng; close |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 13/07/2026 \| Xác nhận: — \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-021. |

#### Chủ đề: Ký tự đặc biệt

##### FAQ-0055 — Tên có chứa ký tự đặc biệt

**Câu trả lời chuẩn:**

Nhập liệu hồ sơ theo luồng ngoại lệ (Super vip). Lưu ý: 
     + Đối với tên có chứa ký tự đặc biệt có thể nhập liệu được: yêu cầu nhập đầy đủ ký tự dấu (VD: H'Hen Niê  H'Hen Niê)
     + Đối với tên có chứa ký tự đặc biệt không thuộc bảng chữ cái tiếng Việt chuẩn: chấp nhận nhập tên không dấu 
      (VD: Y LIM HMŏk  Y LIM HMOk, H BĂN ÊÑUÔL  H BAN ENUOL)
- Hình thức KYC: chọn Miễn Kyc

[Bổ sung từ trao đổi Teams/email – cập nhật 02/12/2026]: Theo Q&A mục 44: nhập theo luồng ngoại lệ (Super VIP); tên có ký tự đặc biệt nhập được thì nhập đủ dấu; ký tự ngoài bảng chữ cái tiếng Việt chuẩn chấp nhận không dấu; hình thức KYC chọn Miễn KYC. Một số case vẫn vi phạm ETB/NFC (lead 934364, 1182997) – phải gửi ticket ITSM (CX không xem được log NFC).
Nguyên nhân: Ký tự đặc biệt không khớp dữ liệu NFC/T24.
Cách xử lý: 1) Luồng ngoại lệ Super VIP. 2) Nhập tên đúng quy tắc mục 44. 3) KYC: Miễn KYC. 4) Vẫn lỗi NFC/ETB: ticket ITSM.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0055 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Ký tự đặc biệt |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (UPLBH); CX MKT; IT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Huy Nguyen Tran trích Q&A mục 44; Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 02/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | ký tự đặc biệt; tên; Super VIP; miễn KYC |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 44 ; JX-SP-001: Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 29/10/2026; 02/12/2026 \| Xác nhận: Huy Nguyen Tran trích Q&A mục 44; Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Q&A v14 đánh dấu cập nhật: 10.9. Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0056 — OCR đọc sai dấu tên KH (VD: Ă thành Â) – có đi Miễn KYC được không?

**Câu trả lời chuẩn:**

Không đi Miễn KYC. Tạo hồ sơ mới, điền tên trước, qua bước 1.1 rồi mới KYC. Hồ sơ cũ khởi tạo từ trước (VD app 15341300, khởi tạo 02/12) cần làm bộ mới.
Nguyên nhân: OCR đọc sai ký tự có dấu.
Cách xử lý: 1) Tạo HS mới. 2) Nhập tên đúng trước. 3) Qua bước 1.1 mới KYC. 4) Không dùng lại HS cũ.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0056 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Ký tự đặc biệt |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | OCR sai dấu; tên; miễn KYC |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 15/12/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-010. |

#### Chủ đề: OCR sao kê

##### FAQ-0057 — Nghi ngờ lỗi OCR Bankstatment

**Câu trả lời chuẩn:**

Không phải lỗi mà CBB cần 

- CBB chờ 5 phút mới ấn kiểm tra kết quả OCR.
- Trường hợp sau 5 lần ấn kiểm tra kết quả OCR mà hệ thống không đọc OCR thành công thì CBB thực hiện nhập liệu hồ sơ manual như luồng không OCR, CBB lưu ý không tải lại file sao kê đã OCR không thành công, - Chỉ upload lại hồ sơ khi có sự thay đổi file sao kê

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0057 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | OCR sao kê |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | OCR; bank statement; sao kê |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 34 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Thông tin tham chiếu

##### FAQ-0058 — Hồ sơ bị chặn do tên người tham chiếu (reference) quá dài/ký tự?

**Câu trả lời chuẩn:**

Form UPL đang chặn độ dài tên reference 30 ký tự; LOS chặn một số ký tự ở ref name. IT LMS trao đổi SP xem có nới không; trước mắt ĐVKD xử lý nhập lại.
Nguyên nhân: Giới hạn trường reference name.
Cách xử lý: Nhập tên tham chiếu ≤ 30 ký tự, không ký tự đặc biệt.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0058 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Thông tin tham chiếu |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS); Sản phẩm |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Nguyen Thi Thuy (IT - LMS) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | reference; độ dài; 30 ký tự |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 28/08/2026 \| Xác nhận: Dung Nguyen Thi Thuy (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-033. |

#### Chủ đề: Tra cứu hồ sơ

##### FAQ-0059 — ĐVKD muốn kiểm tra kết quả phê duyệt hồ sơ & kết quả hủy/từ chối hồ sơ (nếu có)

**Câu trả lời chuẩn:**

(*) Lưu ý: Với hồ sơ có lý do từ chối có nội dung là: App bị đóng do các app liên quan thì ĐVKD cần truy cập vào App liên quan (Tìm theo Mũi tên xanh lá cạnh trường LeadID) để xem lý do cụ thể

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0059 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Tra cứu hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | kết quả phê duyệt; từ chối; app liên quan; LeadID |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 9 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0060 — ĐVKD muốn kiểm tra lịch sử xử lý hồ sơ (hồ sơ được xử lý tới bước nào, thời điểm xử lý tại các bước)

**Câu trả lời chuẩn:**

Truy cập chi tiết hồ sơ, kiểm tra trong mục Lịch sử

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0060 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Tra cứu hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | lịch sử; tiến độ; bước xử lý |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 12 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0061 — Cách kiểm tra trạng thái hồ sơ trên IL LOS & ghi chú của CPC (nếu có)

**Câu trả lời chuẩn:**

Truy cập chi tiết hồ sơ, kiểm tra trong mục Trạng thái trên LOS

1. Để kiểm tra HS đang ở bước nào trên ILLOS, do đơn vị nào đang xử lý trong số Fraud Control / CPC / Field thì ấn vào Trạng thái trên LOS (Lưu ý, hệ thống không hiện cụ thể user xử lý, vì đây là thông tin không được phép chia sẻ). Lưu ý không ấn quá nhiều lần liên tiếp, vì hệ thống có giới hạn về số lượt truy cập trong 1 khoảng thời gian nhất định.
2. Để kiểm tra cụ thể note của CPC trả về với các trường hợp HS bị trả lại/hủy/từ chối từ CPC => Nhấp vào Lịch sử và xem thông tin tương ứng tại dòng sự kiện gần nhất

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0061 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Tra cứu hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | trạng thái trên LOS; ghi chú CPC; lịch sử |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 13 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0062 — Khách hàng muốn theo dõi tiến độ của hồ sơ, tìm kiếm thông tin liên lạc của CBB trình hồ sơ

**Câu trả lời chuẩn:**

Khách hàng có thể theo dõi trên đường link sau: https://tinchapcanhan.vpbank.com.vn/theo-doi-ho-so/login

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0062 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Tra cứu hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | khách hàng theo dõi; tiến độ; liên hệ CBB |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 14 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Trích nợ tự động

##### FAQ-0063 — Nhập liệu tài khoản trích nợ tự động cho hồ sơ thẻ tín dụng (CC) như thế nào?

**Câu trả lời chuẩn:**

·        TH1: KH chưa có STK tại VPBank => không nhập được STK => ĐVKD bắt buộc chọn Không trích nợ, không được chọn Trích nợ tự động
·        TH2: KH đã có & muốn sử dụng STK hiện hữu tại VPBank để đăng ký trích nợ tự động => ĐVKD cần chọn theo droplist hoặc điền chính xác STK của KH vào mục STK trích nợ

[Gộp từ Q&A v14 STT 40]: Hệ thống sẽ gọi service và xổ ra droplist tài khoản trích nợ tự động thỏa mãn để CBB chọn 
Trường hợp không xổ ra drop list => CBB tự nhập TK trích nợ tự động
Lưu ý , nếu CBB nhập sai TK trích nợ tự động, hệ thống sẽ không thể sinh thẻ. Trường hợp này CBB sẽ phải tạo lại hồ sơ mới

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0063 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Trích nợ tự động |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | trích nợ tự động; STK; thẻ tín dụng; droplist |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 25 ; QnA v14 > STT 40 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Upload chứng từ

##### FAQ-0064 — ĐVKD không tìm được file định dạng .zip để upload lên hệ thống

**Câu trả lời chuẩn:**

Trên một số thiết bị, khi hiển thị cửa sổ chọn file hệ thống tự động chọn định dạng Custom files dẫn tới không hiển thị file định dạng .zip => ĐVKD lựa chọn định dạng file thành All files

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0064 |
| `NHOM_FAQ` | Nhập liệu hồ sơ |
| `CHU_DE` | Upload chứng từ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | upload; file zip; All files |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 15 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

### 2.4. Nhóm FAQ: Sản phẩm / Chính sách (14 câu hỏi)

#### Chủ đề: Chứng từ khoản vay

##### FAQ-0065 — Lưu ý đối với những khoản vay có Giá trị đề xuất > 100tr

**Câu trả lời chuẩn:**

ĐVKD hướng dẫn Khách hàng và bên thứ 3 thụ hưởng ký mẫu biểu Văn bản xác nhận và upload cùng hồ sơ

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0065 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Chứng từ khoản vay |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | 100tr; văn bản xác nhận; bên thụ hưởng |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 19 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Dư nợ điện tử

##### FAQ-0066 — Lưu ý về Dư nợ điện tử tối đa/Khách hàng

**Câu trả lời chuẩn:**

·        Dư nợ tối đa/Khách hàng là 100tr
·        Trường hợp tổng nhu cầu vay lần này và dư nợ theo phương thức điện tử hiện tại của KH > 100 triệu => chỉ được chọn phương thức KYC gặp mặt trực tiếp. Nếu chọn phương thức VKYC/EKYC hồ sơ sẽ bị lỗi ko giải ngân được

[Bổ sung từ trao đổi Teams/email – cập nhật 06/07/2026]: Phản hồi trong dữ liệu truy xuất bị cắt; chưa xác định đầu mối.
Cách xử lý: Áp dụng quy tắc cancel theo luồng (sale tự hủy/chờ 7 ngày).

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0066 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Dư nợ điện tử |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | 06/07/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | dư nợ điện tử; 100tr; KYC gặp mặt; VKYC; eKYC |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 26 ; JX-BDM-009: JavisX- Telesales \| 06/07/2026 \| Xác nhận: — \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Câu hỏi JX-BDM-009 (chưa có câu trả lời trên Teams) đã có hướng dẫn trong Q&A v14. Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Hạn mức

##### FAQ-0067 — Lỗi hạn mức (Shopee/PCB) và 'Tải chứng từ lên LOS lỗi'?

**Câu trả lời chuẩn:**

Lỗi hạn mức PCB đã được LOS fix (05/2026). Nếu là lỗi PCB-D: hủy hồ sơ và đẩy bộ mới. Case Shopee: thử đẩy bộ khác (chưa có kết luận).
Nguyên nhân: Lỗi LOS (PCB).
Cách xử lý: Hủy HS, đẩy lại bộ mới.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0067 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Hạn mức |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT LOS; Sản phẩm (UPLBH) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Trang Nguyen Thi Huyen (RB - UPLBH) |
| `NGAY_XAC_NHAN` | 18/05/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | PCB; hạn mức; Shopee; LOS |
| `NGUON_THAM_CHIEU` | [IT, CX, Thúc đẩy bán] Quy trình tạo mới/cập nhật tài khoản Jarvis X \| 18/05/2026 \| Xác nhận: Trang Nguyen Thi Huyen (RB - UPLBH) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-IT-023. |

#### Chủ đề: Loại thẻ

##### FAQ-0068 — Mở thẻ báo 'loại thẻ không đúng quy định', CO không lưu/submit được?

**Câu trả lời chuẩn:**

(1) Thẻ World với KH Staff: có bán nhưng đầu CFF đang chặn – SP sửa trong batch 24/10/2026; CPC note đơn vị liên hệ Phòng SP. (2) Thẻ MWG với sub CC_UNIFIED (Xsell): theo BRD batch 6 sub này không bán MWG, cấu hình LOS không cho phép – bỏ thẻ MWG, cập nhật Confluence. (3) Các case JCB, PCB…: gửi IT LMS kiểm tra cấu hình.
Nguyên nhân: Cấu hình loại thẻ theo sub product trên LOS/CFF.
Cách xử lý: Kiểm tra bảng loại thẻ theo sub; sai cấu hình gửi IT LMS/SP.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0068 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Loại thẻ |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (UPLBH, LeD); IT (LMS) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Quynh Quan Thi Hong (RB - UPLBH); Thinh Nguyen Lam Truong (RB - LeD); Hoa Vu Thi (IT - LMS) |
| `NGAY_XAC_NHAN` | 08/10/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | loại thẻ; World; Staff; MWG; CC_UNIFIED |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 11/09; 14/09; 08/10/2026 \| Xác nhận: Quynh Quan Thi Hong (RB - UPLBH); Thinh Nguyen Lam Truong (RB - LeD); Hoa Vu Thi (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-SP-012. |

#### Chủ đề: Luồng ngoại lệ

##### FAQ-0069 — Trình hồ sơ theo luồng ngoại lệ (Overriding / Super VIP / VVIP) trên JarvisX như thế nào?

**Câu trả lời chuẩn:**

ĐVKD có thể trình hồ sơ theo luồng ngoại lệ ngay trên JarvisX, không cần qua CSR hỗ trợ nhập liệu.
Cách thực hiện: tại bước khởi tạo hồ sơ, ĐVKD chọn luồng trình Ngoại lệ, sau đó chọn Customer type = Overriding/Supervip/VVIP
(*) Lưu ý: ĐVKD cần xác định đúng luồng trình hồ sơ. Nếu chọn sai sẽ không sửa được luồng và phải cancel hồ sơ nộp lại
Customer type = Overriding: Hồ sơ có ngoại lệ 1 hoặc nhiều tiêu chí theo QĐ sản phẩm
=> ĐVKD nộp kèm phê duyệt ngoại lệ
Customer type = Supervip: Hồ sơ chuẩn lệ theo QĐ sản phẩm nhưng không đi được luồng Normal vì 1 số lý do đặc biệt (Hệ thống chưa setup, chính sách Pilot,...)
=> Chỉ được nộp hồ sơ theo luồng Super VIP với các trường hợp có email truyền thông/xác nhận của Phòng SP/ Rủi ro/ Thúc đẩy bán
Customer type = VVIP: Hồ sơ không đáp ứng QĐ sản phẩm, vi phạm tiêu chí knock-out & được phê duyệt ngoại lệ đặc biệt từ các cấp lãnh đạo có thẩm quyền
=> Chỉ được nộp hồ sơ theo luồng VVIP với các trường hợp có email hướng dẫn/xác nhận của Phòng SP/ Rủi ro/ Thúc đẩy bán

[Bổ sung từ trao đổi Teams/email – cập nhật 30/06/2026]: Bắt buộc có email truyền thông/xác nhận từ Phòng Sản phẩm, Risk hoặc Thúc đẩy bán. Tại màn hình khởi tạo: chọn luồng Ngoại lệ, Customer type = Super VIP. Chọn sai luồng không sửa được – phải hủy và nộp lại. Giải ngân có điều kiện (cam kết tất toán TCTD khác/VPBank): chọn 'Giải ngân có điều kiện = Có', ghi chú cho CPC; sau phê duyệt CBKD upload chứng từ tất toán, CBQL xác nhận trên Jarvis trước giải ngân.
Nguyên nhân: Quy định luồng ngoại lệ.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0069 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Luồng ngoại lệ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm; Risk; Thúc đẩy bán |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dieu Phan Dinh (PTKD) – trích hướng dẫn |
| `NGAY_XAC_NHAN` | 30/06/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | ngoại lệ; Overriding; Super VIP; VVIP; customer type |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 11 ; JX-SP-006: Chat 1:1 Kieu Diep Cong Diem – Dieu Phan Dinh \| 30/06/2026 \| Xác nhận: Dieu Phan Dinh (PTKD) – trích hướng dẫn \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Câu hỏi gốc STT 11 trong Q&A v14 bị trùng nội dung với STT 9; đã đặt lại câu hỏi theo nội dung trả lời. Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0070 — Lưu ý khi trình luồng ngoại lệ

**Câu trả lời chuẩn:**

Khi trình các hồ sơ luồng ngoại lệ SUPERVIP, VVIP, OVERRIDING, nếu có ghi chú cho CPC thì đơn vị cần note tại đúng mục Annotation để CPC nhận biết và xử lý. Nếu đơn vị không note ở Annotation, CPC sẽ chuyển hồ sơ về luồng thường và ảnh hưởng đến kết quả phê duyệt của hồ sơ

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0070 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Luồng ngoại lệ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | annotation; ngoại lệ; Super VIP; VVIP; Overriding |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 45 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Mã từ chối

##### FAQ-0071 — Mã từ chối DA12_005 – Customer group là gì?

**Câu trả lời chuẩn:**

Reject Description for Sale: Product policy – hệ thống đang chặn theo tiêu chí đối tượng KH; kiểm tra các tiêu chí đối tượng KH có đúng policy.
Nguyên nhân: Không thỏa tiêu chí đối tượng KH.
Cách xử lý: Đối chiếu tiêu chí đối tượng KH của chính sách.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0071 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Mã từ chối |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC (CO) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Nam Le Van (OPS - CO) |
| `NGAY_XAC_NHAN` | 24/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | DA12_005; Customer group; Product policy |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 24/08/2026 \| Xác nhận: Nam Le Van (OPS - CO) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-017. |

#### Chủ đề: Rule chặn hồ sơ

##### FAQ-0072 — Hồ sơ hit rule bảo hiểm đầu tư (HĐBH đầu tư ≤ 60 ngày) – cancel làm lại được không?

**Câu trả lời chuẩn:**

Không. Hồ sơ dính rule bảo hiểm đầu tư thì cancel làm lại vẫn bị. KH chỉ có 2 lựa chọn: tất toán hợp đồng bảo hiểm hoặc không vay được. Message 'gián đoạn' hiển thị là message nhầm.
Nguyên nhân: Rule BHĐT ≤ 60 ngày.
Cách xử lý: Hướng dẫn đơn vị: KH tất toán HĐBH đầu tư hoặc dừng hồ sơ.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0072 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Rule chặn hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; IT (DF.USC); OPS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX); Hao Hoang Van (IT - DF.USC) |
| `NGAY_XAC_NHAN` | 14/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | bảo hiểm đầu tư; 60 ngày; BHDT |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 14/12/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Hao Hoang Van (IT - DF.USC) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-SP-007. |

##### FAQ-0073 — Hồ sơ báo 'không thể khai thác' khi nộp lại?

**Câu trả lời chuẩn:**

KH thuộc danh sách vi phạm KSSV.
Nguyên nhân: Danh sách vi phạm KSSV.
Cách xử lý: Dừng khai thác KH này.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0073 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Rule chặn hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (UPLBH) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Trang Nguyen Thi Huyen (RB - UPLBH) |
| `NGAY_XAC_NHAN` | 25/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | KSSV; không thể khai thác |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 25/08/2026 \| Xác nhận: Trang Nguyen Thi Huyen (RB - UPLBH) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-SP-010. |

##### FAQ-0074 — Hồ sơ bị chặn theo quy định 810 (trình lại trong 7 ngày) – tính thế nào?

**Câu trả lời chuẩn:**

Phải sau 07 ngày kể từ ngày hồ sơ gần nhất bị từ chối mới được trình hồ sơ tiếp theo. Rule đếm cả code Cancel lẫn Reject (Risk xác nhận). Cảnh báo do S1 trả ra – chi tiết check với Risk; CPC xem tại màn hình dedupe. Câu hỏi 'dính code 810 có trình ngoại lệ để đi tiếp được không' chưa được trả lời.
Nguyên nhân: Rule Risk 810 / Reject 2 lần trong 7 ngày.
Cách xử lý: 1) Kiểm tra lịch sử HS cancel/reject trong 7 ngày. 2) Chờ đủ 7 ngày rồi nộp lại. 3) Nghi sai: gửi Risk (RBCPMD) kiểm tra.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0074 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Rule chặn hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Risk (RMD - RBCPMD); CPC UW |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Thang Nguyen Tat (RMD - RBCPMD); Thanh Nguyen Giang (OPS - CPCUW); Dung Nguyen Thi Thuy (IT - LMS) |
| `NGAY_XAC_NHAN` | 15/09/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | 810; 7 ngày; reject; cancel; dedupe; S1 |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 14–15/09/2026 \| Xác nhận: Thang Nguyen Tat (RMD - RBCPMD); Thanh Nguyen Giang (OPS - CPCUW); Dung Nguyen Thi Thuy (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-010. |

##### FAQ-0075 — Reject Round 2 'Vi phạm chính sách – check lại sau 7 ngày' nhưng chuyển user khác lại pass?

**Câu trả lời chuẩn:**

Chưa có câu trả lời trong dữ liệu truy xuất.
Nguyên nhân: Nghi liên quan user CBB chuyển vùng.
Cách xử lý: Gửi ITSM kèm user và mã HS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0075 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Rule chặn hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT; CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | Round 2; reject; user |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 24/08/2026 \| Xác nhận: — \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-025. |

#### Chủ đề: Điều kiện chính sách

##### FAQ-0076 — Tại màn hình chọn chính sách, hệ thống không hiện thị toàn bộ chính sách

**Câu trả lời chuẩn:**

Hệ thống tự động gợi ý chính sách bán phù hợp với thông tin khai báo tại R1 của Khách hàng (Độ tuổi, Nơi ở hiện tại, Công việc & Thu nhập,..)
(*) Ví dụ: Khách hàng mong muốn đăng ký vay UPL theo chính sách Upper HHB => khi nhập liệu cần chọn đúng loại hình thu nhập là Kinh doanh hay vì Toàn thời gian/Bán thời gian

[Bổ sung từ trao đổi Teams/email – cập nhật 26/06/2026]: Theo Q&A JarvisX mục 8: hệ thống tự gợi ý chính sách theo thông tin khai báo R1 (độ tuổi, nơi ở, công việc & thu nhập…). Cần nhập đúng, VD Upper HHB phải chọn loại hình thu nhập 'Kinh doanh' thay vì Toàn/Bán thời gian.
Nguyên nhân: Nhập liệu R1 không khớp điều kiện chính sách.
Cách xử lý: Kiểm tra lại nhập liệu R1, đặc biệt loại hình thu nhập.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0076 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Điều kiện chính sách |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | BDM (PTKD MB) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Anh Hoang (BDM) |
| `NGAY_XAC_NHAN` | 26/06/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | chọn chính sách; R1; thu nhập; Upper HHB |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 8 ; JX-SP-009: Email 'RE: CN Đồng Tâm - Hỗ trợ trình hồ sơ JarvisX chương trình UPL_TAX' \| 26/06/2026 \| Xác nhận: Anh Hoang (BDM) \| (email) |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0077 — KH 'không thỏa mãn bất kỳ chính sách nào'?

**Câu trả lời chuẩn:**

Thuộc phạm trù chính sách, thường do: tuổi, tình trạng việc làm, chức vụ, giá trị hợp đồng lao động. Đơn vị tự check chính sách (VD case KH 66 tuổi > giới hạn 65 của chính sách vay CASA OB).
Nguyên nhân: Thông tin R1 không thỏa điều kiện chính sách.
Cách xử lý: Đối chiếu điều kiện chính sách (tuổi, việc làm, chức vụ, HĐLĐ) trước khi hỏi.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0077 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Điều kiện chính sách |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; Sản phẩm |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 09/11/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | chính sách; tuổi; không thỏa |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 09/11/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-SP-008. |

#### Chủ đề: Đối tượng khách hàng

##### FAQ-0078 — Lưu ý đối với Khách hàng có Quốc tịch nước ngoài

**Câu trả lời chuẩn:**

Hiện tại JarvisX chưa cho phép nộp hồ sơ Khách hàng là người nước ngoài, ĐVKD trình hồ sơ qua RLOS cũ (luồng eDoc CSR)

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0078 |
| `NHOM_FAQ` | Sản phẩm / Chính sách |
| `CHU_DE` | Đối tượng khách hàng |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | quốc tịch nước ngoài; RLOS; eDoc CSR |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 20 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

### 2.5. Nhóm FAQ: CPC / Thẩm định (17 câu hỏi)

#### Chủ đề: Chứng từ / Nghị quyết

##### FAQ-0079 — Nghị quyết phê duyệt (DOCAU) bị chuyển sang mục chứng từ ĐVKD, mốc thời gian upload thay đổi sau phê duyệt?

**Câu trả lời chuẩn:**

Không phải ĐVKD sửa nội dung: với HS cam kết tất toán, SM đẩy ngược về sale bổ sung, khi submit lại thì front-end upload lại toàn bộ bộ chứng từ (gồm DOCAU) lên LOS nên timestamp thay đổi, nội dung file không đổi. IT JV đang đánh giá giải pháp chặn. CPC yêu cầu IT xác nhận trên ticket SR-645122 để có cơ sở xử lý tiếp.
Nguyên nhân: Front-end upload lại toàn bộ chứng từ khi submit lại.
Cách xử lý: 1) IT xác nhận trên ticket. 2) Theo dõi giải pháp chặn của IT JV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0079 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Chứng từ / Nghị quyết |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT JV (DF.USC); IT (LMS); CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hoa Vu Thi, Dung Nguyen Thi Thuy (IT - LMS); Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | DOCAU; nghị quyết phê duyệt; upload đè; cam kết tất toán |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 05/10/2026 \| Xác nhận: Hoa Vu Thi, Dung Nguyen Thi Thuy (IT - LMS); Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-015. |

#### Chủ đề: Chứng từ theo hình thức KYC

##### FAQ-0080 — Hồ sơ VKYC/eKYC (liveness) có bắt buộc cung cấp Văn bản xác minh thông tin nhận biết KH không?

**Câu trả lời chuẩn:**

Theo Sản phẩm (UPLBH): KHÔNG bắt buộc với VKYC/eKYC (eKYC = liveness). Chỉ luồng PKYC và No_KYC mới cần cung cấp VB xác minh thông tin nhận biết KH tại thời điểm nộp. CPC (UW) phản ánh nội dung này mâu thuẫn với một email SP đầu 06/2026 về chứng từ gửi KSRRVH; CO đề nghị SP gửi email truyền thông chính thức để CPC áp dụng toàn bộ CO.
Nguyên nhân: CPC trả hàng loạt hồ sơ VKYC về yêu cầu VB xác minh; truyền thông chưa thống nhất.
Cách xử lý: 1) SP gửi email truyền thông chính thức cho CPC. 2) CPC áp dụng theo email SP. 3) Điểm chưa rõ: call trực tiếp SP–CPC, không trao đổi trong nhóm chung.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0080 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Chứng từ theo hình thức KYC |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (UPLBH); CPC UW; CO |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Trang Nguyen Thi Huyen (RB - UPLBH); Anh Nguyen Tuan (OPS - CO); Thanh Nguyen Giang (OPS - CPCUW) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | VKYC; eKYC; liveness; VB xác minh nhận biết KH; PKYC; No_KYC |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 10/12/2026 \| Xác nhận: Trang Nguyen Thi Huyen (RB - UPLBH); Anh Nguyen Tuan (OPS - CO); Thanh Nguyen Giang (OPS - CPCUW) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-008. |

#### Chủ đề: Hồ sơ pending

##### FAQ-0081 — Hồ sơ pending ở Bước thẩm định CPC

**Câu trả lời chuẩn:**

ĐVKD liên hệ Hotmail CPC: tinchap-cpcuw@vpbank.com.vn

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0081 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Hồ sơ pending |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC UW |
| `DAU_MOI_PHU_TRACH` | tinchap-cpcuw@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | pending; thẩm định; CPC UW |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 27 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0082 — Hồ sơ pending ở bước Phone

**Câu trả lời chuẩn:**

ĐVKD liên hệ fraudcontrol@vpb.onmicrosoft.com

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0082 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Hồ sơ pending |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Fraud Control |
| `DAU_MOI_PHU_TRACH` | fraudcontrol@vpb.onmicrosoft.com |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | pending; Phone; Fraud Control |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 28 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0083 — Hồ sơ pending ở bước Field (Thực địa)

**Câu trả lời chuẩn:**

ĐVKD liên hệ đầu mối Thực địa để trao đổi về hồ sơ:
·         Miền Bắc: adminfo-mb@vpbank.com.vn
·         Miền Nam: adminfo-mn@vpbank.com.vn

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0083 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Hồ sơ pending |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Thực địa (Field) |
| `DAU_MOI_PHU_TRACH` | adminfo-mb@vpbank.com.vn; adminfo-mn@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | pending; Field; thực địa |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 29 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: Lãi suất

##### FAQ-0084 — Hồ sơ bị tăng lãi suất (KH lương 70tr) – lý do?

**Câu trả lời chuẩn:**

Chưa có phản hồi trong dữ liệu truy xuất.
Cách xử lý: Gửi CPC kèm mã LOS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0084 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Lãi suất |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | lãi suất; tăng lãi suất |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 28/08/2026 \| Xác nhận: — \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-021. |

#### Chủ đề: Lỗi form / nhập liệu CO

##### FAQ-0085 — CO không mở/không save được hồ sơ, treo ở Data Check do lỗi trường MST?

**Câu trả lời chuẩn:**

Trường businessLicenseTaxCode chứa ký tự lạ do nhập/copy (RPA tra cứu MST tự động input) gây lỗi form; IT LMS xử lý, CO đã xử lý xong hồ sơ.
Nguyên nhân: Ký tự không hợp lệ trong trường MST.
Cách xử lý: Gửi mã LOS cho IT LMS; tránh copy ký tự từ nguồn không chuẩn.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0085 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Lỗi form / nhập liệu CO |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS); CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Nguyen Thi Thuy (IT - LMS) |
| `NGAY_XAC_NHAN` | 17/11/2026 |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | MST; Data Check; lỗi form; RPA |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 17/11/2026 \| Xác nhận: Dung Nguyen Thi Thuy (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-013. |

##### FAQ-0086 — CO điều chỉnh lãi suất nhưng hệ thống không cho lưu?

**Câu trả lời chuẩn:**

Trường Interest Rate Adjust chỉ được nhập từ -10 đến 10 (không phải rule cảnh báo của CPC). CO gặp cảnh báo lỗi dạng này cần báo PSP/IT kiểm tra, không cancel hồ sơ.
Nguyên nhân: Giới hạn giá trị trường Interest Rate Adjust.
Cách xử lý: Nhập trong khoảng -10 đến 10; cảnh báo bất thường báo IT.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0086 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Lỗi form / nhập liệu CO |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (ULO); CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Bich Duong Ngoc (RB - ULO); Thach Phan Nguyen Thai (OPS - CO) |
| `NGAY_XAC_NHAN` | 25/08/2026 |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | Interest Rate Adjust; lãi suất; -10 10 |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 25/08/2026 \| Xác nhận: Bich Duong Ngoc (RB - ULO); Thach Phan Nguyen Thai (OPS - CO) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-016. |

##### FAQ-0087 — Bước Fraud Control báo lỗi DocumentID khi save?

**Câu trả lời chuẩn:**

Số CMND nhập 8 ký tự trong khi phải đủ 9 ký tự; kiểm tra phần Additional ID (màn hình Fraud Control chỉ hiển thị CCCD).
Nguyên nhân: Sai định dạng CMND.
Cách xử lý: Mở phần Additional ID, sửa CMND đủ 9 ký tự.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0087 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Lỗi form / nhập liệu CO |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS, ADO); CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hoa Vu Thi (IT - LMS) |
| `NGAY_XAC_NHAN` | 27/08/2026 |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | Fraud Control; DocumentID; CMND 9 ký tự |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 27/08/2026 \| Xác nhận: Hoa Vu Thi (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-018. |

##### FAQ-0088 — CO báo lỗi địa chỉ KH không lưu được dù đã xóa cookies?

**Câu trả lời chuẩn:**

IT LMS hướng dẫn kiểm tra đã chọn District của địa chỉ công việc (work) chưa; trường hợp vẫn lỗi gọi IT kiểm tra.
Nguyên nhân: Thiếu District địa chỉ công việc.
Cách xử lý: Chọn District cho địa chỉ work; vẫn lỗi call IT LMS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0088 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Lỗi form / nhập liệu CO |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hoa Vu Thi (IT - LMS) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | địa chỉ; district; work |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 11/09/2026 \| Xác nhận: Hoa Vu Thi (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-019. |

##### FAQ-0089 — Sau khi chỉnh tay và save ở bước CG, trường số bị nhảy dấu phân cách?

**Câu trả lời chuẩn:**

IT không tái hiện được trên máy IT, nghi do trình duyệt/mạng; khi gặp lại call IT LMS share màn hình.
Cách xử lý: Call IT LMS share màn hình khi tái diễn.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0089 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Lỗi form / nhập liệu CO |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Nguyen Thi Thuy (IT - LMS) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | dấu phân cách; hiển thị |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 25/08/2026 \| Xác nhận: Dung Nguyen Thi Thuy (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-020. |

#### Chủ đề: Phản ánh vận hành

##### FAQ-0090 — Phản ánh vận hành JarvisX tháng 3/2026 (ĐN): ảnh upload kém → CPC cancel; CPC xử lý 1–2 ngày; không edit được phải copy hồ sơ; TLD không xem tổng quan KYC/loại thẻ; mục chờ xác nhận lẫn team khác

**Câu trả lời chuẩn:**

Đã chuyển CX (12/03/2026). Ngoài mục Zalo, dữ liệu truy xuất không có phản hồi kết luận cho các mục còn lại. Riêng 'không sửa được sau R3, phải cancel/copy' được CX xác nhận là thiết kế hiện tại (11/12/2026).
Nguyên nhân: Hạn chế chức năng/chất lượng ảnh/SLA CPC.
Cách xử lý: Cần CX/IT/CPC phản hồi từng mục.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0090 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Phản ánh vận hành |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; IT; CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | CPC; ảnh; copy hồ sơ; TLD |
| `NGUON_THAM_CHIEU` | Email 'Fw: CÁC LỖI CẦN KHẮC PHỤC TRÊN JARVIS X' + chat 1:1 Ngan Ong Thi Bich \| 12/03/2026 \| — \| (email/chat) |
| `GHI_CHU` | Nguồn KB: JX-CPC-005. |

#### Chủ đề: T24 Detail

##### FAQ-0091 — Màn hình T24 Detail trên LOS hiển thị KH có 98,5 tỷ hạn mức chưa giải ngân, khác T24?

**Câu trả lời chuẩn:**

IT LMS: màn hình T24 details trên LOS thể hiện hạn mức secure chưa giải ngân (dòng remaining amount), còn màn hình T24 CPC chụp là số dư thẻ – hai thông tin không liên quan. CPC vẫn chưa tìm thấy hồ sơ được duyệt tương ứng.
Nguyên nhân: Khác biệt dữ liệu hiển thị.
Cách xử lý: Đối chiếu đúng màn hình; nếu nghi sai dữ liệu gửi IT ADO kiểm tra.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0091 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | T24 Detail |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS, ADO) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hoa Vu Thi (IT - LMS) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | T24 detail; remaining amount; hạn mức |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 27–28/10/2026 \| Xác nhận: Hoa Vu Thi (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-014. |

#### Chủ đề: Tiêu chí thẩm định

##### FAQ-0092 — Telesales digital: CPC yêu cầu cập nhật SĐT T24 khác hồ sơ và chụp gấp góc giấy tờ 2 mặt (khác CCApp)?

**Câu trả lời chuẩn:**

Đơn vị đề xuất truyền thông CPC xử lý hồ sơ digital nộp trên JarvisX như trên LOS và note nhận diện. Chưa có phản hồi trong dữ liệu truy xuất.
Nguyên nhân: Khác biệt tiêu chí CPC giữa JarvisX và CCApp.
Cách xử lý: Chờ quyết định CPC/PTKD.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0092 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Tiêu chí thẩm định |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC; PTKD |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | CPC; telesales; SĐT T24; gấp góc |
| `NGUON_THAM_CHIEU` | JavisX- Telesales \| 29/05/2026 \| Xác nhận: — \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-CPC-006. |

#### Chủ đề: Trả về / bổ sung

##### FAQ-0093 — Hồ sơ bị CO trả về bổ sung (VD sai mục đích vay) có sửa được không?

**Câu trả lời chuẩn:**

Không. Hồ sơ đã lên R3 trả về thì không edit được thông tin; trả về để đơn vị tự cancel và nộp lại.
Nguyên nhân: Thiết kế hệ thống không cho sửa sau R3.
Cách xử lý: Đơn vị tự cancel, tạo/copy hồ sơ mới.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0093 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Trả về / bổ sung |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 11/12/2026 |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | CO trả về; sửa thông tin; R3 |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 11/12/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-001. |

##### FAQ-0094 — LOS trả về bổ sung nhưng không ghi lý do (annotation null)?

**Câu trả lời chuẩn:**

Là yêu cầu doc ngoại lệ. Trường hợp CO bẻ từ thường sang ngoại lệ, folder cần bổ sung có tên 'Bổ sung chứng từ ngoại lệ' – CX đề nghị CPC note cụ thể. IT LMS và CX đang trao đổi phương án tự động bổ sung annotation/cảnh báo khi LOS yêu cầu doc 26.
Nguyên nhân: LOS không truyền annotation.
Cách xử lý: Bổ sung doc vào folder 'Bổ sung chứng từ ngoại lệ'; theo dõi cải tiến hiển thị.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0094 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Trả về / bổ sung |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS); CX MKT; CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX); Hoa Vu Thi (IT - LMS); Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | LOS trả về; annotation; doc ngoại lệ |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 20/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Hoa Vu Thi (IT - LMS) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 ; CPC - Jarvis Sales IL \| 07/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-002. |

##### FAQ-0095 — ĐVKD đã upload chứng từ bổ sung trên Jarvis nhưng CO không thấy trên IL?

**Câu trả lời chuẩn:**

IT LMS ghi nhận lệnh từ front-end upload lại toàn bộ chứng từ (không chỉ chứng từ bổ sung) và không đánh cờ finishDocUpload = Y nên LOS không đẩy bước được; đề nghị IT JV kiểm tra.
Nguyên nhân: Front-end không gửi cờ finishDocUpload.
Cách xử lý: Gửi mã LOS cho IT JV/CX kiểm tra log.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0095 |
| `NHOM_FAQ` | CPC / Thẩm định |
| `CHU_DE` | Trả về / bổ sung |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT JV (DF.USC); IT (LMS) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hoa Vu Thi (IT - LMS); Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | CPC / CO xử lý hồ sơ JarvisX trên IL LOS |
| `TU_KHOA` | finishDocUpload; bổ sung chứng từ; IL |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 24–25/08/2026 \| Xác nhận: Hoa Vu Thi (IT - LMS); Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-032. |

### 2.6. Nhóm FAQ: LOS / Giải ngân (31 câu hỏi)

#### Chủ đề: Hồ sơ treo trạng thái

##### FAQ-0096 — CO submit nhưng hồ sơ nằm trong Task Hold, không unhold/chuyển bước được?

**Câu trả lời chuẩn:**

IT ADO xử lý và chuyển bước hồ sơ (03/12/2026). Với các case vào Task Hold (Waiting) trong đợt 08/2026, CPC xác định xét theo ngày capture của ĐVKD: hồ sơ capture trước 15/08 thì bỏ qua (không xử lý theo diện lỗi).
Nguyên nhân: Lỗi hệ thống sau submit / thay đổi cấu hình từ 15/08/2026.
Cách xử lý: Gửi mã LOS cho IT ADO kèm ảnh màn hình.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0096 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Hồ sơ treo trạng thái |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (ADO); CPC UW |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Phuoc Huynh Ngoc (IT - ADO); Thanh Nguyen Giang (OPS - CPCUW) |
| `NGAY_XAC_NHAN` | 03/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | Task hold; unhold; CO submit |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 20/08/2026; 03/12/2026 \| Xác nhận: Phuoc Huynh Ngoc (IT - ADO); Thanh Nguyen Giang (OPS - CPCUW) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-011. |

##### FAQ-0097 — Hồ sơ treo ở WA_WAIT_DISBURSEMENT (chờ giải ngân) xử lý thế nào?

**Câu trả lời chuẩn:**

IT đang xử lý danh sách hồ sơ treo (đợt 04/12/2026, khoảng 70 bộ chờ MSA retry). BDM rà soát: HS thuộc danh sách thì IT xử lý và báo lại; không thuộc thì gửi lại. Riêng HS lỗi update disb nếu giải ngân hôm sau sẽ lệch value date T24 → cần cancel và lên lại hồ sơ. IT ADO không có chức năng cancel HS ở bước này – cancel từ đầu front (Jarvis/NEO).
Nguyên nhân: Lỗi call update DISB lên LOS / chờ MSA retry.
Cách xử lý: 1) Đối chiếu danh sách IT. 2) Không thuộc list: gửi ITSM. 3) Case lệch value date: cancel từ front, lên lại HS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0097 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Hồ sơ treo trạng thái |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS, ADO, Jarvis); CX MKT; BDM |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Anh Hoang (RB - BD.North); Dung Tran Hanh (RB - MKT.CX); Dung Nguyen Thi Thuy (IT - LMS); Tin Mai Phuoc (IT - ADO) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | WA_WAIT_DISBURSEMENT; treo giải ngân; MSA retry |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 04/12/2026 \| Xác nhận: Anh Hoang (RB - BD.North); Dung Tran Hanh (RB - MKT.CX); Dung Nguyen Thi Thuy (IT - LMS) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 ; CPC - Jarvis Sales IL \| 07/09/2026 \| Xác nhận: Tin Mai Phuoc (IT - ADO) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-013. |

##### FAQ-0098 — Hồ sơ treo bước FA_ManualRetry_360 / WA_AutoRetry / không chuyển bước trên IL – ai đẩy bước?

**Câu trả lời chuẩn:**

IT ADO (Phuoc Huynh Ngoc, Tin Mai Phuoc) và IT LMS xử lý retry/chuyển bước khi được gửi mã LOS trong nhóm CPC - Jarvis Sales IL. Sau sự cố hệ thống, IT cho biết hệ thống/job auto sẽ tự retry và đẩy hồ sơ đi tiếp; các case chưa chuyển không cần tổng hợp lại vì hệ thống tự đẩy. Case gấp gửi trước.
Nguyên nhân: Sự cố hệ thống/đối tác (VD gọi Shopee không được 02/11/2026), lượng hồ sơ pending lớn.
Cách xử lý: 1) Chờ job auto retry. 2) Case gấp: gửi mã LOS (CFPL/CFCC/CFUN) cho IT ADO/LMS. 3) Kèm ticket ITSM nếu có.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0098 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Hồ sơ treo trạng thái |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (ADO, LMS) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Phuoc Huynh Ngoc, Tin Mai Phuoc (IT - ADO); Hoa Vu Thi (IT - LMS) |
| `NGAY_XAC_NHAN` | 04/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | FA_ManualRetry_360; WA_AutoRetry; treo bước; retry; chuyển bước |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 02/11; 04/11; 10–11/11; 03–04/12/2026 \| Xác nhận: Phuoc Huynh Ngoc, Tin Mai Phuoc (IT - ADO); Hoa Vu Thi (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-028. |

#### Chủ đề: Hợp đồng

##### FAQ-0099 — Hợp đồng gen sai địa chỉ kinh doanh (HKD) so với nhập liệu?

**Câu trả lời chuẩn:**

CX đã chuyển IT kiểm tra (địa chỉ HKD hiển thị 'null, …'). Chưa có kết luận.
Cách xử lý: Gửi ITSM kèm mã HS và ảnh hợp đồng.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0099 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Hợp đồng |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.USC) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | địa chỉ HKD; hợp đồng |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-017. |

#### Chủ đề: Lỗi giải ngân

##### FAQ-0100 — Giải ngân lỗi do mã partnership (VD HHBCCN) chưa có trên T24 production?

**Câu trả lời chuẩn:**

Trường partnership là LOV (không phải free text, không phải promocode). Nếu mã đúng nhưng T24 chưa khai báo: khai báo lên T24 production rồi retry. Nếu chọn sai code: phải cancel hồ sơ.
Nguyên nhân: Mã partnership chưa setup trên T24.
Cách xử lý: 1) Sản phẩm kiểm tra sheet partnership code. 2) Khai báo T24 production. 3) Retry; chọn sai code thì cancel.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0100 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Lỗi giải ngân |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm (UPLBH); IT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 30/10/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | partnership; HHBCCN; T24; giải ngân |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 30/10/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-015. |

##### FAQ-0101 — T24 ERROR 'INVALID SWIFT CHAR' ở địa chỉ khi giải ngân?

**Câu trả lời chuẩn:**

Địa chỉ chứa ký tự 'Ð' (gõ/copy từ bộ gõ không chuẩn) – máy đọc 'Đ' và 'Ð' là 2 giá trị khác nhau nên không đi tiếp được. Gửi ticket ITSM để xử lý.
Nguyên nhân: Ký tự không hợp lệ (SWIFT) trong địa chỉ.
Cách xử lý: 1) Gửi ITSM. 2) Nhắc CBBH không copy địa chỉ từ bộ gõ không chuẩn.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0101 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Lỗi giải ngân |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; IT (LMS) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 06/10/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | INVALID SWIFT CHAR; T24; địa chỉ; ký tự đặc biệt |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 06/10/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-030. |

##### FAQ-0102 — LOS báo chưa nhận được call request giải ngân?

**Câu trả lời chuẩn:**

Hồ sơ chưa được Jarvis gọi request giải ngân sang LOS – kiểm tra lại với Jarvis (front-end).
Nguyên nhân: Front-end chưa gọi giải ngân.
Cách xử lý: Gửi ITSM mục Jarvis X.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0102 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Lỗi giải ngân |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS); IT Jarvis |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Nguyen Thi Thuy (IT - LMS) |
| `NGAY_XAC_NHAN` | 06/10/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | request giải ngân; Jarvis; LOS |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 06/10/2026 \| Xác nhận: Dung Nguyen Thi Thuy (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-031. |

#### Chủ đề: Trạng thái hồ sơ (Activity)

##### FAQ-0103 — Hồ sơ đang ở trạng thái WA_AutoRetry nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Có service đang xảy ra lỗi, cần chờ hệ thống auto retry. Thông điệp đề xuất hiển thị cho sale: Hệ thống gặp lỗi, HS cần IT retry. Đơn vị xử lý/kênh khi quá hạn: IT LOS; quá hạn gửi ITSM – mục CFF. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0103 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT LOS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WA_AutoRetry; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0104 — Hồ sơ đang ở trạng thái FA_ManualRetry_360 nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Có service đang xảy ra lỗi, cần chờ user IT ops vào xử lý. Thông điệp đề xuất hiển thị cho sale: Hệ thống gặp lỗi, HS cần IT retry. Đơn vị xử lý/kênh khi quá hạn: IT LOS; quá hạn gửi ITSM – mục CFF. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0104 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT LOS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | FA_ManualRetry_360; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0105 — Hồ sơ đang ở trạng thái WA_A2A_001 nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hệ thống đang xử lý thông tin của KH. Thông điệp đề xuất hiển thị cho sale: HS ở bước xử lý tự động. Đơn vị xử lý/kênh khi quá hạn: IT LOS; quá hạn gửi ITSM – mục CFF. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0105 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT LOS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WA_A2A_001; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0106 — Hồ sơ đang ở trạng thái FA_DataCheck nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang nằm ở User Data check. Thông điệp đề xuất hiển thị cho sale: HS ở bước Data check. Đơn vị xử lý/kênh khi quá hạn: CPC UW; quá hạn email tinchap-cpcuw@vpbank.com.vn. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0106 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC UW |
| `DAU_MOI_PHU_TRACH` | tinchap-cpcuw@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | FA_DataCheck; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0107 — Hồ sơ đang ở trạng thái FA_Underwriting nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang nằm ở User Under Writing. Thông điệp đề xuất hiển thị cho sale: HS ở bước Under Writing. Đơn vị xử lý/kênh khi quá hạn: CPC UW; quá hạn email tinchap-cpcuw@vpbank.com.vn. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0107 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC UW |
| `DAU_MOI_PHU_TRACH` | tinchap-cpcuw@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | FA_Underwriting; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0108 — Hồ sơ đang ở trạng thái FA_PhoneVerification nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang nằm ở User Phone CPC. Thông điệp đề xuất hiển thị cho sale: HS ở bước Phone CPC. Đơn vị xử lý/kênh khi quá hạn: CPC UW; quá hạn email tinchap-cpcuw@vpbank.com.vn. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0108 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC UW |
| `DAU_MOI_PHU_TRACH` | tinchap-cpcuw@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | FA_PhoneVerification; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0109 — Hồ sơ đang ở trạng thái FA_FraudControl nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang nằm ở Fraud Control. Thông điệp đề xuất hiển thị cho sale: HS ở bước Fraud Control. Đơn vị xử lý/kênh khi quá hạn: Fraud Control; quá hạn email fraudcontrol@VPB.onmicrosoft.com. Thời gian ước tính: 5 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0109 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Fraud Control |
| `DAU_MOI_PHU_TRACH` | fraudcontrol@VPB.onmicrosoft.com |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | FA_FraudControl; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0110 — Hồ sơ đang ở trạng thái FA_ExpertApproval nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang nằm ở CGPD. Thông điệp đề xuất hiển thị cho sale: HS ở bước Chuyên gia phê duyệt. Đơn vị xử lý/kênh khi quá hạn: CPC UW; quá hạn email tinchap-cpcuw@vpbank.com.vn. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0110 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC UW |
| `DAU_MOI_PHU_TRACH` | tinchap-cpcuw@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | FA_ExpertApproval; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0111 — Hồ sơ đang ở trạng thái WA_WAIT_HOLD nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang nằm ở user xử lý nhưng user hold hồ sơ. Thông điệp đề xuất hiển thị cho sale: CPC UW xác minh thêm từ phòng ban khác. Đơn vị xử lý/kênh khi quá hạn: CPC UW; email tinchap-cpcuw@vpbank.com.vn. Thời gian ước tính: —.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0111 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC UW |
| `DAU_MOI_PHU_TRACH` | tinchap-cpcuw@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WA_WAIT_HOLD; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0112 — Hồ sơ đang ở trạng thái WA_WAIT_OMS_FIELD nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang chờ kết quả Field. Thông điệp đề xuất hiển thị cho sale: Chờ kết quả thực địa – tra cứu OMS (oms.vpbank.com.vn). Đơn vị xử lý/kênh khi quá hạn: Field. Thời gian ước tính: —.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0112 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Field |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WA_WAIT_OMS_FIELD; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0113 — Hồ sơ đang ở trạng thái WA_WAIT_DISBURSEMENT nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang chờ JV update request giải ngân. Thông điệp đề xuất hiển thị cho sale: Chờ Jarvis gọi giải ngân. Đơn vị xử lý/kênh khi quá hạn: IT Jarvis; quá hạn gửi ITSM – mục Jarvis X. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0113 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT Jarvis |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WA_WAIT_DISBURSEMENT; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0114 — Hồ sơ đang ở trạng thái WA_UPDATE_INFO nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ Los return với lí do cần update CIF, LOS chờ JV push Wait. Thông điệp đề xuất hiển thị cho sale: Chờ CBBH hoàn thành Update CIF. Đơn vị xử lý/kênh khi quá hạn: CBBH. Thời gian ước tính: —.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0114 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CBBH |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WA_UPDATE_INFO; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0115 — Hồ sơ đang ở trạng thái WA_UPLOAD_DOC nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ Los return với lí do cần upload doc, LOS chờ JV upload Doc. Thông điệp đề xuất hiển thị cho sale: Chờ CBBH bổ sung Doc. Đơn vị xử lý/kênh khi quá hạn: CBBH. Thời gian ước tính: —.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0115 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CBBH |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WA_UPLOAD_DOC; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0116 — Hồ sơ đang ở trạng thái WAIT_ACTIVITY_01 / WAIT_RISK_ASSESMENT nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang chờ JV update request Risk Assessment (R3). Thông điệp đề xuất hiển thị cho sale: Chờ ĐVKD nộp lên Round 3. Đơn vị xử lý/kênh khi quá hạn: CBBH. Thời gian ước tính: —.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0116 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CBBH |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WAIT_ACTIVITY_01; activity; trạng thái hồ sơ; WAIT_RISK_ASSESMENT |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. Gộp WAIT_RISK_ASSESMENT (KB) với WAIT_ACTIVITY_01 (v14) do cùng mô tả 'chờ nộp/yêu cầu Round 3' – cần IT xác nhận là cùng trạng thái. |

##### FAQ-0117 — Hồ sơ đang ở trạng thái WAIT_ACTIVITY_10 nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang chờ JV retry disbursement. Thông điệp đề xuất hiển thị cho sale: Lỗi giải ngân, cần retry. Đơn vị xử lý/kênh khi quá hạn: IT Jarvis; quá hạn gửi ITSM – mục Jarvis X. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0117 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT Jarvis |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WAIT_ACTIVITY_10; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0118 — Hồ sơ đang ở trạng thái WAIT_ACTIVITY_12 nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang chờ  T24 Update kết quả giải ngân. Thông điệp đề xuất hiển thị cho sale: Chờ kết quả giải ngân từ T24. Đơn vị xử lý/kênh khi quá hạn: IT LOS; quá hạn gửi ITSM – mục CFF. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0118 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT LOS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WAIT_ACTIVITY_12; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0119 — Hồ sơ đang ở trạng thái WAIT_ACTIVITY_14 nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Ý nghĩa (Q&A v14): Hồ sơ đang chờ JV kết quả PKYC trong case KycMethod = KYC3. Thông điệp đề xuất hiển thị cho sale: Chờ kết quả KYC tại quầy. Đơn vị xử lý/kênh khi quá hạn: CBBH phối hợp CSR quầy. Thời gian ước tính: —.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0119 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CBBH phối hợp CSR quầy |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WAIT_ACTIVITY_14; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | QnA v14 > Mô tả ý nghĩa các bước ; KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0120 — Hồ sơ đang ở trạng thái WA_UPLOAD_DOC_CD nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Thông điệp đề xuất hiển thị cho sale: Chờ CBBH bổ sung chứng từ cam kết tất toán. Đơn vị xử lý/kênh khi quá hạn: CBBH. Thời gian ước tính: —.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0120 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CBBH |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WA_UPLOAD_DOC_CD; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

##### FAQ-0121 — Hồ sơ đang ở trạng thái WA_A2A_FORM_01 nghĩa là gì và ai xử lý?

**Câu trả lời chuẩn:**

Thông điệp đề xuất hiển thị cho sale: HS đang được CPC UW xử lý. Đơn vị xử lý/kênh khi quá hạn: CPC UW; quá hạn email tinchap-cpcuw@vpbank.com.vn. Thời gian ước tính: 1 ngày LV.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0121 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Trạng thái hồ sơ (Activity) |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CPC UW |
| `DAU_MOI_PHU_TRACH` | tinchap-cpcuw@vpbank.com.vn |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM tra cứu trạng thái hồ sơ |
| `TU_KHOA` | WA_A2A_FORM_01; activity; trạng thái hồ sơ |
| `NGUON_THAM_CHIEU` | KB JX-UPD-002 / Activity_Mapping: Trao đổi hệ thống JavisX \| 21/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX); Dat Pham Quoc (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Đơn vị xử lý và thời gian là bản đề xuất ngày 21/08/2026, chưa chốt. |

#### Chủ đề: Xác nhận & giải ngân

##### FAQ-0122 — Khách hàng đã xác nhận mở thẻ nhưng hệ thống JarvisX chưa chuyển bước hồ sơ

**Câu trả lời chuẩn:**

Hồ sơ thẻ trên luồng JarvisX cần cả CBQL lẫn Khách hàng xác nhận thì mới chuyển sang bước Phát hành thẻ

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0122 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Xác nhận & giải ngân |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | xác nhận mở thẻ; CBQL; phát hành thẻ |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 18 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0123 — Có bắt buộc SM xác nhận trước khi KH xác nhận đối với hồ sơ UPL không?

**Câu trả lời chuẩn:**

Có, với hồ sơ UPL, buộc SM cần xác nhận sau round 3 trước, rồi KH mới được xác nhận, áp dụng cho mọi hình thức kyc

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0123 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Xác nhận & giải ngân |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | UPL; SM xác nhận; KH xác nhận; round 3 |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 52 |
| `GHI_CHU` | Q&A v14 đánh dấu cập nhật: 14.9. Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0124 — Lỗi lập lịch trả nợ khi xác nhận giải ngân?

**Câu trả lời chuẩn:**

Do KH chọn ngày trả nợ (VD 15/8) nhưng đến sau ngày đó (19/8) SM mới xác nhận → sai lập lịch.
Nguyên nhân: Xác nhận chậm hơn ngày trả nợ đã chọn.
Cách xử lý: CBQL/SM xác nhận trước ngày trả nợ KH chọn; nếu đã lỗi, gửi IT.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0124 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Xác nhận & giải ngân |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 24/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | lập lịch; ngày trả nợ; xác nhận |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 24/08/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-BDM-003. |

##### FAQ-0125 — KH xác nhận khoản vay sai OTP nhiều lần (12 lần)?

**Câu trả lời chuẩn:**

Chưa có hướng dẫn xử lý trong dữ liệu truy xuất.
Cách xử lý: Gửi ITSM.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0125 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Xác nhận & giải ngân |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT; DBS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | OTP sai; xác nhận |
| `NGUON_THAM_CHIEU` | Chat 1:1 Kieu Diep Cong Diem – Dieu Phan Dinh \| 30/06/2026 \| Xác nhận: — \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-BDM-008. |

##### FAQ-0126 — Hồ sơ còn hạn xác nhận nhưng không thao tác được?

**Câu trả lời chuẩn:**

CX nhờ IT kiểm tra cấu hình ngày hết hạn (HS approve 30/9 vẫn còn hạn). Chưa có kết luận.
Nguyên nhân: Nghi cấu hình ngày hết hạn.
Cách xử lý: Gửi mã HS cho IT kiểm tra.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0126 |
| `NHOM_FAQ` | LOS / Giải ngân |
| `CHU_DE` | Xác nhận & giải ngân |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.USC) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD (CBBH, CBQL) sử dụng JarvisX |
| `TU_KHOA` | hạn xác nhận; cấu hình |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 29/10/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-IT-018. |

### 2.7. Nhóm FAQ: Quy trình phối hợp (15 câu hỏi)

#### Chủ đề: Bàn giao hồ sơ

##### FAQ-0127 — Bàn giao hồ sơ cứng UPL JarvisX (book 324-325) qua PDM?

**Câu trả lời chuẩn:**

Các hub xuất PDM là bàn giao được UPL, bỏ qua trạng thái hiển thị; OPS phân danh sách về hub. Hồ sơ offline chuyển về chi nhánh; trưởng hub ký và chuyển KSSV lưu trữ.
Nguyên nhân: Luồng dữ liệu PDM chưa phân đủ.
Cách xử lý: 1) OPS gửi danh sách. 2) Hub map đơn vị. 3) Xuất PDM bàn giao.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0127 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Bàn giao hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | OPS (ORCD); PTKD |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Trang Chu Thi Ha (OPS - ORCD); Dieu Phan Dinh (PTKD) |
| `NGAY_XAC_NHAN` | 26/08/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | bàn giao; PDM; KSRRVH; book 324 |
| `NGUON_THAM_CHIEU` | Họp triển khai Javis X book 324-325 \| 26/08/2026 \| Xác nhận: Trang Chu Thi Ha (OPS - ORCD) \| (link không có trong kết quả truy xuất) ; JarvisX South2 \| 24/06/2026 \| Xác nhận: Dieu Phan Dinh (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-QT-011. |

#### Chủ đề: Hủy hồ sơ

##### FAQ-0128 — Với những nội dung yêu cầu cancel HS đang bị trùng ở các luồng E2E . Anh Chị vui lòng thực hiện theo các bước sau

**Nội dung đầy đủ câu hỏi:**

Với những nội dung yêu cầu cancel HS đang bị trùng ở các luồng E2E . Anh Chị vui lòng thực hiện theo các bước sau
Riêng luồng sale sale: sale chủ động hủy hồ sơ hoặc đợi hệ thống tự cancel sau 7 ngày

**Câu trả lời chuẩn:**

Liên hệ đúng đầu mối hỗ trợ tương ứng với từng luồng


DBS-lending hỗ trợ cancel với cac hồ sơ xac định lỗi hệ thống trên IL CC, NEO CC, NEO OD, EKYC BUNDLE CC
Đầu mối:  dbs-lending@vpbank.com.vn  

- PARTNER IL CC:  phuongptm9
- PARTNER UPL MOMO:  khanhlh9
- PARTNER UPL MOMEE: dinhnv7
- HHB IL:  phuongptm9
- Jarvis Sale: sale chủ động hủy hồ sơ hoặc đợi hệ thống tự cancel sau 7 ngày

[Bổ sung từ trao đổi Teams/email – cập nhật 04/12/2026]: Bộ phận Thúc đẩy hiệu quả CC&UPL (kinhdoanhccpl) KHÔNG có chức năng cancel trên JarvisX. Luồng Jarvis Sale: sale chủ động hủy hồ sơ hoặc chờ hệ thống tự cancel sau 7 ngày. Luồng E2E: DBS-lending (dbs-lending@vpbank.com.vn) hỗ trợ cancel HS lỗi hệ thống trên IL CC, NEO CC, NEO OD, eKYC Bundle CC; Partner IL CC & HHB IL: phuongptm9; Partner UPL MOMO: khanhlh9; Partner UPL MOMEE: dinhnv7. (Xem thêm câu cancel theo từng bước trên LOS/IL.)
Nguyên nhân: Phân quyền cancel theo từng luồng.
Cách xử lý: 1) Xác định luồng HS. 2) Jarvis Sale: tự hủy/chờ 7 ngày. 3) Luồng E2E/Partner: liên hệ đúng đầu mối.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0128 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Hủy hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | PTKD DS&HHB; DBS; Partner PIC |
| `DAU_MOI_PHU_TRACH` | dbs-lending@vpbank.com.vn; phuongptm9; khanhlh9; dinhnv7 |
| `NGUOI_XAC_NHAN` | Dat Pham Quoc (PTKD DS&HHB); Duy Tran Ngoc (IT - ADO) – hướng dẫn cũ, đã được thay thế |
| `NGAY_XAC_NHAN` | 04/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | cancel; E2E; DBS-lending; 7 ngày |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 32 ; JX-QT-001: Email 'Re: HHB Hố Nai - Hỗ trợ cancle hò sơ JarvisX…' \| 04/12/2026 \| Xác nhận: Dat Pham Quoc (PTKD DS&HHB) \| (email, không phải Teams) ; Chat nhóm IT ADO \| 16/07/2026 \| Xác nhận: Duy Tran Ngoc (IT - ADO) – hướng dẫn cũ, đã được thay thế \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0129 — Với những nội dung yêu cầu cancel HS đang bị trùng  hồ sơ với sale khác.

**Câu trả lời chuẩn:**

Tình huống này ứng xử 1 trong các phương án như sau
1. Liên hệ sale kia cancel 
2. Hệ thống tự cancel sau 7 ngày đối với hs chưa approve
3. Hệ thống tự cancel sau 30 ngày đối với hs đã approve (không KYC tại quầy) và 100 -200 ngày đối với hs đã approve (KYC tại quầy)

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0129 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Hủy hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | cancel; trùng hồ sơ; sale khác; 7 ngày; 30 ngày |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 33 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0130 — Bổ sung tính năng hủy hồ sơ

**Câu trả lời chuẩn:**

- CBBH có quyền chủ động hủy HS từ bước Khởi tạo  tới bước Xác nhận HD. Lưu ý: Riêng TH HS ở các bước Underwriting của con người bao gồm: Datacheck, Fraud Control, Phone, Field, trong TH đơn vị muốn hủy HS, liên hệ với CPC UW Return HS về bước CBBH và CBBH hủy HS.
- SM có quyền chủ động hủy HS từ bước HS nộp tới CBQL tới bước Xác nhận HD. Lưu ý: Riêng TH HS ở các bước Underwriting của con người bao gồm: Datacheck, Fraud Control, Phone, Field, trong TH đơn vị muốn hủy HS, liên hệ với CPC UW Return HS về bước CBBH và CBBH hủy HS.
- Toàn bộ HS đi tới bước Gọi Giải ngân/Sinh thẻ vẫn tuân thủ nguyên tắc không được phép hủy

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0130 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Hủy hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Cần xác nhận |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | hủy hồ sơ; CBBH; SM; Underwriting; giải ngân |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 50 |
| `GHI_CHU` | Liên quan FAQ hủy hồ sơ theo từng bước trên LOS/IL (KB JX-QT-013). Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0131 — Hồ sơ PDT (>100tr) đổ về Jarvis cũ, fail KYC – ai hỗ trợ cancel?

**Câu trả lời chuẩn:**

CX không quản lý luồng PDT. Hồ sơ trên Jarvis cũ thì không ai cancel được (theo CX). Chưa có đầu mối xử lý được xác nhận.
Nguyên nhân: Luồng PDT đổ về Jarvis cũ.
Cách xử lý: Chưa có hướng dẫn chính thức – cần xác định đầu mối luồng PDT.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0131 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Hủy hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Chưa xác định (luồng PDT) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | PDT; Jarvis cũ; cancel |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 10/12/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-QT-002. |

##### FAQ-0132 — Hồ sơ treo do lỗi ngày nghỉ lễ, ITSM yêu cầu chờ 7 ngày auto cancel – Jarvis có cancel hỗ trợ?

**Câu trả lời chuẩn:**

CX (Phương) xác nhận cancel được cho case cụ thể.
Nguyên nhân: Lỗi xác nhận giải ngân ngày lễ.
Cách xử lý: Gửi mã LOS cho CX.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0132 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Hủy hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Phuong Pham Thi Minh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 26/11/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | ngày lễ; cancel; 7 ngày |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 26/11/2026 \| Xác nhận: Phuong Pham Thi Minh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-QT-012. |

##### FAQ-0133 — Cancel hồ sơ ở từng bước trên LOS/IL – bên nào làm?

**Câu trả lời chuẩn:**

Theo xác nhận IT: (1) HS đã trả kết quả phê duyệt, chờ xác nhận giải ngân – không còn ở LOS, LOS không cancel được; chờ quá waiting time hoặc cancel từ front. (2) HS ở bước rework/ĐVKD – LOS không cancel, sale/CBQL của sale chủ động cancel. (3) HS ở WA_WAIT_DISBURSEMENT – IT ADO không có chức năng cancel, cancel từ front (Jarvis/NEO). (4) HS LOS 'waiting upload doc' – trước đây không cho cancel, từ 30/10/2026 IT LMS xác nhận đã cancel được. (5) HS treo tại Administrator – IT chuyển về worklist CO rồi cancel, ghi chú ticket để loại SLA/KPI của CO. (6) HS chờ submit disb – ticket ITSM để OPS thực hiện.
Nguyên nhân: Phân quyền cancel theo bước.
Cách xử lý: Xác định bước hiện tại của HS rồi áp dụng đúng cách cancel tương ứng.

[Gộp JX-IT-014]: IT LMS không cancel được; tạo ticket ITSM để OPS thực hiện.
Nguyên nhân: Phân quyền cancel trên LOS.
Cách xử lý: Tạo ticket ITSM kèm mã LOS.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0133 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Hủy hồ sơ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS, ADO); CX MKT; OPS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Nguyen Thi Thuy, Hoa Vu Thi (IT - LMS); Chi Bui Thi Lan, Tin Mai Phuoc (IT - ADO); Phuong Pham Thi Minh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 11/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | cancel; LOS; waiting time; rework; Administrator |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 04/09; 07/09; 09/10; 30/10; 25–26/11; 11/12/2026 \| Xác nhận: Dung Nguyen Thi Thuy, Hoa Vu Thi (IT - LMS); Chi Bui Thi Lan, Tin Mai Phuoc (IT - ADO); Phuong Pham Thi Minh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 ; JX-IT-014: CPC - Jarvis Sales IL \| 11/12/2026 \| Xác nhận: Hoa Vu Thi (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-QT-013. Gộp JX-IT-014. Liên quan Q&A v14 STT 50 (quyền hủy hồ sơ của CBBH/SM). |

#### Chủ đề: Kênh hỗ trợ

##### FAQ-0134 — Hồ sơ gặp lỗi Không submit được lên LOS, không chuyển bước hồ sơ

**Câu trả lời chuẩn:**

ĐVKD liên hệ IT thông qua ticket ITSM

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0134 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Kênh hỗ trợ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT / ITSM |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | submit LOS lỗi; không chuyển bước; ITSM |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 30 |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

##### FAQ-0135 — Hồ sơ Jarvis thường / RLOS / topup NEO hỏi trong nhóm pilot hoặc nhóm CPC được không?

**Câu trả lời chuẩn:**

Nhóm pilot không support Jarvis thường; đi đường ITSM. Mã RLOS (LN…) không thuộc nhóm CPC - Jarvis Sales IL.
Nguyên nhân: Phạm vi nhóm hỗ trợ.
Cách xử lý: Gửi ticket ITSM; hỏi đúng nhóm theo luồng.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0135 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Kênh hỗ trợ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; IT (LMS) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX); Dung Nguyen Thi Thuy (IT - LMS) |
| `NGAY_XAC_NHAN` | 08/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | Jarvis thường; RLOS; NEO topup; ITSM |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 08/12/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 ; CPC - Jarvis Sales IL \| 30/09/2026 \| Xác nhận: Dung Nguyen Thi Thuy (IT - LMS) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-QT-003. |

##### FAQ-0136 — Hồ sơ NEO đã có tin nhắn giải ngân / đã duyệt trên NEO nhưng không thấy trên JarvisX để xác nhận?

**Câu trả lời chuẩn:**

Chưa có câu trả lời cụ thể trong dữ liệu truy xuất (CX chỉ phản hồi nhóm không support Jarvis thường, đi ITSM).
Cách xử lý: Gửi ticket ITSM kèm mã LOS/CIF.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0136 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Kênh hỗ trợ |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT; DBS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | NEO; giải ngân; không thấy hồ sơ |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 08/12/2026 \| Xác nhận: — \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-QT-004. |

##### FAQ-0137 — Hồ sơ treo Round 1/Round 2 trên LOS hỏi ai?

**Câu trả lời chuẩn:**

HS treo round trên LOS xử lý trên LOS; CX không trả lời các case treo round trên LOS, IT hai bên đang phối hợp. Đơn vị gửi ticket ITSM; HS treo ở bước thẩm định thì liên hệ thẩm định (CPC).
Nguyên nhân: Lỗi/đợi xử lý ở LOS.
Cách xử lý: 1) Gửi ITSM. 2) HS ở bước thẩm định: liên hệ CPC.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0137 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Kênh hỗ trợ |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT LOS; CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | treo round; LOS; R1; R2 |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 20/03/2026; 13/07/2026; 18/11/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-QT-005. |

##### FAQ-0138 — Lỗi hệ thống thì báo ở đâu – nhóm Teams hay ITSM?

**Câu trả lời chuẩn:**

Đúng line là gửi ticket ITSM và chờ ITSM trả lời. Lỗi hàng loạt: đơn vị tổng hợp danh sách gửi ITSM để IT detect hệ thống. Nếu ITSM trả lời sai: chụp màn hình ticket có tên người xử lý; yêu cầu chuyển ticket về DevOps Jarvis. Lỗi hệ thống telesales: ticket ITSM mục ccapp/jarvis.
Nguyên nhân: Quy trình hỗ trợ chuẩn.
Cách xử lý: 1) Tạo ticket ITSM (mục Jarvis X / CFF tùy bước). 2) Lỗi hàng loạt: tổng hợp danh sách. 3) Ticket bị trả sai: chụp ticket, yêu cầu chuyển DevOps Jarvis.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0138 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Kênh hỗ trợ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; ITSM |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX); Ngoc Nguyen Thi Bich (PTKD) |
| `NGAY_XAC_NHAN` | 15/12/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | ITSM; quy trình; DevOps Jarvis |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 19/11/2026; 04/12/2026; 15/12/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 ; JavisX- Telesales \| 29/05/2026 \| Xác nhận: Ngoc Nguyen Thi Bich (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-QT-006. |

##### FAQ-0139 — Nhóm 'CPC - Jarvis Sales IL' hỗ trợ những gì?

**Câu trả lời chuẩn:**

Nhóm làm việc của Sales IL với CPC và IT LOS/IL. Lỗi xác nhận khuôn mặt, nhập mã DAO… phải check với IT front-end (không phải nhóm này). Lý do hồ sơ bị từ chối IT không trả lời – hỏi Sản phẩm. Mã RLOS không thuộc nhóm.
Nguyên nhân: Phạm vi hỗ trợ.
Cách xử lý: Hỏi đúng đầu mối: front-end (Jarvis/CX/IT JV), LOS (IT LMS/ADO), chính sách (SP).

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0139 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Kênh hỗ trợ |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS); CX MKT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Nguyen Thi Thuy (IT - LMS); Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 17/11/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | phạm vi nhóm; front-end; từ chối |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 28/10/2026; 17/11/2026; 11/12/2026 \| Xác nhận: Dung Nguyen Thi Thuy (IT - LMS); Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-QT-014. |

#### Chủ đề: Mô hình phê duyệt

##### FAQ-0140 — Tạo user Jarvis X với các đơn vị chi nhánh bị cấp sai mô hình.

**Nội dung đầy đủ câu hỏi:**

Tạo user Jarvis X với các đơn vị chi nhánh bị cấp sai mô hình.
• Mô hình thực tế là 2 cấp - Hệ thống ghi nhận là 3 cấp: Ví dụ CN A  mô hình core AF, nhưng khuyết TPKD
• Mô hình thực tế là 3 cấp - Hệ thống ghi nhận là 2 cấp. Ví dụ CN non core, nhưng có TPKD

**Câu trả lời chuẩn:**

Đơn vị cần đóng lại toàn bộ HS đang làm dở, bất kể trạng thái, vì một khi đã chuyển thì tất cả các hồ sơ đang làm dở sẽ không tác động được, và khi nộp lại sẽ bị check trùng – sẽ ảnh hưởng đến đơn vị không thể xử lý tiếp hồ sơ. Đơn vị cần confirm thêm nội dung này trong bất cứ request chuyển đổi mô hình nào

[Bổ sung từ trao đổi Teams/email – cập nhật 19/06/2026]: Trước khi chuyển đổi mô hình, đơn vị phải đóng toàn bộ hồ sơ đang làm dở (mọi trạng thái), vì sau chuyển đổi không tác động được và nộp lại sẽ bị check trùng. Phải xác nhận nội dung này trong mọi yêu cầu chuyển đổi mô hình.
Nguyên nhân: Thay đổi cấu trúc phê duyệt.
Cách xử lý: 1) Đóng toàn bộ HS dở. 2) Gửi yêu cầu chuyển đổi kèm xác nhận.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0140 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | Mô hình phê duyệt |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; BDM |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | 19/06/2026 |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | mô hình 2 cấp; 3 cấp; tạo user; check trùng |
| `NGUON_THAM_CHIEU` | QnA - JarvisX - version 14 - 14.9.xlsx > QnA > STT 36 ; JX-QT-008: Email 'RE: Cấp quyền JarvisX chức danh CSR/CSM phòng DVKH' (trích mail CX) \| 19/06/2026 \| Xác nhận: Dung Tran Hanh (RB - MKT.CX) \| (email) |
| `GHI_CHU` | Hình ảnh minh họa trong Q&A v14 (nếu có) chưa được chuyển sang; xem file gốc. |

#### Chủ đề: SLA / Escalation

##### FAQ-0141 — ITSM không phản hồi/quá SLA thì escalation ở đâu? SLA của IT cho JarvisX là bao lâu?

**Câu trả lời chuẩn:**

Chưa có câu trả lời. CX xác nhận không phải IT và không quản lý ITSM; câu hỏi SLA IT cho JarvisX chưa được trả lời.
Nguyên nhân: Chưa có cơ chế escalation được công bố.
Cách xử lý: Cần IT/ITSM công bố SLA và đầu mối escalation.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0141 |
| `NHOM_FAQ` | Quy trình phối hợp |
| `CHU_DE` | SLA / Escalation |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT/ITSM |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | ĐVKD, BDM và các đơn vị hỗ trợ JarvisX |
| `TU_KHOA` | SLA; escalation; ITSM |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 26/06/2026; 04/12/2026; 15/12/2026 \| Xác nhận: — \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-QT-007. |

### 2.8. Nhóm FAQ: Cập nhật hệ thống (3 câu hỏi)

#### Chủ đề: Loại thẻ

##### FAQ-0142 — Có bỏ validation loại thẻ ở LOS khi CPC đổi position/hạn mức không?

**Câu trả lời chuẩn:**

Đề xuất của IT LMS: nếu front-end đã kiểm soát loại thẻ và CPC không check/sửa loại thẻ thì cân nhắc bỏ validation ở LOS. CPC cho biết hiện không sửa được loại thẻ và chính sách không xét loại thẻ khi duyệt. CX: chưa bỏ được. Chưa có quyết định.
Nguyên nhân: Đổi position tại CPC khiến loại thẻ đã chọn không còn phù hợp.
Cách xử lý: Chờ SP/CX/IT chốt phương án.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0142 |
| `NHOM_FAQ` | Cập nhật hệ thống |
| `CHU_DE` | Loại thẻ |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | Sản phẩm; CX MKT; IT (LMS); CPC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hoa Vu Thi (IT - LMS); Thanh Nguyen Giang (OPS - CPCUW); Dung Tran Hanh (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | Toàn bộ người dùng JarvisX |
| `TU_KHOA` | validation loại thẻ; position; CPC |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 11/09/2026 \| Xác nhận: Hoa Vu Thi (IT - LMS); Thanh Nguyen Giang (OPS - CPCUW); Dung Tran Hanh (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-UPD-005. |

#### Chủ đề: Workflow ngoại lệ

##### FAQ-0143 — CO chuyển customer type từ Normal sang Super VIP thì hệ thống tự sinh bước yêu cầu CBBH bổ sung?

**Câu trả lời chuẩn:**

Đúng – chuyển Normal sang Super VIP sinh 1 bước yêu cầu bổ sung. CPC đề nghị CX điều chỉnh workflow: khi CO đã yêu cầu đủ phê duyệt ngoại lệ trước khi submit thì không đẩy về CBBH; yêu cầu upload chỉ áp dụng khi CBBH upload lần đầu. Chưa có kết luận.
Nguyên nhân: Thiết kế workflow chuyển luồng.
Cách xử lý: Liên hệ IT LMS để được hướng dẫn từng case; chờ CX quyết định điều chỉnh workflow.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0143 |
| `NHOM_FAQ` | Cập nhật hệ thống |
| `CHU_DE` | Workflow ngoại lệ |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | CX MKT; CPC; IT (LMS) |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Anh Nguyen Tuan (OPS - CO); Thanh Nguyen Giang (OPS - CPCUW) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | Toàn bộ người dùng JarvisX |
| `TU_KHOA` | Super VIP; customer type; workflow; bổ sung |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 08/08/2026 \| Xác nhận: Anh Nguyen Tuan (OPS - CO); Thanh Nguyen Giang (OPS - CPCUW) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-UPD-006. |

#### Chủ đề: Đăng nhập / MFA

##### FAQ-0144 — Từ 16/12/2026 đăng nhập JarvisX thay đổi thế nào (MFA)?

**Câu trả lời chuẩn:**

JarvisX (RB Unsecured Lending) áp dụng xác thực đa yếu tố từ 16/12/2026: đăng nhập user/mật khẩu trên giao diện IAM–Keycloak, sau đó nhập OTP từ Google Authenticator.
Nguyên nhân: Chủ trương tăng cường an toàn thông tin của Ngân hàng (Khối CNTT triển khai 18:30–20:30 ngày 15/12/2026).
Cách xử lý: 1) Cài & kích hoạt Google Authenticator theo tài liệu 'How to guide 2FA - Keycloak'. 2) Nếu Google Authenticator lỗi: dùng FreeOTP Authenticator hoặc Microsoft Authenticator. 3) Lỗi khác: tạo ticket ITSM mục 'Dịch vụ xác thực tài khoản (MFA) > Kiểm tra lỗi xác thực MFA – SLA 4h' (itsm.vpbank.com.vn/a/catalog/request-items/525). 4) Kiểm tra app JarvisX đã lên bản mới nhất.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0144 |
| `NHOM_FAQ` | Cập nhật hệ thống |
| `CHU_DE` | Đăng nhập / MFA |
| `TRANG_THAI_XAC_NHAN` | Đã xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | 16/12/2026 |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (DF.USC / DF.MobApp); ITSM |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Tan Pham Duy (IT - DF.USC); Hoai Vu Thu (IT - DF.MobApp) |
| `NGAY_XAC_NHAN` | 15/12/2026 |
| `PHAM_VI_AP_DUNG` | Toàn bộ người dùng JarvisX |
| `TU_KHOA` | MFA; OTP; Keycloak; Google Authenticator; đăng nhập |
| `NGUON_THAM_CHIEU` | Lựa chọn nhân sự Pilot Jarvis Sales IL - Support IT Pilot \| 15/12/2026 \| Xác nhận: Tan Pham Duy (IT - DF.USC); Hoai Vu Thu (IT - DF.MobApp) \| https://teams.microsoft.com/l/chat/19:125f4a1af86a4f2da3941307a9003278@thread.v2 ; Email 'Thông báo triển khai xác thực đa yếu tố' – IT Contact Center 15/12/2026 |
| `GHI_CHU` | Nguồn KB: JX-UPD-001. |

### 2.9. Nhóm FAQ: Dữ liệu & Báo cáo (4 câu hỏi)

#### Chủ đề: Book chi nhánh

##### FAQ-0145 — Hồ sơ JarvisX ghi nhận sai book chi nhánh (VD Lê Đại Hành → Võ Chí Công)?

**Câu trả lời chuẩn:**

Đơn vị phản ánh IT setup nhầm mã book khi cấu hình JarvisX; email chạy qua nhiều phòng ban (BMT, Sản phẩm, IT) chưa có kết luận cuối trong dữ liệu truy xuất.
Nguyên nhân: Setup sai mã book (theo phản ánh của đơn vị).
Cách xử lý: Liên hệ IT sửa cấu hình; BMT (qlcd_khcn) cho chuyển book.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0145 |
| `NHOM_FAQ` | Dữ liệu & Báo cáo |
| `CHU_DE` | Book chi nhánh |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT; BMT |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | — |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | BDM/PTKD, EDA, OPS |
| `TU_KHOA` | book; chi nhánh; BICC |
| `NGUON_THAM_CHIEU` | Email 'RE: V/v Hỗ trợ hướng dẫn chuyển book… CN Lê Đại Hành' \| 17/06/2026 \| — \| (email) |
| `GHI_CHU` | Nguồn KB: JX-IT-022. |

#### Chủ đề: Hoa hồng / MGM

##### FAQ-0146 — Hồ sơ thẻ có mã người giới thiệu (MGM) không được ghi nhận hoa hồng?

**Câu trả lời chuẩn:**

BICC yêu cầu gắn CIF người giới thiệu trên JarvisX mới ghi nhận; JarvisX ban đầu không có trường nhập mã đối tác. Hướng dẫn: nhập CIF NGT (nội dung chi tiết bị cắt trong dữ liệu truy xuất).
Nguyên nhân: Thiếu trường/hướng dẫn nhập mã NGT ban đầu.
Cách xử lý: Nhập CIF người giới thiệu trên JarvisX; case tồn đọng cần xử lý với BICC.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0146 |
| `NHOM_FAQ` | Dữ liệu & Báo cáo |
| `CHU_DE` | Hoa hồng / MGM |
| `TRANG_THAI_XAC_NHAN` | Chờ xác nhận |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | PTKD; BICC |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Hoai Vu Thi Phuong (DSA North 1); Dieu Phan Dinh (PTKD) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | BDM/PTKD, EDA, OPS |
| `TU_KHOA` | MGM; người giới thiệu; hoa hồng; BICC |
| `NGUON_THAM_CHIEU` | Sale Support DS & PTKD \| 14/05/2026 \| Xác nhận: Hoai Vu Thi Phuong (DSA North 1) \| (link không có trong kết quả truy xuất) ; Chat 1:1 Linh Ho Thi Thuy – Dieu Phan Dinh \| 25/06/2026 \| Xác nhận: Dieu Phan Dinh (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-QT-009. |

#### Chủ đề: Kênh trình / BU code

##### FAQ-0147 — Kênh trình hồ sơ ghi nhận sai (Branch 'RB - Retail AC HA NOI' nhưng kênh trình 'HouseHold customer')?

**Câu trả lời chuẩn:**

IT LMS: hồ sơ khởi tạo trước thời điểm tách BU code (yêu cầu tách BU code kênh DS từ 08/2026) nên có thể setup khác hiện tại; CX: case cụ thể là hồ sơ test hôm golive batch 4, cấu hình live không bị. Tuy nhiên CPC thống kê 35 HS, trong đó 8 HS lên live qua user CO (có HS đã duyệt và giải ngân, VD CFCC2604202641763) – chưa có kết luận cuối.
Nguyên nhân: Setup BU code trước khi tách / hồ sơ test.
Cách xử lý: IT LMS + PTKD (người yêu cầu tách BU code) rà soát 35 HS và dữ liệu báo cáo kênh trình.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0147 |
| `NHOM_FAQ` | Dữ liệu & Báo cáo |
| `CHU_DE` | Kênh trình / BU code |
| `TRANG_THAI_XAC_NHAN` | Chưa có câu trả lời |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 0.1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | IT (LMS); CX MKT; PTKD |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Dung Nguyen Thi Thuy (IT - LMS); Phuong Pham Thi Minh, Trung Le Xuan (RB - MKT.CX) |
| `NGAY_XAC_NHAN` | — |
| `PHAM_VI_AP_DUNG` | BDM/PTKD, EDA, OPS |
| `TU_KHOA` | BU code; kênh trình; HouseHold; báo cáo |
| `NGUON_THAM_CHIEU` | CPC - Jarvis Sales IL \| 27/11/2026 \| Xác nhận: Dung Nguyen Thi Thuy (IT - LMS); Phuong Pham Thi Minh, Trung Le Xuan (RB - MKT.CX) \| https://teams.microsoft.com/l/chat/19:d39cc80bf4284b0d8f51a2794a3555c4@thread.v2 |
| `GHI_CHU` | Nguồn KB: JX-CPC-012. |

#### Chủ đề: Nhận diện dữ liệu

##### FAQ-0148 — Nhận diện hồ sơ JarvisX trong dữ liệu/báo cáo?

**Câu trả lời chuẩn:**

Mã LOS 'LN…' là Jarvis thường, 'CFPL…/CFCC…' là JarvisX. KH kênh DS: branch_id VN0010324, VN0010325, VN0010005; application_creator = 'JVSALEIL'; chưa duyệt: javis_round <> 'DIS_FIN'. OPS ghi chú rõ sản phẩm JarvisX từ sau 15/7/2026.
Cách xử lý: Dùng các trường trên khi kéo dữ liệu.

**Thông tin chi tiết & quản trị:**

| Trường thông tin | Giá trị |
| :--- | :--- |
| `FAQ_ID` | FAQ-0148 |
| `NHOM_FAQ` | Dữ liệu & Báo cáo |
| `CHU_DE` | Nhận diện dữ liệu |
| `TRANG_THAI_XAC_NHAN` | Xác nhận một phần |
| `TRANG_THAI_VAN_HANH` | Đang áp dụng |
| `PHIEN_BAN` | 1 |
| `NGAY_HIEU_LUC_TU` | — |
| `NGAY_HIEU_LUC_DEN` | — |
| `DON_VI_CHU_QUAN` | PTKD; EDA; OPS |
| `DAU_MOI_PHU_TRACH` | — |
| `NGUOI_XAC_NHAN` | Anh Pham Ngoc; Cuc Nguyen Thi (OPS - ORCD); Dieu Phan Dinh (PTKD) |
| `NGAY_XAC_NHAN` | 15/12/2026 |
| `PHAM_VI_AP_DUNG` | BDM/PTKD, EDA, OPS |
| `TU_KHOA` | dữ liệu; branch_id; JVSALEIL; LOS code |
| `NGUON_THAM_CHIEU` | Họp triển khai Javis X book 324-325 \| 26/08/2026 \| Xác nhận: Anh Pham Ngoc; Cuc Nguyen Thi (OPS - ORCD) \| (link không có trong kết quả truy xuất) ; Phối hợp khai thác tệp khách hàng chưa được phê duyệt CC/UPL \| 15/12/2026 \| Xác nhận: Dieu Phan Dinh (PTKD) \| (link không có trong kết quả truy xuất) |
| `GHI_CHU` | Nguồn KB: JX-QT-010. |

## Phần 3: Bảng đối chiếu nguồn (`Mapping_Nguon` — 148 dòng)

| FAQ_ID | Nguồn Q&A v14 | NHOM_FAQ | Nguồn KB (QA_ID) | Loại | Câu hỏi chuẩn |
| :--- | :--- | :--- | :--- | :--- | :--- |
| FAQ-0001 | — | IT | JX-IT-019 | Giữ nguyên | Trưởng nhóm không xem được chứng từ trên bản web? |
| FAQ-0002 | — | IT | JX-IT-026 | Giữ nguyên | Lỗi '5000' khi thao tác? |
| FAQ-0003 | Q&A v14: STT 16 | IT | JX-BDM-004 | Gộp | CBQL không tìm được hồ sơ trên hệ thống để duyệt |
| FAQ-0004 | Q&A v14: STT 38, 6 | IT | JX-UPD-003 | Gộp | Lực lượng Dịch vụ khách hàng (CSR, CSM, KSV) có được tạo user/sử dụng JarvisX không? |
| FAQ-0005 | — | IT | JX-BDM-005 | Giữ nguyên | Tạo mới/cập nhật user JarvisX, kiêm nhiệm, lấy danh sách user? |
| FAQ-0006 | — | IT | JX-IT-034 | Giữ nguyên | Lỗi chữ ký số user khi xử lý hồ sơ? |
| FAQ-0007 | — | IT | JX-IT-001 | Giữ nguyên | Có thể bỏ bước nhập OTP, lưu mật khẩu hoặc dùng FaceID để duy trì đăng nhập không? |
| FAQ-0008 | — | IT | JX-IT-002 | Giữ nguyên | Đã logout/login lại nhưng vẫn báo lỗi phiên đăng nhập hàng loạt? |
| FAQ-0009 | Q&A v14: STT 37 | IT | — | Giữ nguyên | Hồ sơ đã bị đăng ký bởi 1 thiết bị khác |
| FAQ-0010 | — | IT | JX-BDM-006 | Giữ nguyên | Tài khoản BDM có dùng JarvisX trên điện thoại không? |
| FAQ-0011 | Q&A v14: STT 1 | IT | — | Giữ nguyên | Đường link truy cập JarvisX trên máy tính là gì? |
| FAQ-0012 | Q&A v14: STT 2 | IT | JX-UPD-004 | Gộp | JarvisX có thể sử dụng trên điện thoại không? |
| FAQ-0013 | Q&A v14: STT 3 | IT | — | Giữ nguyên | Tại sao ĐVKD đã nhập đúng email & mật khẩu nhưng không đăng nhập được? |
| FAQ-0014 | Q&A v14: STT 4 | IT | — | Giữ nguyên | Tại sao khi đăng nhập hệ thống báo lỗi Sai mật khẩu? |
| FAQ-0015 | Q&A v14: STT 5 | IT | — | Giữ nguyên | Tại sao khi đăng nhập hệ thống báo lỗi Vui lòng active tài khoản để sử dụng? |
| FAQ-0016 | — | IT | JX-IT-029 | Giữ nguyên | CPC/CO không đăng nhập được IL LOS hoặc IL rất chậm? |
| FAQ-0017 | Q&A v14: STT 10 | KYC / eKYC | JX-SP-005 | Gộp | Khách hàng sử dụng Căn cước mới (Địa chỉ 2 cấp, mã QR in tại mặt sau) có thể KYC được trên JarvisX không? |
| FAQ-0018 | Q&A v14: STT 42 | KYC / eKYC | JX-CPC-004 | Gộp | Chuyển hồ sơ từ VKYC/EKYC sang PKYC |
| FAQ-0019 | — | KYC / eKYC | JX-SP-011 | Giữ nguyên | Hồ sơ >100tr có chọn được KYC tại quầy trên JarvisX? CO cancel hồ sơ CCAdmin yêu cầu trình JarvisX? |
| FAQ-0020 | — | KYC / eKYC | JX-BDM-007 | Giữ nguyên | KH không liveness được ở bước giải ngân (cả tại quầy)? |
| FAQ-0021 | — | KYC / eKYC | JX-SP-004 | Giữ nguyên | KH STH = Y trên T24 nhưng quét mặt liveness lỗi? |
| FAQ-0022 | Q&A v14: STT 47 | KYC / eKYC | — | Giữ nguyên | Áp dụng miễn KYC với KH AF/Private luồng JVX như sau |
| FAQ-0023 | — | KYC / eKYC | JX-SP-003 | Giữ nguyên | KH không có vân tay (không lấy được dấu vân tay) xử lý thế nào? |
| FAQ-0024 | Q&A v14: STT 39 | KYC / eKYC | — | Giữ nguyên | Hồ sơ khi khởi tạo bị lỗi "Get info nfc error' thì xử lý như thế nào? |
| FAQ-0025 | Q&A v14: STT 41 | KYC / eKYC | — | Giữ nguyên | Vi phạm thông tin NFC |
| FAQ-0026 | — | KYC / eKYC | JX-IT-005 | Giữ nguyên | NFC/eKYC không qua bước dù đã thử nhiều lần? |
| FAQ-0027 | — | KYC / eKYC | JX-IT-011 | Giữ nguyên | NFC/chip trả số CMND khác (hệ thống tự sinh CMND thứ 2) dù không nhập? |
| FAQ-0028 | — | KYC / eKYC | JX-IT-004 | Giữ nguyên | KYC/OCR báo lỗi, đứng hình khi chụp – có phải lỗi hệ thống? |
| FAQ-0029 | — | KYC / eKYC | JX-IT-006 | Giữ nguyên | KYC lỗi đồng loạt 'giấy tờ tùy thân không hợp lệ/bị chỉnh sửa'? |
| FAQ-0030 | — | KYC / eKYC | JX-IT-007 | Giữ nguyên | Chụp ảnh xong báo lỗi, vào lại không cho KYC tiếp? |
| FAQ-0031 | — | KYC / eKYC | JX-IT-008 | Giữ nguyên | OCR báo lỗi BIO_CARD_134? |
| FAQ-0032 | — | KYC / eKYC | JX-IT-016 | Giữ nguyên | KYC báo 'tuổi không khớp' dù ngày sinh trùng CCCD? |
| FAQ-0033 | Q&A v14: STT 31 | KYC / eKYC | — | Giữ nguyên | Ứng xử đối với mỗi phương thức KYC |
| FAQ-0034 | — | KYC / eKYC | JX-CPC-003 | Giữ nguyên | Khi nào VKYC được coi là hoàn thành? |
| FAQ-0035 | Q&A v14: STT 43 | Nhập liệu hồ sơ | JX-CPC-009 | Gộp | Trường hợp ngày hết hạn trên CCCD của KH là “Không thời hạn” |
| FAQ-0036 | Q&A v14: STT 24 | Nhập liệu hồ sơ | JX-CPC-007 | Gộp | Hồ sơ cần Update CIF |
| FAQ-0037 | Q&A v14: STT 35 | Nhập liệu hồ sơ | — | Giữ nguyên | Ứng xử đối với trường hợp KH có CCCD sai/bị hủy và bắt buộc nhập liệu vào các trường thông tin ID phụ trên hệ thống. |
| FAQ-0038 | Q&A v14: STT 46 | Nhập liệu hồ sơ | — | Giữ nguyên | Trường hợp KH có ID phụ là CMND bị trùng với số CMND của KH khác đã có CIF tại VPBank |
| FAQ-0039 | — | Nhập liệu hồ sơ | JX-BDM-001 | Giữ nguyên | Hồ sơ báo Multi CIF dù KH đã cập nhật/đóng CIF tại quầy? |
| FAQ-0040 | — | Nhập liệu hồ sơ | JX-BDM-002 | Giữ nguyên | KH bị từ chối ETB/NTB – không có custtype có gây lỗi không? |
| FAQ-0041 | — | Nhập liệu hồ sơ | JX-SP-002 | Giữ nguyên | Hồ sơ bị yêu cầu cập nhật CIF do CCCD số 1 và 2 giống nhau, khác ngày cấp? |
| FAQ-0042 | — | Nhập liệu hồ sơ | JX-IT-009 | Giữ nguyên | Lỗi 'Customer name not match'? |
| FAQ-0043 | — | Nhập liệu hồ sơ | JX-IT-012 | Giữ nguyên | Báo 'gián đoạn kết nối' khi check thông tin KH đã có CIF? |
| FAQ-0044 | — | Nhập liệu hồ sơ | JX-IT-024 | Giữ nguyên | Lỗi 'chọn thẻ' / không có phần chọn thẻ? |
| FAQ-0045 | Q&A v14: STT 7 | Nhập liệu hồ sơ | JX-IT-003 | Gộp | Khách hàng không nhận được tin nhắn thông báo đường link Xác nhận đồng thuận cho ĐVKD xử lý hồ sơ (Consent) |
| FAQ-0046 | Q&A v14: STT 17 | Nhập liệu hồ sơ | — | Giữ nguyên | Khách hàng không nhận được tin nhắn thông báo đường link Xác nhận phát hành thẻ/giải ngân hồ sơ vay UPL; hoặc đường link xác nhận qua tin nhắn bị lỗi |
| FAQ-0047 | Q&A v14: STT 21 | Nhập liệu hồ sơ | — | Giữ nguyên | Xác nhận đồng ý với hoạt động xử lý dữ liệu cá nhân (Consent) |
| FAQ-0048 | Q&A v14: STT 48 | Nhập liệu hồ sơ | — | Giữ nguyên | Nội dung dành riêng cho KH Private |
| FAQ-0049 | Q&A v14: STT 49 | Nhập liệu hồ sơ | — | Giữ nguyên | Nội dung dành riêng cho HS đăng ký từ Landing page CC/UPL (HS cho đội bán TLS north) |
| FAQ-0050 | Q&A v14: STT 51 | Nhập liệu hồ sơ | — | Giữ nguyên | Nếu copy hồ sơ thì có được chuyển luồng hay không (ví dụ: chuyển từ luồng thường sang luồng ngoại lệ) |
| FAQ-0051 | — | Nhập liệu hồ sơ | JX-IT-020 | Giữ nguyên | Copy hồ sơ cũ để trình ngoại lệ overriding bị kẹt R1, không đi tiếp/hủy được? |
| FAQ-0052 | — | Nhập liệu hồ sơ | JX-IT-027 | Giữ nguyên | Thông tin tài sản/địa danh trên JarvisX hiển thị sai (VD 'Long Đất' thay 'Đất Đỏ'), không nhập khác được? |
| FAQ-0053 | — | Nhập liệu hồ sơ | JX-BDM-010 | Giữ nguyên | Hồ sơ bị từ chối do 'KH đang có thẻ/hồ sơ open' dù KH không có thẻ? |
| FAQ-0054 | — | Nhập liệu hồ sơ | JX-IT-021 | Giữ nguyên | Hồ sơ đã close nhưng JarvisX vẫn báo trùng? |
| FAQ-0055 | Q&A v14: STT 44 | Nhập liệu hồ sơ | JX-SP-001 | Gộp | Tên có chứa ký tự đặc biệt |
| FAQ-0056 | — | Nhập liệu hồ sơ | JX-IT-010 | Giữ nguyên | OCR đọc sai dấu tên KH (VD: Ă thành Â) – có đi Miễn KYC được không? |
| FAQ-0057 | Q&A v14: STT 34 | Nhập liệu hồ sơ | — | Giữ nguyên | Nghi ngờ lỗi OCR Bankstatment |
| FAQ-0058 | — | Nhập liệu hồ sơ | JX-IT-033 | Giữ nguyên | Hồ sơ bị chặn do tên người tham chiếu (reference) quá dài/ký tự? |
| FAQ-0059 | Q&A v14: STT 9 | Nhập liệu hồ sơ | — | Giữ nguyên | ĐVKD muốn kiểm tra kết quả phê duyệt hồ sơ & kết quả hủy/từ chối hồ sơ (nếu có) |
| FAQ-0060 | Q&A v14: STT 12 | Nhập liệu hồ sơ | — | Giữ nguyên | ĐVKD muốn kiểm tra lịch sử xử lý hồ sơ (hồ sơ được xử lý tới bước nào, thời điểm xử lý tại các bước) |
| FAQ-0061 | Q&A v14: STT 13 | Nhập liệu hồ sơ | — | Giữ nguyên | Cách kiểm tra trạng thái hồ sơ trên IL LOS & ghi chú của CPC (nếu có) |
| FAQ-0062 | Q&A v14: STT 14 | Nhập liệu hồ sơ | — | Giữ nguyên | Khách hàng muốn theo dõi tiến độ của hồ sơ, tìm kiếm thông tin liên lạc của CBB trình hồ sơ |
| FAQ-0063 | Q&A v14: STT 25, 40 | Nhập liệu hồ sơ | — | Gộp | Nhập liệu tài khoản trích nợ tự động cho hồ sơ thẻ tín dụng (CC) như thế nào? |
| FAQ-0064 | Q&A v14: STT 15 | Nhập liệu hồ sơ | — | Giữ nguyên | ĐVKD không tìm được file định dạng .zip để upload lên hệ thống |
| FAQ-0065 | Q&A v14: STT 19 | Sản phẩm / Chính sách | — | Giữ nguyên | Lưu ý đối với những khoản vay có Giá trị đề xuất > 100tr |
| FAQ-0066 | Q&A v14: STT 26 | Sản phẩm / Chính sách | JX-BDM-009 | Gộp | Lưu ý về Dư nợ điện tử tối đa/Khách hàng |
| FAQ-0067 | — | Sản phẩm / Chính sách | JX-IT-023 | Giữ nguyên | Lỗi hạn mức (Shopee/PCB) và 'Tải chứng từ lên LOS lỗi'? |
| FAQ-0068 | — | Sản phẩm / Chính sách | JX-SP-012 | Giữ nguyên | Mở thẻ báo 'loại thẻ không đúng quy định', CO không lưu/submit được? |
| FAQ-0069 | Q&A v14: STT 11 | Sản phẩm / Chính sách | JX-SP-006 | Gộp | Trình hồ sơ theo luồng ngoại lệ (Overriding / Super VIP / VVIP) trên JarvisX như thế nào? |
| FAQ-0070 | Q&A v14: STT 45 | Sản phẩm / Chính sách | — | Giữ nguyên | Lưu ý khi trình luồng ngoại lệ |
| FAQ-0071 | — | Sản phẩm / Chính sách | JX-CPC-017 | Giữ nguyên | Mã từ chối DA12_005 – Customer group là gì? |
| FAQ-0072 | — | Sản phẩm / Chính sách | JX-SP-007 | Giữ nguyên | Hồ sơ hit rule bảo hiểm đầu tư (HĐBH đầu tư ≤ 60 ngày) – cancel làm lại được không? |
| FAQ-0073 | — | Sản phẩm / Chính sách | JX-SP-010 | Giữ nguyên | Hồ sơ báo 'không thể khai thác' khi nộp lại? |
| FAQ-0074 | — | Sản phẩm / Chính sách | JX-CPC-010 | Giữ nguyên | Hồ sơ bị chặn theo quy định 810 (trình lại trong 7 ngày) – tính thế nào? |
| FAQ-0075 | — | Sản phẩm / Chính sách | JX-IT-025 | Giữ nguyên | Reject Round 2 'Vi phạm chính sách – check lại sau 7 ngày' nhưng chuyển user khác lại pass? |
| FAQ-0076 | Q&A v14: STT 8 | Sản phẩm / Chính sách | JX-SP-009 | Gộp | Tại màn hình chọn chính sách, hệ thống không hiện thị toàn bộ chính sách |
| FAQ-0077 | — | Sản phẩm / Chính sách | JX-SP-008 | Giữ nguyên | KH 'không thỏa mãn bất kỳ chính sách nào'? |
| FAQ-0078 | Q&A v14: STT 20 | Sản phẩm / Chính sách | — | Giữ nguyên | Lưu ý đối với Khách hàng có Quốc tịch nước ngoài |
| FAQ-0079 | — | CPC / Thẩm định | JX-CPC-015 | Giữ nguyên | Nghị quyết phê duyệt (DOCAU) bị chuyển sang mục chứng từ ĐVKD, mốc thời gian upload thay đổi sau phê duyệt? |
| FAQ-0080 | — | CPC / Thẩm định | JX-CPC-008 | Giữ nguyên | Hồ sơ VKYC/eKYC (liveness) có bắt buộc cung cấp Văn bản xác minh thông tin nhận biết KH không? |
| FAQ-0081 | Q&A v14: STT 27 | CPC / Thẩm định | — | Giữ nguyên | Hồ sơ pending ở Bước thẩm định CPC |
| FAQ-0082 | Q&A v14: STT 28 | CPC / Thẩm định | — | Giữ nguyên | Hồ sơ pending ở bước Phone |
| FAQ-0083 | Q&A v14: STT 29 | CPC / Thẩm định | — | Giữ nguyên | Hồ sơ pending ở bước Field (Thực địa) |
| FAQ-0084 | — | CPC / Thẩm định | JX-CPC-021 | Giữ nguyên | Hồ sơ bị tăng lãi suất (KH lương 70tr) – lý do? |
| FAQ-0085 | — | CPC / Thẩm định | JX-CPC-013 | Giữ nguyên | CO không mở/không save được hồ sơ, treo ở Data Check do lỗi trường MST? |
| FAQ-0086 | — | CPC / Thẩm định | JX-CPC-016 | Giữ nguyên | CO điều chỉnh lãi suất nhưng hệ thống không cho lưu? |
| FAQ-0087 | — | CPC / Thẩm định | JX-CPC-018 | Giữ nguyên | Bước Fraud Control báo lỗi DocumentID khi save? |
| FAQ-0088 | — | CPC / Thẩm định | JX-CPC-019 | Giữ nguyên | CO báo lỗi địa chỉ KH không lưu được dù đã xóa cookies? |
| FAQ-0089 | — | CPC / Thẩm định | JX-CPC-020 | Giữ nguyên | Sau khi chỉnh tay và save ở bước CG, trường số bị nhảy dấu phân cách? |
| FAQ-0090 | — | CPC / Thẩm định | JX-CPC-005 | Giữ nguyên | Phản ánh vận hành JarvisX tháng 3/2026 (ĐN): ảnh upload kém → CPC cancel; CPC xử lý 1–2 ngày; không edit được phải copy hồ sơ; TLD không xem tổng quan KYC/loại thẻ; mục chờ xác nhận lẫn team khác |
| FAQ-0091 | — | CPC / Thẩm định | JX-CPC-014 | Giữ nguyên | Màn hình T24 Detail trên LOS hiển thị KH có 98,5 tỷ hạn mức chưa giải ngân, khác T24? |
| FAQ-0092 | — | CPC / Thẩm định | JX-CPC-006 | Giữ nguyên | Telesales digital: CPC yêu cầu cập nhật SĐT T24 khác hồ sơ và chụp gấp góc giấy tờ 2 mặt (khác CCApp)? |
| FAQ-0093 | — | CPC / Thẩm định | JX-CPC-001 | Giữ nguyên | Hồ sơ bị CO trả về bổ sung (VD sai mục đích vay) có sửa được không? |
| FAQ-0094 | — | CPC / Thẩm định | JX-CPC-002 | Giữ nguyên | LOS trả về bổ sung nhưng không ghi lý do (annotation null)? |
| FAQ-0095 | — | CPC / Thẩm định | JX-IT-032 | Giữ nguyên | ĐVKD đã upload chứng từ bổ sung trên Jarvis nhưng CO không thấy trên IL? |
| FAQ-0096 | — | LOS / Giải ngân | JX-CPC-011 | Giữ nguyên | CO submit nhưng hồ sơ nằm trong Task Hold, không unhold/chuyển bước được? |
| FAQ-0097 | — | LOS / Giải ngân | JX-IT-013 | Giữ nguyên | Hồ sơ treo ở WA_WAIT_DISBURSEMENT (chờ giải ngân) xử lý thế nào? |
| FAQ-0098 | — | LOS / Giải ngân | JX-IT-028 | Giữ nguyên | Hồ sơ treo bước FA_ManualRetry_360 / WA_AutoRetry / không chuyển bước trên IL – ai đẩy bước? |
| FAQ-0099 | — | LOS / Giải ngân | JX-IT-017 | Giữ nguyên | Hợp đồng gen sai địa chỉ kinh doanh (HKD) so với nhập liệu? |
| FAQ-0100 | — | LOS / Giải ngân | JX-IT-015 | Giữ nguyên | Giải ngân lỗi do mã partnership (VD HHBCCN) chưa có trên T24 production? |
| FAQ-0101 | — | LOS / Giải ngân | JX-IT-030 | Giữ nguyên | T24 ERROR 'INVALID SWIFT CHAR' ở địa chỉ khi giải ngân? |
| FAQ-0102 | — | LOS / Giải ngân | JX-IT-031 | Giữ nguyên | LOS báo chưa nhận được call request giải ngân? |
| FAQ-0103 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WA_AutoRetry) | Gộp | Trạng thái WA_AutoRetry |
| FAQ-0104 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity FA_ManualRetry_360) | Gộp | Trạng thái FA_ManualRetry_360 |
| FAQ-0105 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WA_A2A_001) | Gộp | Trạng thái WA_A2A_001 |
| FAQ-0106 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity FA_DataCheck) | Gộp | Trạng thái FA_DataCheck |
| FAQ-0107 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity FA_Underwriting) | Gộp | Trạng thái FA_Underwriting |
| FAQ-0108 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity FA_PhoneVerification) | Gộp | Trạng thái FA_PhoneVerification |
| FAQ-0109 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity FA_FraudControl) | Gộp | Trạng thái FA_FraudControl |
| FAQ-0110 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity FA_ExpertApproval) | Gộp | Trạng thái FA_ExpertApproval |
| FAQ-0111 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WA_WAIT_HOLD) | Gộp | Trạng thái WA_WAIT_HOLD |
| FAQ-0112 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WA_WAIT_OMS_FIELD) | Gộp | Trạng thái WA_WAIT_OMS_FIELD |
| FAQ-0113 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WA_WAIT_DISBURSEMENT) | Gộp | Trạng thái WA_WAIT_DISBURSEMENT |
| FAQ-0114 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WA_UPDATE_INFO) | Gộp | Trạng thái WA_UPDATE_INFO |
| FAQ-0115 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WA_UPLOAD_DOC) | Gộp | Trạng thái WA_UPLOAD_DOC |
| FAQ-0116 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WAIT_RISK_ASSESMENT) | Gộp | Trạng thái WAIT_ACTIVITY_01 |
| FAQ-0117 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WAIT_ACTIVITY_10) | Gộp | Trạng thái WAIT_ACTIVITY_10 |
| FAQ-0118 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WAIT_ACTIVITY_12) | Gộp | Trạng thái WAIT_ACTIVITY_12 |
| FAQ-0119 | Q&A v14 > Mô tả ý nghĩa các bước | LOS / Giải ngân | JX-UPD-002 (Activity WAIT_ACTIVITY_14) | Gộp | Trạng thái WAIT_ACTIVITY_14 |
| FAQ-0120 | — | LOS / Giải ngân | JX-UPD-002 (Activity WA_UPLOAD_DOC_CD) | Giữ nguyên | Trạng thái WA_UPLOAD_DOC_CD |
| FAQ-0121 | — | LOS / Giải ngân | JX-UPD-002 (Activity WA_A2A_FORM_01) | Giữ nguyên | Trạng thái WA_A2A_FORM_01 |
| FAQ-0122 | Q&A v14: STT 18 | LOS / Giải ngân | — | Giữ nguyên | Khách hàng đã xác nhận mở thẻ nhưng hệ thống JarvisX chưa chuyển bước hồ sơ |
| FAQ-0123 | Q&A v14: STT 52 | LOS / Giải ngân | — | Giữ nguyên | Có bắt buộc SM xác nhận trước khi KH xác nhận đối với hồ sơ UPL không? |
| FAQ-0124 | — | LOS / Giải ngân | JX-BDM-003 | Giữ nguyên | Lỗi lập lịch trả nợ khi xác nhận giải ngân? |
| FAQ-0125 | — | LOS / Giải ngân | JX-BDM-008 | Giữ nguyên | KH xác nhận khoản vay sai OTP nhiều lần (12 lần)? |
| FAQ-0126 | — | LOS / Giải ngân | JX-IT-018 | Giữ nguyên | Hồ sơ còn hạn xác nhận nhưng không thao tác được? |
| FAQ-0127 | — | Quy trình phối hợp | JX-QT-011 | Giữ nguyên | Bàn giao hồ sơ cứng UPL JarvisX (book 324-325) qua PDM? |
| FAQ-0128 | Q&A v14: STT 32 | Quy trình phối hợp | JX-QT-001 | Gộp | Với những nội dung yêu cầu cancel HS đang bị trùng ở các luồng E2E . Anh Chị vui lòng thực hiện theo các bước sau ; Riêng luồng sale sale: sale chủ động hủy hồ sơ hoặc đợi hệ thống tự cancel sau 7 ngày |
| FAQ-0129 | Q&A v14: STT 33 | Quy trình phối hợp | — | Giữ nguyên | Với những nội dung yêu cầu cancel HS đang bị trùng  hồ sơ với sale khác. |
| FAQ-0130 | Q&A v14: STT 50 | Quy trình phối hợp | — | Giữ nguyên | Bổ sung tính năng hủy hồ sơ |
| FAQ-0131 | — | Quy trình phối hợp | JX-QT-002 | Giữ nguyên | Hồ sơ PDT (>100tr) đổ về Jarvis cũ, fail KYC – ai hỗ trợ cancel? |
| FAQ-0132 | — | Quy trình phối hợp | JX-QT-012 | Giữ nguyên | Hồ sơ treo do lỗi ngày nghỉ lễ, ITSM yêu cầu chờ 7 ngày auto cancel – Jarvis có cancel hỗ trợ? |
| FAQ-0133 | — | Quy trình phối hợp | JX-QT-013, JX-IT-014 | Gộp | Cancel hồ sơ ở từng bước trên LOS/IL – bên nào làm? |
| FAQ-0134 | Q&A v14: STT 30 | Quy trình phối hợp | — | Giữ nguyên | Hồ sơ gặp lỗi Không submit được lên LOS, không chuyển bước hồ sơ |
| FAQ-0135 | — | Quy trình phối hợp | JX-QT-003 | Giữ nguyên | Hồ sơ Jarvis thường / RLOS / topup NEO hỏi trong nhóm pilot hoặc nhóm CPC được không? |
| FAQ-0136 | — | Quy trình phối hợp | JX-QT-004 | Giữ nguyên | Hồ sơ NEO đã có tin nhắn giải ngân / đã duyệt trên NEO nhưng không thấy trên JarvisX để xác nhận? |
| FAQ-0137 | — | Quy trình phối hợp | JX-QT-005 | Giữ nguyên | Hồ sơ treo Round 1/Round 2 trên LOS hỏi ai? |
| FAQ-0138 | — | Quy trình phối hợp | JX-QT-006 | Giữ nguyên | Lỗi hệ thống thì báo ở đâu – nhóm Teams hay ITSM? |
| FAQ-0139 | — | Quy trình phối hợp | JX-QT-014 | Giữ nguyên | Nhóm 'CPC - Jarvis Sales IL' hỗ trợ những gì? |
| FAQ-0140 | Q&A v14: STT 36 | Quy trình phối hợp | JX-QT-008 | Gộp | Tạo user Jarvis X với các đơn vị chi nhánh bị cấp sai mô hình. ; • Mô hình thực tế là 2 cấp - Hệ thống ghi nhận là 3 cấp: Ví dụ CN A  mô hình core AF, nhưng khuyết TPKD ; • Mô hình thực tế là 3 cấp - Hệ thống ghi nhận là 2 cấp. Ví dụ CN non core, nhưng có TPKD |
| FAQ-0141 | — | Quy trình phối hợp | JX-QT-007 | Giữ nguyên | ITSM không phản hồi/quá SLA thì escalation ở đâu? SLA của IT cho JarvisX là bao lâu? |
| FAQ-0142 | — | Cập nhật hệ thống | JX-UPD-005 | Giữ nguyên | Có bỏ validation loại thẻ ở LOS khi CPC đổi position/hạn mức không? |
| FAQ-0143 | — | Cập nhật hệ thống | JX-UPD-006 | Giữ nguyên | CO chuyển customer type từ Normal sang Super VIP thì hệ thống tự sinh bước yêu cầu CBBH bổ sung? |
| FAQ-0144 | — | Cập nhật hệ thống | JX-UPD-001 | Giữ nguyên | Từ 16/12/2026 đăng nhập JarvisX thay đổi thế nào (MFA)? |
| FAQ-0145 | — | Dữ liệu & Báo cáo | JX-IT-022 | Giữ nguyên | Hồ sơ JarvisX ghi nhận sai book chi nhánh (VD Lê Đại Hành → Võ Chí Công)? |
| FAQ-0146 | — | Dữ liệu & Báo cáo | JX-QT-009 | Giữ nguyên | Hồ sơ thẻ có mã người giới thiệu (MGM) không được ghi nhận hoa hồng? |
| FAQ-0147 | — | Dữ liệu & Báo cáo | JX-CPC-012 | Giữ nguyên | Kênh trình hồ sơ ghi nhận sai (Branch 'RB - Retail AC HA NOI' nhưng kênh trình 'HouseHold customer')? |
| FAQ-0148 | — | Dữ liệu & Báo cáo | JX-QT-010 | Giữ nguyên | Nhận diện hồ sơ JarvisX trong dữ liệu/báo cáo? |
