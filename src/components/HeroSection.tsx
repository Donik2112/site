import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export function HeroSection() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const cards = scene.querySelectorAll(".floating-card");

    const animateCards = () => {
      cards.forEach((card, index) => {
        const element = card as HTMLElement;
        const time = Date.now() * 0.001;
        const offset = index * 0.5;

        const x = Math.sin(time + offset) * 30;
        const y = Math.cos(time + offset * 1.2) * 20;
        const rotateX = Math.sin(time + offset) * 10;
        const rotateY = Math.cos(time + offset * 0.8) * 15;

        element.style.transform = `
          translate3d(${x}px, ${y}px, 0)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
        `;
      });

      requestAnimationFrame(animateCards);
    };

    animateCards();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl"
          style={{
            transform: `translate(-50%, 0) translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0)`,
          }}
        ></div>
        <div
          className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl"
          style={{
            transform: `translate3d(${-mousePosition.x * 0.5}px, ${-mousePosition.y * 0.5}px, 0)`,
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Badge variant="secondary" className="mb-6 px-4 py-2 bg-primary/10 border-primary/20 hover:bg-primary/20 transition-colors duration-300">
            ✨ Корпоративный класс с быстрыми сроками
          </Badge>
        </motion.div>

        <motion.h1
          className="mx-auto max-w-4xl text-4xl md:text-6xl lg:text-7xl tracking-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Enterprise Refurbished —
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
            {" "}восстановленное и протестированное оборудование
          </span>
        </motion.h1>

        <motion.p
          className="mx-auto max-w-3xl text-lg text-muted-foreground mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Подготовка к эксплуатации по регламенту, поставка обычно за 1–2 недели из наличия и стоимость ниже
          официального канала за счёт оплаты реального ресурса оборудования.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 active:scale-95 group">
            Запросить предложение
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 hover:scale-105 active:scale-95 group">
            <Play className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
            Посмотреть решения
          </Button>
        </motion.div>

        <motion.div className="relative mx-auto max-w-5xl h-96 lg:h-[500px]" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.4 }}>
          <div ref={sceneRef} className="relative w-full h-full" style={{ perspective: "1000px" }}>
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-3xl shadow-2xl flex items-center justify-center z-10 animate-glow">
              <div className="w-16 h-16 bg-background/90 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg"></div>
              </div>
            </div>
            <div className="floating-card absolute top-16 left-16 w-40 h-28 bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl shadow-lg p-4"><div className="text-xs text-muted-foreground mb-2">Срок поставки</div><div className="text-xl font-semibold">1–2 недели</div></div>
            <div className="floating-card absolute top-12 right-20 w-44 h-28 bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl shadow-lg p-4"><div className="text-xs text-muted-foreground mb-2">Гарантия</div><div className="text-xl font-semibold">до 10 лет</div></div>
            <div className="floating-card absolute bottom-20 left-12 w-48 h-32 bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl shadow-lg p-4"><div className="text-xs text-muted-foreground mb-2">24×7 сервис</div><div className="text-sm">Мониторинг, алерты, восстановление по SLA</div></div>
            <div className="floating-card absolute bottom-24 right-20 w-48 h-32 bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl shadow-lg p-4"><div className="text-xs text-muted-foreground mb-2">Подходит для</div><div className="text-sm">DR/Backup, VDI, тестовых сред, масштабирования</div></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
