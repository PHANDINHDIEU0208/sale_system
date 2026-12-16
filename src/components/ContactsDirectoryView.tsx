import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  Search,
  Workflow,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import { FaqConfirmBadge } from './StatusBadge';
import type { EnrichedContactGroup } from '../../shared/types';
import type { RequestPrefill } from './GuidedAndCreateRequest';

interface ContactsPayload {
  groups: EnrichedContactGroup[];
  totalFaqCount: number;
}

interface ContactsDirectoryViewProps {
  onOpenFaq: (faqId: string) => void;
  onOpenKnowledgeSearch: (query: string, product: string, category?: string) => void;
  onGoGuided: (prefill: RequestPrefill) => void;
  onGoJarvisGuide: () => void;
}

const FILTER_TABS: { id: string; label: string }[] = [
  { id: 'ALL', label: 'Tất cả nhóm (6)' },
  { id: 'bdm', label: 'BDM các kênh' },
  { id: 'product', label: 'TD & Thẻ CCPL' },
  { id: 'cancel', label: 'CX/DBS/NEO Hủy Pending' },
  { id: 'cpc', label: 'CPC UW / Fraud / Field' },
  { id: 'itsm', label: 'ITSM Jarvis X' },
  { id: 'card-center', label: 'Trung tâm Thẻ' },
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function ContactsDirectoryView({
  onOpenFaq,
  onOpenKnowledgeSearch,
  onGoGuided,
  onGoJarvisGuide,
}: ContactsDirectoryViewProps) {
  const [data, setData] = useState<ContactsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('ALL');
  const [copiedEmail, setCopiedEmail] = useState<string>('');

  useEffect(() => {
    setLoading(true);
    apiFetch<ContactsPayload>('/api/contacts')
      .then((res) => setData(res))
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được danh bạ liên hệ.'))
      .finally(() => setLoading(false));
  }, []);

  function handleCopy(text: string) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedEmail(text);
    window.setTimeout(() => {
      setCopiedEmail((prev) => (prev === text ? '' : prev));
    }, 1800);
  }

  const filteredGroups = useMemo(() => {
    if (!data) return [];
    const normQ = normalizeText(query.trim());

    return data.groups
      .filter((g) => activeTab === 'ALL' || g.filterKey === activeTab)
      .map((g) => {
        if (!normQ) return g;

        const groupText = normalizeText(
          [
            g.title,
            g.subtitle,
            ...g.importantNotices,
            ...g.relatedFaqCategories,
            ...g.routingOwners.map((o) => `${o.ownerId} ${o.ownerName}`),
          ].join(' '),
        );

        const matchingItems = g.items.filter((item) =>
          normalizeText(
            [
              item.unitName,
              ...(item.emails || []),
              ...(item.phones || []),
              item.portalUrl || '',
              item.scopeOrNote || '',
              ...(item.slaLinks?.map((l) => l.label) || []),
            ].join(' '),
          ).includes(normQ),
        );

        const matchingFlows = (g.extraFlows || []).filter((fl) =>
          normalizeText(`${fl.flow} ${fl.handler}`).includes(normQ),
        );

        if (groupText.includes(normQ)) {
          return g;
        }
        if (matchingItems.length > 0 || matchingFlows.length > 0) {
          return {
            ...g,
            items: matchingItems.length > 0 ? matchingItems : g.items,
            extraFlows:
              matchingFlows.length > 0 ? matchingFlows : matchingItems.length > 0 ? g.extraFlows : [],
          };
        }
        return null;
      })
      .filter((g): g is EnrichedContactGroup => Boolean(g));
  }, [data, query, activeTab]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-36 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />
        <div className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        {error || 'Không tải được dữ liệu thông tin liên hệ.'}
      </div>
    );
  }

  const totalChannels = data.groups.reduce(
    (sum, g) => sum + g.items.length + (g.extraFlows?.length || 0),
    0,
  );

  return (
    <div className="space-y-6">
      {/* Header & Search Control */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-emerald-800">
              OneNote UPL-HHBPolicy · Mục 8 · Kết nối trực tiếp Kho tri thức ({data.totalFaqCount} FAQ)
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
              Danh bạ Đầu mối & Thông tin Liên hệ Hỗ trợ ĐVKD
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Tra cứu đúng email, tổng đài, cổng ITSM / EzPolicy và quy tắc xử lý theo từng luồng. Mỗi nhóm đầu mối được liên kết trực tiếp với các FAQ nghiệp vụ và luồng gửi yêu cầu trên OneSupport.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onGoJarvisGuide}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              <Workflow className="h-4 w-4 text-emerald-700" />
              Lưu đồ & HD JarvisX
            </button>
            <button
              type="button"
              onClick={() => onOpenKnowledgeSearch('', 'ALL', 'ALL')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap"
            >
              <BookOpen className="h-4 w-4" />
              Mở Kho tri thức
            </button>
          </div>
        </div>

        {/* Summary Strip (Hairline grid, tabular numbers) */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
            <p className="text-[11px] text-slate-500">Nhóm đầu mối chuẩn</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
              {data.groups.length}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
            <p className="text-[11px] text-slate-500">Kênh & Luồng hỗ trợ</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
              {totalChannels}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
            <p className="text-[11px] text-slate-500">FAQ đang liên kết</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-emerald-800 tabular-nums">
              {data.totalFaqCount}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
            <p className="text-[11px] text-slate-500">Lưu ý tra soát LNH 24/7</p>
            <p className="mt-0.5 text-xs font-semibold text-slate-900">
              Lập ticket trên CRM
            </p>
          </div>
        </div>

        {/* Search & Filter Tabs */}
        <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo tên đơn vị, email (VD: dbs-lending, tinchap-cpcuw, Card_port), luồng hủy hồ sơ, số tổng đài…"
              aria-label="Tìm kiếm thông tin liên hệ"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Lọc nhóm liên hệ">
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Groups List */}
      {filteredGroups.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <Search className="mx-auto h-8 w-8 text-slate-400" />
          <h2 className="mt-3 font-display text-base font-semibold text-slate-900">
            Không tìm thấy đầu mối phù hợp với từ khóa “{query}”
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Thử xóa bộ lọc hoặc tìm trực tiếp trong Kho tri thức / Hỗ trợ tình huống.
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveTab('ALL');
              }}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
            >
              Hiển thị toàn bộ 6 nhóm
            </button>
            <button
              type="button"
              onClick={() => onOpenKnowledgeSearch(query.trim(), 'ALL', 'ALL')}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800"
            >
              Tìm trong Kho FAQ
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredGroups.map((group) => (
            <section
              key={group.groupId}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              {/* Group Header */}
              <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                      {group.groupId}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{group.sourceRef}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {group.matchedFaqCount} FAQ liên quan
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-slate-900">
                    {group.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-600">{group.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenKnowledgeSearch(
                        '',
                        'ALL',
                        group.relatedFaqCategories[0] || 'ALL',
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-emerald-700" />
                    Xem FAQ nhóm ({group.matchedFaqCount})
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onGoGuided({
                        product: group.relatedProduct,
                        ownerId: group.relatedOwnerIds[0],
                        title: `Cần hỗ trợ liên hệ ${group.shortTitle}`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    Gửi yêu cầu ĐVKD
                  </button>
                </div>
              </div>

              {/* Main Contact Rows */}
              <div className="divide-y divide-slate-100">
                {group.items.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-4 px-5 py-4 lg:grid-cols-12 lg:items-start"
                  >
                    <div className="lg:col-span-4">
                      <p className="font-display text-sm font-semibold text-slate-900">
                        {item.unitName}
                      </p>
                      {item.scopeOrNote && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {item.scopeOrNote}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2 lg:col-span-8">
                      {/* Emails */}
                      {item.emails && item.emails.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2">
                          {item.emails.map((email) => {
                            const isCopied = copiedEmail === email;
                            return (
                              <div
                                key={email}
                                className="inline-flex max-w-full items-center overflow-hidden rounded-md border border-slate-200 bg-slate-50 text-xs"
                              >
                                <a
                                  href={`mailto:${email}`}
                                  className="inline-flex min-w-0 items-center gap-1.5 px-2.5 py-1.5 font-mono font-medium text-emerald-900 hover:bg-emerald-50"
                                >
                                  <Mail className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                                  <span className="break-all">{email}</span>
                                </a>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(email)}
                                  title={`Sao chép ${email}`}
                                  className="border-l border-slate-200 px-2 py-1.5 text-slate-500 hover:bg-white hover:text-slate-900"
                                >
                                  {isCopied ? (
                                    <span className="inline-flex items-center gap-1 font-sans text-[11px] font-medium text-emerald-700">
                                      <Check className="h-3 w-3" />
                                      Đã chép
                                    </span>
                                  ) : (
                                    <Copy className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Phones */}
                      {item.phones && item.phones.length > 0 && (
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700">
                          <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                            <Phone className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                            Tổng đài hỗ trợ:
                          </span>
                          {item.phones.map((phone) => (
                            <span
                              key={phone}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono font-medium text-slate-900 tabular-nums"
                            >
                              {phone}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Portal URL */}
                      {item.portalUrl && (
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={item.portalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-900 hover:bg-emerald-100"
                          >
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                            <span className="min-w-0 break-all">Truy cập cổng: {item.portalUrl}</span>
                          </a>
                        </div>
                      )}

                      {/* SLA Links */}
                      {item.slaLinks && item.slaLinks.length > 0 && (
                        <div className="pt-1">
                          <p className="text-[11px] font-semibold text-slate-500">
                            Tài liệu cam kết SLA (eOffice):
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-2">
                            {item.slaLinks.map((sla) => (
                              <a
                                key={sla.url}
                                href={sla.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-emerald-600 hover:text-emerald-800"
                              >
                                <FileText className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                <span>{sla.label}</span>
                                <ExternalLink className="h-3 w-3 text-slate-400 shrink-0" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Extra Flow Mapping Table (for Group 3 Cancel Pending E2E) */}
              {group.extraFlows && group.extraFlows.length > 0 && (
                <div className="border-t border-slate-200 bg-slate-50/50 px-5 py-4">
                  <h3 className="text-xs font-semibold text-slate-800">
                    Bảng đầu mối Cancel hồ sơ trùng / Pending theo từng luồng E2E
                  </h3>
                  <div className="mt-2.5 overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                          <th className="px-3.5 py-2 font-semibold">Luồng nghiệp vụ</th>
                          <th className="px-3.5 py-2 font-semibold">Đầu mối / Nguyên tắc xử lý</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {group.extraFlows.map((fl) => (
                          <tr key={fl.flow} className="hover:bg-slate-50">
                            <td className="px-3.5 py-2 font-mono font-semibold text-slate-900">
                              {fl.flow}
                            </td>
                            <td className="px-3.5 py-2 text-slate-700">{fl.handler}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Important Notices */}
              {group.importantNotices.length > 0 && (
                <div className="border-t border-amber-200 bg-amber-50/60 px-5 py-3.5">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <ul className="space-y-1 text-xs leading-relaxed text-amber-950">
                      {group.importantNotices.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Knowledge System & OneSupport Owner Connection Footer */}
              <div className="border-t border-slate-200 bg-slate-50/80 px-5 py-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2 lg:max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Kết nối Hệ thống Tri thức & Định tuyến OneSupport:
                      </span>
                      {group.routingOwners.map((owner) => (
                        <span key={owner.ownerId} className="text-slate-700">
                          <span className="font-mono font-semibold text-emerald-800">
                            {owner.ownerId}
                          </span>{' '}
                          ({owner.ownerName})
                        </span>
                      ))}
                    </div>

                    {group.sampleFaqs.length > 0 && (
                      <ul className="space-y-1.5">
                        {group.sampleFaqs.map((faq) => (
                          <li key={faq.faqId} className="flex flex-wrap items-center gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => onOpenFaq(faq.faqId)}
                              className="inline-flex items-center gap-1.5 text-left font-medium text-slate-800 hover:text-emerald-800 hover:underline"
                            >
                              <span className="font-mono text-slate-500">{faq.faqId}</span>
                              <span className="line-clamp-1">{faq.question}</span>
                            </button>
                            <FaqConfirmBadge status={faq.confirmStatus} isEffectiveNow={true} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenKnowledgeSearch(
                        group.suggestedSearchQuery,
                        'ALL',
                        group.relatedFaqCategories[0] || 'ALL',
                      )
                    }
                    className="inline-flex items-center gap-1.5 self-start text-xs font-medium text-emerald-800 hover:underline whitespace-nowrap shrink-0"
                  >
                    Tra cứu toàn bộ FAQ thuộc nhóm {group.relatedFaqCategories.join(', ')}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
