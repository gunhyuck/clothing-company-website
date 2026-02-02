import { Button } from "@/components/ui/button"

export function StorySection() {
  return (
    <section id="story" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight text-balance">
            혁신, 지속가능성, 그리고 스타일의 조화
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-0">
          <div className="aspect-square md:aspect-auto bg-foreground relative">
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <div className="text-background text-center">
                <span className="block font-serif text-7xl md:text-8xl opacity-20">2015</span>
                <span className="block mt-4 text-sm tracking-widest uppercase">Since</span>
              </div>
            </div>
          </div>
          <div className="aspect-square md:aspect-auto bg-secondary p-8 md:p-12 flex flex-col justify-center">
            <p className="text-foreground leading-relaxed text-lg">
              MAISON은 패션의 본질을 재정의하고자 하는 열망에서 시작되었습니다. 
              우리는 트렌드를 따르기보다 시대를 초월하는 아름다움을 추구합니다.
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              서울에서 시작된 작은 아틀리에가 이제는 글로벌 패션 브랜드로 성장했습니다. 
              하지만 우리의 철학은 변함이 없습니다 — 품질, 디자인, 그리고 지속가능성.
            </p>
            <Button variant="outline" className="mt-8 w-fit bg-transparent">
              자세히 보기
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
