import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-20">
      <div className="container mx-auto text-center max-w-4xl">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight tracking-tight text-foreground text-balance">
          시대를 초월하는
          <br />
          우아함의 완성
        </h1>
        <p className="mt-8 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          MAISON은 품질과 디자인의 완벽한 조화를 추구합니다.
          <br className="hidden md:block" />
          당신만의 스타일을 완성하는 프리미엄 패션 브랜드입니다.
        </p>
      </div>

      <div className="mt-20 md:mt-32 w-full container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Link 
            href="#story" 
            className="group flex flex-col items-center gap-3 text-sm tracking-widest uppercase"
          >
            <span className="text-muted-foreground">브랜드 스토리</span>
            <span className="w-10 h-10 border border-accent text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>

          <div className="w-full md:w-1/2 lg:w-2/5 aspect-[4/3] bg-foreground relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-background/10 font-serif text-9xl">M</div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-foreground to-transparent" />
          </div>

          <Link 
            href="#shop" 
            className="group flex flex-col items-center gap-3 text-sm tracking-widest uppercase"
          >
            <span className="text-muted-foreground">컬렉션 보기</span>
            <span className="w-10 h-10 border border-accent text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
