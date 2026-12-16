import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  FileCheck2,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import { FaqConfirmBadge, IncidentStatusBadge, formatDate, formatDateTime } from './StatusBadge';
import type { FaqRecord, IncidentRecord, ProductCode, SearchResultItem } from '../../shared/types';

interface HomeData {
  recentFaqs: FaqRecord[];
  activeIncidents: (IncidentRecord & { affectedUnitCount: number })[];
  popularSearches: string[];
}

interface HomeAndSearchProps {
  mode: 'home' | 'search';
  initialQuery: string;
  initialProduct: string;
  onNavigateSearch: (q: string, product: string) => void;
  onOpenFaq: (faqId: string) => void;
  onGoGuided: (prefillQuery?: string, product?: ProductCode) => void;
  onGoIncidents: () => void;
}

const PRODUCT_FILTERS: { id: string; label: string }[] = [
  { id: 'ALL', label: 'Tất cả nghiệp vụ ĐVKD' },
  { id: 'CC', label: 'Thẻ tín dụng (CC)' },
  { id: 'UPL', label: 'Vay tín chấp (UPL)' },
  { id: 'OD', label: 'Thấu chi (OD)' },
  { id: 'JarvisX/IT', label: 'JarvisX / IT' },
];

export function HomeAndSearch({
  mode,
  initialQuery,
  initialProduct,
  onNavigateSearch,
  onOpenFaq,
  onGoGuided,
  onGoIncidents,
}: HomeAndSearchProps) {
  const [query, setQuery] = useState(initialQuery);
  const [product, setProduct] = useState(initialProduct || 'ALL');
  const [confirmFilter, setConfirmFilter] = useState('ALL');
  const [onlyEffective, setOnlyEffective] = useState(false);

  const [homeData, setHomeData] = useState<HomeData | null>(null);
  const [loadingHome, setLoadingHome] = useState(false);

  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [isLowConfidence, setIsLowConfidence] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [expandedAll, setExpandedAll] = useState(false);

  useEffect(() => {
    setQuery(initialQuery);
    setProduct(initialProduct || 'ALL');
  }, [initialQuery, initialProduct]);

  useEffect(() => {
    if (mode === 'home') {
      setLoadingHome(true);
      apiFetch<HomeData>('/api/home')
        .then((d) => setHomeData(d))
        .catch(() => {})
        .finally(() => setLoadingHome(false));
    }
  }, [mode]);

  useEffect(() => {
    if (mode !== 'search') return;
    setLoadingSearch(true);
    setSearchError('');
    setExpandedAll(false);
    const params = new URLSearchParams({
      q: initialQuery,
      product: initialProduct || 'ALL',
      confirmStatus: confirmFilter,
      onlyEffective: onlyEffective ? '1' : '0',
      log: initialQuery.trim() ? '1' : '0',
    });
    apiFetch<{ results: SearchResultItem[]; isLowConfidence: boolean }>(`/api/faqs/search?${params.toString()}`)
      .then((res) => {
        setResults(res.results);
        setIsLowConfidence(res.isLowConfidence);
      })
      .catch((err) => {
        setSearchError(err instanceof Error ? err.message : 'Không thể tìm kiếm tri thức.');
      })
      .finally(() => setLoadingSearch(false));
  }, [mode, initialQuery, initialProduct, confirmFilter, onlyEffective]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    onNavigateSearch(query.trim(), product);
  }

  if (mode === 'home') {
    return (
      <div className="space-y-8">
        {/* Hero Search Section */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-10">
          <div className="max-w-3xl">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 text-balance md:text-3xl">
              Tìm kiếm hướng dẫn nghiệp vụ đã được xác nhận trước khi liên hệ Hội sở
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-base">
              Tra cứu theo câu hỏi, mã lỗi hệ thống, từ khóa hoặc bước nghiệp vụ. Mọi câu trả lời đều hiển thị rõ trạng thái xác nhận, nguồn ban hành và thời hạn hiệu lực.
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="mt-6">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Nhập vấn đề, mã lỗi hoặc bước nghiệp vụ bạn đang gặp…"
                  aria-label="Tìm kiếm hướng dẫn nghiệp vụ"
                  className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
              >
                <Search className="h-4 w-4" />
                Tra cứu ngay
              </button>
            </div>
          </form>

          {/* Product Quick Filters */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {PRODUCT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setProduct(f.id);
                  onNavigateSearch(query.trim(), f.id);
                }}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  product === f.id
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Popular Searches & Direct Escalation CTA */}
          <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
              <span className="font-medium text-slate-700">Tìm kiếm phổ biến:</span>
              {(homeData?.popularSearches || ['ERR-CC-403', 'JX-504', 'ERR-UPL-902', 'ERR-OD-205']).map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => onNavigateSearch(term, 'ALL')}
                  className="font-mono text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
                >
                  {term}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onGoGuided(query.trim(), product !== 'ALL' ? (product as ProductCode) : undefined)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Compass className="h-4 w-4 text-teal-700" />
              Tôi chưa tìm thấy câu trả lời
            </button>
          </div>
        </section>

        {/* Active Confirmed Incidents Strip */}
        {homeData && homeData.activeIncidents.length > 0 && (
          <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0" />
                <div>
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Sự cố diện rộng đang được Hội sở xác nhận ({homeData.activeIncidents.length})
                  </h2>
                  <p className="text-xs text-slate-600">
                    Kiểm tra sự cố hiện hành trước khi gửi yêu cầu trùng lặp.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onGoIncidents}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-900 hover:underline whitespace-nowrap shrink-0"
              >
                Mở Trung tâm Sự cố
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-4 divide-y divide-amber-200/70 rounded-lg border border-amber-200 bg-white">
              {homeData.activeIncidents.map((inc) => (
                <div key={inc.incidentId} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-800">{inc.incidentId}</span>
                      <IncidentStatusBadge status={inc.status} />
                      <span className="text-xs text-slate-500 tabular-nums">
                        {inc.product} · {inc.affectedUnitCount} ĐVKD bị ảnh hưởng · Cập nhật {formatDateTime(inc.nextUpdateAt)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-900">{inc.title}</p>
                    <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">{inc.publicMessage}</p>
                  </div>
                  <button
                    type="button"
                    onClick={onGoIncidents}
                    className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    Xem chi tiết & Theo dõi
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recently Updated Verified Knowledge */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Tri thức nghiệp vụ mới cập nhật & còn hiệu lực
              </h2>
              <p className="text-xs text-slate-500">
                Chỉ hiển thị các hướng dẫn đã được xác nhận và đang trong kỳ hiệu lực
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSearch('', 'ALL')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:underline whitespace-nowrap shrink-0"
            >
              Xem toàn bộ kho tri thức
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {loadingHome ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-36 animate-pulse rounded-xl border border-slate-200 bg-white p-5" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {(homeData?.recentFaqs || []).map((faq) => (
                <button
                  key={faq.faqId}
                  type="button"
                  onClick={() => onOpenFaq(faq.faqId)}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-600/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-slate-500">
                        {faq.faqId} · {faq.product} · {faq.processStep}
                      </span>
                      <FaqConfirmBadge status={faq.confirmStatus} isEffectiveNow={true} />
                    </div>
                    <h3 className="mt-2 font-display text-sm font-semibold text-slate-900 group-hover:text-emerald-800 line-clamp-2">
                      {faq.question}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">{faq.answer}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <span className="tabular-nums">
                      Phiên bản v{faq.versionCurrent} · Hiệu lực đến {formatDate(faq.validTo)}
                    </span>
                    <span className="font-medium text-emerald-800 group-hover:underline">Xem chi tiết</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  // Screen 2: Search Results
  const visibleResults = expandedAll ? results : results.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Editable Search Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nhập vấn đề, mã lỗi hoặc bước nghiệp vụ bạn đang gặp…"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
          >
            Tìm kiếm
          </button>
        </form>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Bộ lọc:
          </span>
          <select
            value={product}
            onChange={(e) => {
              setProduct(e.target.value);
              onNavigateSearch(query.trim(), e.target.value);
            }}
            aria-label="Lọc theo sản phẩm"
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800"
          >
            {PRODUCT_FILTERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>

          <select
            value={confirmFilter}
            onChange={(e) => setConfirmFilter(e.target.value)}
            aria-label="Lọc theo trạng thái xác nhận"
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800"
          >
            <option value="ALL">Mọi trạng thái xác nhận</option>
            <option value="Confirmed">Đã xác nhận</option>
            <option value="Partially Confirmed">Xác nhận một phần</option>
            <option value="Pending">Đang chờ xác nhận</option>
            <option value="Conflicting">Có xung đột</option>
            <option value="Expired">Đã hết hiệu lực</option>
          </select>

          <label className="inline-flex cursor-pointer items-center gap-2 text-slate-700">
            <input
              type="checkbox"
              checked={onlyEffective}
              onChange={(e) => setOnlyEffective(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700"
            />
            Chỉ hiện nội dung đang hiệu lực
          </label>
        </div>
      </div>

      {/* Results Body */}
      {loadingSearch ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-xl border border-slate-200 bg-white p-5" />
          ))}
        </div>
      ) : searchError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">{searchError}</div>
      ) : results.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <BookOpen className="mx-auto h-9 w-9 text-slate-400" />
          <h2 className="mt-3 font-display text-base font-semibold text-slate-900">
            Chưa tìm thấy hướng dẫn đã được xác nhận. Hãy bổ sung thông tin để hệ thống xác định đúng đầu mối.
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-slate-600">
            Lưu ý: Không tìm thấy kết quả không đồng nghĩa vấn đề này chưa từng phát sinh. Vui lòng sử dụng Hỗ trợ theo tình huống để phân loại và định tuyến chính xác đến 1 trong 8 đầu mối Hội sở.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => onGoGuided(query.trim(), product !== 'ALL' ? (product as ProductCode) : undefined)}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
            >
              <Compass className="h-4 w-4" />
              Phân loại tình huống & Xác định đầu mối
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="tabular-nums">
              Tìm thấy <strong className="text-slate-900">{results.length}</strong> hướng dẫn liên quan
              {!expandedAll && results.length > 3 && ' (hiển thị 3 gợi ý phù hợp nhất)'}
            </span>
            {isLowConfidence && (
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <AlertTriangle className="h-3.5 w-3.5" />
                Độ khớp còn thấp — hãy kiểm tra kỹ hoặc chuyển sang Hỗ trợ theo tình huống
              </span>
            )}
          </div>

          <div className="space-y-3">
            {visibleResults.map(({ faq, matchedReasons, isEffectiveNow }) => (
              <div
                key={faq.faqId}
                className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-600/50"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-medium text-slate-700">{faq.faqId}</span>
                      <span aria-hidden="true">·</span>
                      <span>{faq.product}</span>
                      <span aria-hidden="true">·</span>
                      <span>{faq.processStep}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">v{faq.versionCurrent}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Hiệu lực: {formatDate(faq.validFrom)} – {formatDate(faq.validTo)}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                      <button
                        type="button"
                        onClick={() => onOpenFaq(faq.faqId)}
                        className="text-left hover:text-emerald-800 hover:underline"
                      >
                        {faq.question}
                      </button>
                    </h3>
                  </div>
                  <FaqConfirmBadge status={faq.confirmStatus} isEffectiveNow={isEffectiveNow} />
                </div>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">{faq.answer}</p>

                <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <FileCheck2 className="h-3.5 w-3.5 text-teal-700 shrink-0" />
                    <span>Lý do khớp: {matchedReasons.join(' · ')}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenFaq(faq.faqId)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:underline whitespace-nowrap shrink-0"
                  >
                    Đọc hướng dẫn & nguồn xác nhận
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {results.length > 3 && (
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setExpandedAll((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
              >
                {expandedAll ? (
                  <>
                    <ChevronUp className="h-4 w-4" /> Thu gọn còn 3 kết quả hàng đầu
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" /> Xem thêm {results.length - 3} kết quả khác
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onGoGuided(query.trim(), product !== 'ALL' ? (product as ProductCode) : undefined)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-800 hover:underline"
              >
                Chưa đúng vấn đề? Chuyển Hỗ trợ theo tình huống
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
