import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  GitBranch,
  GraduationCap,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  Workflow,
} from 'lucide-react';
import type { RequestPrefill } from './GuidedAndCreateRequest';

interface JarvisXGuideViewProps {
  onOpenKnowledgeSearch: (query: string, product: string, category?: string) => void;
  onGoContacts: () => void;
  onGoGuided: (prefill: RequestPrefill) => void;
}

type GuideTab = 'onboarding' | 'flowchart' | 'manual';

const FLOWCHART_URL = '/assets/aistudio/Luu_Do_Quy_Trinh_JarvisX_Chi_Tiet_VPBank_170251de.html';
const MANUAL_URL = '/assets/aistudio/Sales_Manual_JarvisX_Full_VPBank_bf42cc46.html';

const FOUR_PHASES = [
  {
    phase: 'Giai đoạn 1',
    steps: 'Bước 0 – 4',
    title: 'Đăng nhập, Khởi tạo Lead & Universal Round 1',
    summary:
      'Truy cập Desktop/Mobile (bỏ đuôi @vpbank.com.vn), nhập Workform 1.1 & 1.2, khách hàng ký xác nhận ý chí (Consent OTP/SMS) để hệ thống tự đẩy Round 1 kiểm tra CIC & rule cơ bản.',
    checkpoints: [
      'Desktop nhấn F5 tại Danh sách Lead để mở Pop-up các App tách ra từ Lead; Mobile vào Quản lý hồ sơ → Tab Kiểm tra R1.',
      'Đạt R1 & Có HM PDT → rẽ Bước 5; Đạt R1 & Không có HM PDT → đi thẳng Bước 6 (WF 2.1).',
    ],
    faqCategory: 'KYC / eKYC',
    faqQuery: 'Lead',
  },
  {
    phase: 'Giai đoạn 2',
    steps: 'Bước 5 – 9',
    title: 'Hạn mức Phê duyệt trước (PDT), Chính sách & LOS Round 2',
    summary:
      'Ghi nhận nhu cầu PDT (Bước 5), nhập thông tin công việc & chọn chính sách bán (WF 2.1/2.2), gửi hệ thống LOS chấm điểm và đề xuất hạn mức ở Round 2.',
    checkpoints: [
      'Việc chọn hay bỏ qua PDT tại Bước 5 chỉ là ghi nhận ban đầu — tại Bước 7 CBBH vẫn chọn lại được mọi chính sách thỏa mãn.',
      'Đạt Round 2 & KH đồng ý Hạn mức → chuyển Queue Thẩm định hạn mức → Hoàn thiện hồ sơ (Bước 10).',
    ],
    faqCategory: 'Nhập liệu hồ sơ',
    faqQuery: 'chính sách',
  },
  {
    phase: 'Giai đoạn 3',
    steps: 'Bước 10 – 12',
    title: 'Hoàn thiện WF 3.1/3.2, PKYC, CBQL Duyệt & LOS Round 3',
    summary:
      'Chọn hạn mức, loại thẻ/thiết kế thẻ (WF 3.1), bổ sung chứng từ & chụp PKYC 3 bước (WF 3.2), trình CBQL kiểm tra trước khi đẩy lên LOS Round 3.',
    checkpoints: [
      'CBQL Return từ Bước 11 → quay về Bước 10 (WF 3.1/3.2) để sửa rồi trình lại CBQL.',
      'CO Return từ Bước 12 → quay về Bước 10.2 (WF 3.2) để CBBH sửa và nộp thẳng lên LOS Round 3.',
    ],
    faqCategory: 'CPC / Thẩm định',
    faqQuery: 'return',
  },
  {
    phase: 'Giai đoạn 4',
    steps: 'Bước 13 – 15',
    title: 'Xác nhận song song, Check điều kiện KSSV & Giải ngân',
    summary:
      'Cấp CBQL đã duyệt ở Bước 11 và Khách hàng cùng thực hiện xác nhận sau phê duyệt (song song hoặc nối tiếp), hệ thống kiểm tra điều kiện trước giải ngân và phát hành thẻ / giải ngân tự động.',
    checkpoints: [
      'Cấp nào duyệt ở Bước 11 → chính cấp đó tích lọc "Hồ sơ cần xác nhận" để xác nhận ở Bước 13.1.',
      'Hệ thống kiểm tra chế tài KSSV và trạng thái đóng LOS tại Bước 14 trước khi chạy Bước 15.',
    ],
    faqCategory: 'LOS / Giải ngân',
    faqQuery: 'giải ngân',
  },
];

