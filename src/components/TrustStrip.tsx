const COUNTRIES = [
  '🇺🇸 Mỹ', '🇪🇺 Schengen', '🇯🇵 Nhật Bản', '🇰🇷 Hàn Quốc', '🇨🇳 Trung Quốc',
  '🇸🇬 Singapore', '🇹🇼 Đài Loan', '🇬🇧 Anh', '🇦🇺 Úc', '🇨🇦 Canada',
  '🇹🇭 Thái Lan', '🇲🇾 Malaysia', '🇮🇩 Indonesia', '🇩🇪 Đức', '🇫🇷 Pháp',
  '🇮🇹 Ý', '🇵🇹 Bồ Đào Nha', '🇦🇪 UAE', '🇮🇳 Ấn Độ', '🇳🇿 New Zealand',
];

export default function TrustStrip() {
  const items = [...COUNTRIES, ...COUNTRIES];

  return (
    <div className="bg-brand-gold-light/30 border-y border-brand-gold/20 py-3 overflow-hidden">
      <div className="flex items-center gap-6 animate-marquee whitespace-nowrap">
        {items.map((country, i) => (
          <span key={i} className="text-sm text-gray-500 font-medium flex-shrink-0">
            {country}
          </span>
        ))}
        <span className="text-sm font-semibold text-brand-accent flex-shrink-0 px-2">
          +44 quốc gia khác
        </span>
      </div>
    </div>
  );
}
