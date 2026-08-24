"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { useMoaInvite } from "./useMoaInvite";
import { useSiteContent } from "./SiteContentContext";

const ALL_FILTER = "전체";

export function ProductCatalog() {
  const { content } = useSiteContent();
  const { hasInvite, invite } = useMoaInvite();
  const orderedProducts = useMemo(() => {
    const priority = ["오프닝 테이블꽃", "전시 선물", "작가 선물", "갤러리 행사", "조화시공", "격식 선물"];
    return [...content.products].sort((a, b) => {
      const aIndex = priority.indexOf(a.category);
      const bIndex = priority.indexOf(b.category);
      return (aIndex < 0 ? priority.length : aIndex) - (bIndex < 0 ? priority.length : bIndex);
    });
  }, [content.products]);
  const filters = useMemo(() => [ALL_FILTER, ...Array.from(new Set(orderedProducts.map((product) => product.category)))], [orderedProducts]);
  const [active, setActive] = useState(ALL_FILTER);
  const visible = active === ALL_FILTER ? orderedProducts : orderedProducts.filter((product) => product.category === active);

  return (
    <>
      {hasInvite && (
        <section className="moa-context-card" aria-label="MOA 초대장 전시 정보">
          <p className="eyebrow">MOA invitation connected</p>
          <h2>{invite.exhibition ?? "전시 정보가 연결되었습니다."}</h2>
          <p>
            {invite.artist ?? "작가"} · {invite.gallery ?? "갤러리"}
            {invite.date ? ` · ${invite.date}` : ""}
          </p>
          <small>선택한 선물은 연결된 전시 장소와 작가 정보를 기준으로 주문서에 자동 반영됩니다.</small>
        </section>
      )}
      <div className="filter-row" aria-label="상품 카테고리">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter}
            className={`filter ${active === filter ? "active" : ""}`}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="product-grid">
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </>
  );
}
