import { Leaf, Heart, Sparkles, Users } from "lucide-react"

const values = [
  {
    icon: Sparkles,
    title: "장인 정신",
    description: "모든 제품에 담긴 세심한 디테일과 완벽을 향한 끊임없는 노력",
  },
  {
    icon: Leaf,
    title: "지속 가능성",
    description: "환경을 생각하는 소재 선택과 윤리적인 생산 과정",
  },
  {
    icon: Heart,
    title: "고객 중심",
    description: "고객의 라이프스타일을 이해하고 그에 맞는 스타일 제안",
  },
  {
    icon: Users,
    title: "커뮤니티",
    description: "패션을 사랑하는 사람들이 함께하는 따뜻한 커뮤니티 구축",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="py-24 md:py-32 bg-foreground text-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm tracking-widest uppercase text-background/60">Our Values</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight">
            우리가 추구하는 가치
          </h2>
          <p className="mt-6 text-background/70 leading-relaxed">
            MAISON의 모든 결정은 우리의 핵심 가치를 기반으로 합니다.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div 
              key={value.title}
              className="group p-8 border border-background/20 hover:border-background/40 transition-colors"
            >
              <value.icon className="h-8 w-8 text-accent" />
              <h3 className="mt-6 text-xl font-medium text-background">{value.title}</h3>
              <p className="mt-3 text-background/60 leading-relaxed text-sm">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
