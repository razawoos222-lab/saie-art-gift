import { PageShell } from "../../components/PageShell";
import { ProductCatalog } from "../../components/ProductCatalog";

export default function GiftPage() {
  return (
    <PageShell>
      <main>
        <section className="page-intro art-page-intro moa-gift-intro">
          <div className="container">
            <p className="eyebrow">CHAHWA DESIGN STUDIO · WITH MOA</p>
            <h1 className="display">전시를 위한 꽃과 공간 디자인</h1>
            <p>
              오프닝 테이블꽃을 시작으로 작가 선물, 갤러리 오브제, 행사 설치까지 전시의 장면에 맞는 구성을 고르세요.
            </p>
          </div>
        </section>
        <section className="container section" style={{ paddingTop: 0 }}>
          <ProductCatalog />
        </section>
      </main>
    </PageShell>
  );
}
