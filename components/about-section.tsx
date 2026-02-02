export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-xl">
          <span className="text-sm tracking-widest uppercase text-muted-foreground">About Us</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground leading-tight">
            패션을 통해 <br />삶의 가치를 높이다
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-12 md:gap-16">
          <div className="space-y-6">
            <div className="border-l-2 border-foreground pl-6">
              <span className="font-serif text-6xl md:text-7xl text-foreground">1</span>
              <h3 className="mt-4 text-lg font-medium text-foreground">프리미엄 품질</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                최고급 원단과 정교한 봉제 기술로 완성되는 MAISON의 모든 제품은 
                오랜 시간이 지나도 변함없는 품질을 약속합니다.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="border-l-2 border-foreground pl-6">
              <span className="font-serif text-6xl md:text-7xl text-foreground">2</span>
              <h3 className="mt-4 text-lg font-medium text-foreground">지속 가능한 패션</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                환경을 생각하는 지속 가능한 생산 방식과 윤리적 소싱을 통해 
                패션 산업의 새로운 기준을 만들어 갑니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
