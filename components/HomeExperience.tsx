"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { displayPrice, type Product } from "../lib/products";
import { useSiteContent } from "./SiteContentContext";

const openingSlugs = ["gallery-table-object", "gallery-event-object", "artist-table-bouquet", "gallery-entry-object"];

function ProductTile({ product, featured = false }: { product: Product; featured?: boolean }) {
  return (
    <Link className={`catalog-tile ${featured ? "catalog-tile-featured" : ""}`} href={`/products/${product.slug}`}>
      <div className="catalog-tile-image">
        <img src={product.image} alt={product.name} />
        {product.tag && <span>{product.tag}</span>}
      </div>
      <div className="catalog-tile-copy">
        <small>{product.category}</small>
        <h3>{product.name}</h3>
        <p>{product.summary}</p>
        <strong>{displayPrice(product)}</strong>
      </div>
    </Link>
  );
}

export function HomeExperience() {
  const { content } = useSiteContent();
  const heroStyle = content.heroStyle;
  const heroCssVars = {
    "--hero-title-size": `${heroStyle.titleSize}px`,
    "--hero-title-line-height": heroStyle.titleLineHeight,
    "--hero-body-size": `${heroStyle.bodySize}px`,
    "--hero-body-line-height": heroStyle.bodyLineHeight,
    "--hero-image-height": `${heroStyle.imageHeight}px`,
  } as CSSProperties;
  const openingProducts = openingSlugs
    .map((slug) => content.products.find((product) => product.slug === slug))
    .filter((product): product is Product => Boolean(product));
  const openingSet = new Set(openingProducts.map((product) => product.slug));
  const otherProducts = content.products.filter((product) => !openingSet.has(product.slug));

  return (
    <main className="art-gift chahwa-home">
      <section className="chahwa-hero" style={heroCssVars}>
        <div className="chahwa-hero-copy">
          <p className="art-kicker">{content.heroEyebrow}</p>
          <h1>{content.heroTitle}</h1>
          <p className="chahwa-hero-subtitle">{content.serviceSubtitle}</p>
          <p className="chahwa-hero-body">{content.heroBody}</p>
          <div className="button-row">
            <Link className="art-button" href="#opening-table">{content.ctaLabel}</Link>
            <Link className="chahwa-text-link" href="/faq">주문 안내 보기 <span>↗</span></Link>
          </div>
        </div>
        <div className="chahwa-hero-image">
          <img src={content.heroImage} alt="차화 디자인 스튜디오의 전시 공간 플라워 디자인" />
          <span>FLOWER &amp; SPACE DESIGN FOR EXHIBITIONS</span>
        </div>
      </section>

      <section className="chahwa-intro-strip" aria-label="차화 디자인 스튜디오 소개">
        <strong>작품과 공간 사이, 조용하지만 분명한 한 장면</strong>
        <p>오프닝 테이블꽃 · 작가 선물 · 갤러리 오브제 · 행사 설치</p>
        <span>MOA 초대장 연결 주문 10% 할인</span>
      </section>

      <section className="chahwa-catalog-section" id="opening-table">
        <div className="catalog-heading">
          <div><p className="art-kicker">01 / OPENING TABLE</p><h2>오프닝 테이블꽃</h2></div>
          <p>방명록과 리셉션 테이블에 놓이는 낮고 정돈된 구성부터 시작합니다.</p>
        </div>
        <div className="opening-grid">
          {openingProducts.map((product, index) => <ProductTile key={product.slug} product={product} featured={index === 0} />)}
        </div>
      </section>

      <section className="chahwa-catalog-section chahwa-catalog-secondary">
        <div className="catalog-heading">
          <div><p className="art-kicker">02 / COLLECTION</p><h2>전시를 위한 전체 구성</h2></div>
          <p>작가에게 전하는 꽃부터 갤러리 행사와 장기 설치까지 한 번에 살펴보세요.</p>
        </div>
        <div className="catalog-grid">{otherProducts.map((product) => <ProductTile key={product.slug} product={product} />)}</div>
      </section>

      <section className="chahwa-service-row">
        {content.benefits.slice(0, 4).map((benefit, index) => (
          <article key={benefit.title}><span>0{index + 1}</span><h3>{benefit.title}</h3><p>{benefit.body}</p></article>
        ))}
      </section>

      <section className="chahwa-closing">
        <div><p className="art-kicker">WITH MOA</p><h2>초대장에서 시작해<br />전시 공간에 도착합니다.</h2></div>
        <Link className="art-button" href="/gift">상품 전체 보기 <span>↗</span></Link>
      </section>
    </main>
  );
}
