const teamMembers = [
  {
    name: "김서연",
    role: "대표이사 / 크리에이티브 디렉터",
    initial: "K",
  },
  {
    name: "이준호",
    role: "디자인 총괄",
    initial: "L",
  },
  {
    name: "박민지",
    role: "마케팅 디렉터",
    initial: "P",
  },
  {
    name: "정우성",
    role: "생산 총괄",
    initial: "J",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-xl">
          <span className="text-sm tracking-widest uppercase text-muted-foreground">Our Team</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground leading-tight">
            열정을 함께하는 <br />MAISON 팀
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name} className="group">
              <div className="aspect-[3/4] bg-secondary relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-8xl text-foreground/10 group-hover:text-foreground/20 transition-colors">
                    {member.initial}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-foreground">{member.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
