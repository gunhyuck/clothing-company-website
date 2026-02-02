import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight text-balance">
          당신의 스타일을 완성하세요
        </h2>
        <p className="mt-6 text-muted-foreground max-w-xl mx-auto leading-relaxed">
          MAISON의 최신 컬렉션을 만나보세요. 시대를 초월하는 우아함과 현대적 감각이 조화를 이룹니다.
        </p>
        <Button className="mt-10 px-8 py-6 text-sm tracking-wide">
          컬렉션 둘러보기
        </Button>
      </div>
    </section>
  )
}