const NEW_SALE_RULES = [
  {
    title: '1. Quy tắc đăng nhập JarvisX (Desktop & Mobile)',
    detail:
      'Đăng nhập bằng User AD VPBank KHÔNG kèm đuôi @vpbank.com.vn (VD: anhnt1). Khi truy cập Desktop từ ngoài mạng nội bộ cần bật VPN (jarvissale.vpbank.com.vn).',
    actionLabel: 'Xem FAQ nhóm IT',
    category: 'IT',
    query: 'đăng nhập',
  },
  {
    title: '2. Ứng xử kết quả PKYC tại 3 mốc OCR',
    detail:
      'Mốc 1 (Khớp toàn bộ), Mốc 2 (Lệch nhẹ < 3 trường Họ tên / Số GTTT / Ngày sinh) hệ thống vẫn cho đi tiếp và lưu vết đối chiếu. Chỉ khi lệch cả 3 trường mới bắt buộc chụp lại giấy tờ.',
    actionLabel: 'Xem FAQ KYC / eKYC',
    category: 'KYC / eKYC',
    query: 'PKYC',
  },
  {
    title: '3. Sao chép thông tin khách hàng (giới hạn 30 ngày)',
    detail:
      'Chỉ dùng tính năng Sao chép khách hàng khi hồ sơ gốc phát sinh App trong vòng 30 ngày gần nhất; quá 30 ngày phải khởi tạo Lead mới từ đầu.',
    actionLabel: 'Xem FAQ Nhập liệu',
    category: 'Nhập liệu hồ sơ',
    query: 'sao chép',
  },
  {
    title: '4. Hủy hồ sơ Pending & Khi gặp lỗi hệ thống',
    detail:
      'Trên Jarvis Sale, CBBH chủ động hủy hồ sơ hoặc đợi hệ thống tự cancel sau 7 ngày. Nếu gặp lỗi không rõ nguyên nhân, chụp ảnh màn hình + ghi mã HS Jarvis X gửi ITSM.',
    actionLabel: 'Tra cứu đầu mối ITSM / DBS',
    isContactAction: true,
    category: 'IT',
    query: 'ITSM',
  },
];

