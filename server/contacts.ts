import type { ContactGroup } from '../shared/types.ts';

export const CONTACT_GROUPS: ContactGroup[] = [
  {
    groupId: 'CON-01',
    orderNumber: 1,
    title: '1| BDM các kênh – Hỗ trợ trực tiếp ĐVKD',
    shortTitle: 'BDM các kênh (ĐVKD)',
    subtitle: 'Đầu mối BDM / PTKD hỗ trợ trực tiếp đơn vị kinh doanh theo kênh và truyền thông KPI ĐVKD.',
    sourceRef: 'OneNote UPL-HHBPolicy – Mục 8.1',
    filterKey: 'bdm',
    relatedOwnerIds: ['OWN-05'],
    relatedProduct: 'Chung ĐVKD',
    relatedFaqCategories: ['Quy trình phối hợp', 'Dữ liệu & Báo cáo'],
    suggestedSearchQuery: 'BDM',
    importantNotices: [],
    items: [
      {
        id: 'CON-01-01',
        unitName: 'DS&HHB',
        emails: ['PTKD-DS-HHB@vpbank.com.vn', 'PTKD-HHB@vpbank.com.vn'],
        scopeOrNote: 'Hỗ trợ trực tiếp ĐVKD thuộc kênh DS & HHB.',
      },
      {
        id: 'CON-01-02',
        unitName: 'Kênh CN miền Bắc',
        emails: ['PTKD-MB@vpbank.com.vn'],
        scopeOrNote: 'Hỗ trợ trực tiếp ĐVKD khối Chi nhánh miền Bắc.',
      },
      {
        id: 'CON-01-03',
        unitName: 'Kênh CN miền Nam',
        emails: ['PTKD-MN@vpbank.com.vn'],
        scopeOrNote: 'Hỗ trợ trực tiếp ĐVKD khối Chi nhánh miền Nam.',
      },
      {
        id: 'CON-01-04',
        unitName: 'Hỗ trợ chung KPI/Truyền thông ĐVKD',
        emails: ['Kinhdoanhccpl@vpbank.com.vn'],
        scopeOrNote: 'Đầu mối hỗ trợ chung về KPI và truyền thông ĐVKD.',
      },
    ],
  },
  {
    groupId: 'CON-02',
    orderNumber: 2,
    title: '2| Trung tâm giải pháp tín dụng tín chấp và thẻ CCPL',
    shortTitle: 'TT Giải pháp TD & Thẻ CCPL',
    subtitle: 'Đầu mối chuyên sâu chính sách tín dụng UPL/OD và tính năng, ưu đãi, vận hành danh mục thẻ CCPL.',
    sourceRef: 'OneNote UPL-HHBPolicy – Mục 8.2',
    filterKey: 'product',
    relatedOwnerIds: ['OWN-01', 'OWN-02', 'OWN-03', 'OWN-05'],
    relatedProduct: 'UPL',
    relatedFaqCategories: ['Sản phẩm / Chính sách'],
    suggestedSearchQuery: 'chính sách',
    importantNotices: [
      'Với chính sách tín dụng UPL RB, UPL HH hoặc Thấu chi, ĐVKD chỉ chuyển lên Trung tâm khi BDM không xử lý được.',
    ],
    items: [
      {
        id: 'CON-02-01',
        unitName: 'Phòng UPL – Team UPL RB',
        emails: ['Tindungcanhantinchap@vpbank.com.vn'],
        scopeOrNote: 'Giải đáp chính sách tín dụng Kênh RB mà BDM không xử lý được.',
      },
      {
        id: 'CON-02-02',
        unitName: 'Phòng UPL – Team UPL HH',
        emails: ['Productfeedback_hb@vpbank.com.vn'],
        scopeOrNote: 'Giải đáp chính sách tín dụng Kênh HH mà BDM không xử lý được.',
      },
      {
        id: 'CON-02-03',
        unitName: 'Phòng UPL – Team OD',
        emails: ['Thauchitinchap@vpbank.com.vn'],
        scopeOrNote: 'Giải đáp chính sách tín dụng Sản phẩm thấu chi mà BDM không xử lý được.',
      },
      {
        id: 'CON-02-04',
        unitName: 'Phòng SP thẻ',
        emails: ['Card_product@vpbank.com.vn'],
        scopeOrNote: 'Các vấn đề về tính năng thẻ, chương trình ưu đãi khi mở mới thẻ, thẻ phụ, phí thường niên.',
      },
      {
        id: 'CON-02-05',
        unitName: 'Phòng QL DM thẻ',
        emails: ['Card_port@vpbank.com.vn'],
        scopeOrNote:
          'Các vấn đề phát hành lại thẻ, kích hoạt thẻ, các chương trình chi tiêu ưu đãi qua đối tác, trả góp (EMI), tăng hạn mức tự động thẻ.',
      },
    ],
  },
  {
    groupId: 'CON-03',
    orderNumber: 3,
    title: '3| CX/DBS/NEO (hủy hồ sơ pending)',
    shortTitle: 'CX/DBS/NEO (Hủy Pending)',
    subtitle: 'Quy trình và đầu mối cancel hồ sơ bị trùng hoặc pending ở các luồng E2E.',
    sourceRef: 'OneNote UPL-HHBPolicy – Mục 8.3',
    filterKey: 'cancel',
    relatedOwnerIds: ['OWN-04', 'OWN-08'],
    relatedProduct: 'JarvisX/IT',
    relatedFaqCategories: ['LOS / Giải ngân', 'KYC / eKYC'],
    suggestedSearchQuery: 'hủy',
    importantNotices: [
      'Riêng luồng sale: sale chủ động hủy hồ sơ hoặc đợi hệ thống tự cancel sau 7 ngày.',
      'Liên hệ đúng đầu mối hỗ trợ tương ứng với từng luồng E2E.',
      'DBS-lending hỗ trợ cancel với các hồ sơ xác định lỗi hệ thống trên IL CC, NEO CC, NEO OD, EKYC BUNDLE CC.',
    ],
    items: [
      {
        id: 'CON-03-01',
        unitName: 'DBS-lending',
        emails: ['dbs-lending@vpbank.com.vn'],
        scopeOrNote:
          'Hỗ trợ cancel với các hồ sơ xác định lỗi hệ thống trên IL CC, NEO CC, NEO OD, EKYC BUNDLE CC.',
      },
    ],
    extraFlows: [
      { flow: 'PARTNER IL CC', handler: 'phuongptm9' },
      { flow: 'PARTNER UPL MOMO', handler: 'khanhlh9' },
      { flow: 'PARTNER UPL MOMEE', handler: 'dinhnv7' },
      { flow: 'HHB IL', handler: 'phuongptm9' },
      { flow: 'Jarvis Sale', handler: 'Sale chủ động hủy hồ sơ hoặc đợi hệ thống tự cancel sau 7 ngày' },
    ],
  },
  {
    groupId: 'CON-04',
    orderNumber: 4,
    title: '4| Các ĐV vận hành CPC UW',
    shortTitle: 'CPC UW / Fraud / Thực địa',
    subtitle: 'Đầu mối thẩm định CPC UW, kiểm soát gian lận bước Phone và điều phối hồ sơ thực địa (Field).',
    sourceRef: 'OneNote UPL-HHBPolicy – Mục 8.4',
    filterKey: 'cpc',
    relatedOwnerIds: ['OWN-02', 'OWN-07'],
    relatedProduct: 'UPL',
    relatedFaqCategories: ['CPC / Thẩm định'],
    suggestedSearchQuery: 'CPC',
    importantNotices: [
      'Khi gửi mail tới CPC UW để hỏi quan điểm phê duyệt: bắt buộc cung cấp mã hồ sơ LOS, nội dung concern và cc Trưởng ĐVKD vào luồng mail.',
    ],
    items: [
      {
        id: 'CON-04-01',
        unitName: 'CPC UW',
        emails: ['tinchap-cpcuw@vpbank.com.vn'],
        scopeOrNote:
          'Với các trường hợp ĐVKD cần liên hệ trực tiếp với CPC để hỏi rõ thông tin, quan điểm phê duyệt: cung cấp mã hồ sơ LOS, nội dung concern, cc Trưởng ĐVKD vào luồng mail.',
      },
      {
        id: 'CON-04-02',
        unitName: 'FraudControl',
        emails: ['fraudcontrol@vpb.onmicrosoft.com'],
        scopeOrNote: 'Hồ sơ bị pending ở bước Phone.',
      },
      {
        id: 'CON-04-03',
        unitName: 'Field – Miền Bắc',
        emails: ['adminfo-mb@vpbank.com.vn'],
        scopeOrNote: 'ĐVKD liên hệ đầu mối Thực địa để trao đổi về hồ sơ.',
      },
      {
        id: 'CON-04-04',
        unitName: 'Field – Miền Nam',
        emails: ['adminfo-mn@vpbank.com.vn'],
        scopeOrNote: 'ĐVKD liên hệ đầu mối Thực địa để trao đổi về hồ sơ.',
      },
    ],
  },
  {
    groupId: 'CON-05',
    orderNumber: 5,
    title: '5| ITSM',
    shortTitle: 'ITSM (Lỗi Jarvis X)',
    subtitle: 'Cổng ghi nhận ticket lỗi kỹ thuật hệ thống Jarvis X không rõ nguyên nhân.',
    sourceRef: 'OneNote UPL-HHBPolicy – Mục 8.5',
    filterKey: 'itsm',
    relatedOwnerIds: ['OWN-04', 'OWN-06'],
    relatedProduct: 'JarvisX/IT',
    relatedFaqCategories: ['IT', 'Cập nhật hệ thống'],
    suggestedSearchQuery: 'lỗi',
    importantNotices: [
      'Cần cung cấp đầy đủ: mã hồ sơ trên Jarvis X, màn hình chụp lỗi và thông tin thắc mắc khi tạo ticket trên ITSM.',
    ],
    items: [
      {
        id: 'CON-05-01',
        unitName: 'Cổng hỗ trợ ITSM VPBank',
        portalUrl: 'https://itsm.vpbank.com.vn/support/home',
        scopeOrNote:
          'Khi nào dùng: hồ sơ ĐV thao tác trên Jarvis X bị lỗi, không rõ nguyên nhân. Cần cung cấp: mã hồ sơ trên Jarvis X, màn hình chụp, thông tin thắc mắc; tạo ticket trên ITSM.',
      },
    ],
  },
  {
    groupId: 'CON-06',
    orderNumber: 6,
    title: '6| TRUNG TÂM THẺ',
    shortTitle: 'Trung tâm Thẻ & SLA',
    subtitle: 'Tổng đài, email hỗ trợ thẻ, kênh Chatbot EzPolicy, quy tắc tra soát CRM và tài liệu SLA.',
    sourceRef: 'OneNote UPL-HHBPolicy – Mục 8.6',
    filterKey: 'card-center',
    relatedOwnerIds: ['OWN-01', 'OWN-08'],
    relatedProduct: 'CC',
    relatedFaqCategories: ['LOS / Giải ngân', 'Nhập liệu hồ sơ', 'Sản phẩm / Chính sách'],
    suggestedSearchQuery: 'thẻ',
    importantNotices: [
      'Các đơn vị có thể tra cứu thông tin qua Chatbot Dịch vụ Thẻ trên kênh EzPolicy (https://ezpolicy.vpbank.com.vn).',
      'Riêng yêu cầu tra soát giao dịch thẻ / chuyển khoản nhanh LNH 24/7 hiện tại KHÔNG tiếp nhận qua dichvuthe@vpbank.com.vn; đơn vị vui lòng lập ticket tra soát trên hệ thống CRM theo quy trình và liên hệ user tiếp nhận ticket trên CRM.',
      'Danh sách người phụ trách nghiệp vụ trực tiếp chưa có trong nội dung nguồn cung cấp; trường hợp cần gấp liên hệ tổng đài Hỗ trợ thẻ.',
    ],
    items: [
      {
        id: 'CON-06-01',
        unitName: 'Trung tâm Thẻ – Hỗ trợ thẻ VPBank',
        emails: ['dichvuthe@vpbank.com.vn'],
        phones: ['(024) 3938 5111', '(024) 7300 0000 (số máy lẻ 904)'],
        portalUrl: 'https://ezpolicy.vpbank.com.vn',
        scopeOrNote:
          'Trường hợp cần gấp, vui lòng liên hệ tổng đài Hỗ trợ thẻ (024) 3938 5111 – (024) 7300 0000 (máy lẻ 904) hoặc tra cứu qua Chatbot Dịch vụ Thẻ trên EzPolicy.',
        slaLinks: [
          {
            label: 'SLA Phòng Thanh toán đối soát thẻ (eOffice)',
            url: 'https://eoffice.vpbank.com.vn/eprocess/ProcessForm.aspx?ID=bf68a22d%2D8d72%2D4b9e%2D8fb1%2Da0379f2894ad%2Epdf',
          },
          {
            label: 'SLA Phòng Quản lý rủi ro thẻ (eOffice)',
            url: 'https://eoffice.vpbank.com.vn/eprocess/ProcessForm.aspx?ID=6428340c%2D9ea6%2D4d6c%2Db32f%2D7d46f2b38dd2%2EPDF',
          },
          {
            label: 'SLA Phòng Hạ tầng thẻ (eOffice)',
            url: 'https://eoffice.vpbank.com.vn/eprocess/ProcessForm.aspx?ID=6c2572fa%2D6d37%2D4e84%2D87b5%2D46cfd69d0461%2Epdf',
          },
        ],
      },
    ],
  },
];
