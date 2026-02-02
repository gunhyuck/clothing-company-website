import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="font-serif text-2xl tracking-wider">
              MAISON
            </Link>
            <p className="mt-4 text-background/60 text-sm leading-relaxed">
              시대를 초월하는 우아함과 현대적 감각의 조화
            </p>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase mb-4">메뉴</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#about" className="text-background/60 hover:text-background text-sm transition-colors">
                브랜드 소개
              </Link>
              <Link href="#story" className="text-background/60 hover:text-background text-sm transition-colors">
                우리의 이야기
              </Link>
              <Link href="#values" className="text-background/60 hover:text-background text-sm transition-colors">
                핵심 가치
              </Link>
              <Link href="#team" className="text-background/60 hover:text-background text-sm transition-colors">
                팀 소개
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase mb-4">쇼핑</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                신상품
              </Link>
              <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                베스트셀러
              </Link>
              <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                세일
              </Link>
              <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                전체 상품
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase mb-4">고객지원</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                자주 묻는 질문
              </Link>
              <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                배송 정보
              </Link>
              <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                교환 및 반품
              </Link>
              <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                문의하기
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/40 text-sm">
            © 2025 MAISON. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
              개인정보처리방침
            </Link>
            <Link href="#" className="text-background/60 hover:text-background text-sm transition-colors">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