export function JarvisXGuideView({
  onOpenKnowledgeSearch,
  onGoContacts,
  onGoGuided,
}: JarvisXGuideViewProps) {
  const [activeTab, setActiveTab] = useState<GuideTab>('onboarding');

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-emerald-800">
              VPBank Jarvis Sales Instant Lending (JV Sales IL / JarvisX) · Tài liệu chuẩn cho ĐVKD
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
              Lưu đồ Quy trình JarvisX & Hướng dẫn dành cho Sale mới
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Tổng hợp lộ trình 4 giai đoạn – 15 bước thực hành, sơ đồ luồng tương tác 21 nút quyết định và toàn bộ Sổ tay Sales Manual 19 mục kèm ảnh minh họa Desktop/Mobile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onGoContacts}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              <PhoneCall className="h-4 w-4 text-emerald-700" />
              Danh bạ Liên hệ
            </button>
            <button
              type="button"
              onClick={() => onOpenKnowledgeSearch('', 'JarvisX/IT', 'ALL')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap"
            >
              <BookOpen className="h-4 w-4" />
              Kho FAQ JarvisX
            </button>
          </div>
        </div>

        {/* Segmented Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'onboarding'}
            onClick={() => setActiveTab('onboarding')}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'onboarding'
                ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            Lộ trình & Quy tắc cho Sale mới
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'flowchart'}
            onClick={() => setActiveTab('flowchart')}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'flowchart'
                ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Workflow className="h-4 w-4" />
            Lưu đồ tương tác JarvisX (21 nút · 15 bước)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'manual'}
            onClick={() => setActiveTab('manual')}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'manual'
                ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Smartphone className="h-4 w-4" />
            Sổ tay Sales Manual (19 mục · 59 ảnh)
          </button>
        </div>
      </section>

      {/* Tab 1: New Sales Onboarding Overview + Cross-links */}
      {activeTab === 'onboarding' && (
        <div className="space-y-6">
          {/* Quick Action Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <button
              type="button"
              onClick={() => setActiveTab('flowchart')}
              className="group flex items-start justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-600/60"
            >
              <div className="space-y-1.5 pr-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <GitBranch className="h-4 w-4" />
                  Sơ đồ tương tác & Nhánh rẽ Return
                </p>
                <h2 className="font-display text-base font-bold text-slate-900 group-hover:text-emerald-800">
                  Mở Lưu đồ chi tiết JarvisX (Bước 0 → 15)
                </h2>
                <p className="text-xs leading-relaxed text-slate-600">
                  Bấm trực tiếp từng nút trên lưu đồ React Flow để xem đầu vào, thao tác của Sales/CBQL/KH và nhánh rẽ Đạt / Dừng / CBQL Return / CO Return.
                </p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700" />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('manual')}
              className="group flex items-start justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-600/60"
            >
              <div className="space-y-1.5 pr-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <Smartphone className="h-4 w-4" />
                  Hướng dẫn màn hình Desktop & Mobile
                </p>
                <h2 className="font-display text-base font-bold text-slate-900 group-hover:text-emerald-800">
                  Mở Sổ tay Sales Manual (19 mục · 59 ảnh)
                </h2>
                <p className="text-xs leading-relaxed text-slate-600">
                  Xem giao diện thật trên JV Sales IL, bảng Queue lọc hồ sơ theo từng bước và hướng dẫn PKYC, sao chép KH, phát hành thẻ ảo.
                </p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700" />
            </button>
          </div>

          {/* 4-Stage Roadmap */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Lộ trình 4 giai đoạn xử lý hồ sơ trên JarvisX
                </h2>
                <p className="text-xs text-slate-500">
                  Mỗi giai đoạn gắn liền với nhóm câu hỏi FAQ tương ứng trong hệ thống tri thức OneSupport
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                4 vai trò · 7 chốt chặn · 15 bước
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {FOUR_PHASES.map((p) => (
                <div
                  key={p.phase}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-emerald-800">
                        {p.phase} · {p.steps}
                      </span>
                      <span className="text-slate-500">{p.faqCategory}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{p.summary}</p>
                    <ul className="mt-3 space-y-1.5 border-t border-slate-200/80 pt-3">
                      {p.checkpoints.map((cp) => (
                        <li key={cp} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                          <span>{cp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3">
                    <button
                      type="button"
                      onClick={() => onOpenKnowledgeSearch('', 'ALL', p.faqCategory)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Tra cứu FAQ nhóm {p.faqCategory}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('flowchart')}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 hover:underline"
                    >
                      Xem trên Lưu đồ →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4 Golden Rules for New Sales */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0" />
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  4 nguyên tắc Sale mới cần nắm vững ngày đầu tác nghiệp
                </h2>
                <p className="text-xs text-slate-500">
                  Giảm thiểu lỗi thao tác, tránh pending hồ sơ và gửi hỗ trợ đúng đầu mối ngay lần đầu
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {NEW_SALE_RULES.map((rule) => (
                <div
                  key={rule.title}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4"
                >
                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      {rule.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{rule.detail}</p>
                  </div>
                  <div className="mt-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        rule.isContactAction
                          ? onGoContacts()
                          : onOpenKnowledgeSearch(rule.query, 'ALL', rule.category)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:underline"
                    >
                      <span>{rule.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Escalation CTA */}
            <div className="mt-5 flex flex-col gap-3 rounded-lg border border-amber-200 bg-amber-50/60 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5 text-xs text-amber-950">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold">
                    Gặp lỗi không có trong tài liệu hoặc cần hỗ trợ xử lý hồ sơ thực tế?
                  </p>
                  <p className="mt-0.5 text-amber-900">
                    Sử dụng Hỗ trợ tình huống để định tuyến đúng đầu mối Hội sở, hoặc mở Danh bạ Liên hệ (BDM / CPC UW / DBS / ITSM).
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onGoContacts}
                  className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-950 hover:bg-amber-100 whitespace-nowrap"
                >
                  Xem Danh bạ Đầu mối
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onGoGuided({
                      product: 'JarvisX/IT',
                      processStep: 'Vận hành hệ thống',
                      title: 'Hỗ trợ thao tác quy trình JarvisX',
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap"
                >
                  <Compass className="h-3.5 w-3.5" />
                  Định tuyến hỗ trợ
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Interactive Flowchart HTML Embed */}
      {activeTab === 'flowchart' && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
            <div className="text-slate-600">
              <strong className="text-slate-900">Lưu đồ tương tác JarvisX:</strong> Nhấp vào từng nút trên sơ đồ để xem chi tiết đầu vào/đầu ra và nhánh Return.
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenKnowledgeSearch('', 'ALL', 'CPC / Thẩm định')}
                className="font-medium text-emerald-800 hover:underline"
              >
                FAQ CPC / Return
              </button>
              <a
                href={FLOWCHART_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 font-medium text-slate-800 hover:bg-slate-100 whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Mở tab toàn màn hình
              </a>
            </div>
          </div>

          <iframe
            src={FLOWCHART_URL}
            title="Lưu đồ quy trình chi tiết JarvisX VPBank"
            className="h-[820px] w-full rounded-xl border border-slate-200 bg-white"
          />
        </section>
      )}

      {/* Tab 3: Full Sales Manual HTML Embed */}
      {activeTab === 'manual' && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
            <div className="text-slate-600">
              <strong className="text-slate-900">Sổ tay Sales Manual JV Sales IL:</strong> Hỗ trợ chuyển đổi chế độ Desktop/Mobile, lọc Queue theo bước và phóng to ảnh minh họa.
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenKnowledgeSearch('', 'ALL', 'Nhập liệu hồ sơ')}
                className="font-medium text-emerald-800 hover:underline"
              >
                FAQ Nhập liệu hồ sơ
              </button>
              <a
                href={MANUAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 font-medium text-slate-800 hover:bg-slate-100 whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Mở tab toàn màn hình
              </a>
            </div>
          </div>

          <iframe
            src={MANUAL_URL}
            title="Sổ tay hướng dẫn sử dụng JarvisX cho Sale mới VPBank"
            className="h-[820px] w-full rounded-xl border border-slate-200 bg-white"
          />
        </section>
      )}
    </div>
  );
}
