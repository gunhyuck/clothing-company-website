"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl tracking-wider text-foreground">
          MAISON
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-sm tracking-wide text-foreground hover:text-muted-foreground transition-colors">
            브랜드 소개
          </Link>
          <Link href="#story" className="text-sm tracking-wide text-foreground hover:text-muted-foreground transition-colors">
            우리의 이야기
          </Link>
          <Link href="#values" className="text-sm tracking-wide text-foreground hover:text-muted-foreground transition-colors">
            핵심 가치
          </Link>
          <Link href="#team" className="text-sm tracking-wide text-foreground hover:text-muted-foreground transition-colors">
            팀 소개
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-accent text-accent-foreground text-xs flex items-center justify-center">
              0
            </span>
          </Button>
          <Button variant="outline" className="text-sm tracking-wide bg-transparent">
            쇼핑하기
          </Button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="메뉴 열기"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
            <Link href="#about" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
              브랜드 소개
            </Link>
            <Link href="#story" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
              우리의 이야기
            </Link>
            <Link href="#values" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
              핵심 가치
            </Link>
            <Link href="#team" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
              팀 소개
            </Link>
            <Button variant="outline" className="text-sm tracking-wide w-full mt-2 bg-transparent">
              쇼핑하기
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
