import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { motion } from "motion/react";

const testimonials = [
  { content: "Opera Build — решение для управления строительными процессами: план проекта, ресурсы, закупки и затраты.", author: "BI Group", role: "Civil Engineering", company: "Kazakhstan", avatar: "BI" },
  { content: "BI Service — мобильное приложение для управления домами, аварийной линией и сервисами для жителей.", author: "BI Service", role: "Digital Product", company: "Kazakhstan", avatar: "BS" },
  { content: "Реализованы проекты для travel-рынка США: arangrant.com, hop2.com и ovago.com.", author: "US Travel Market", role: "Platform Operations", company: "USA", avatar: "US" },
  { content: "Опыт в госсекторе: участие в проектах eGov.kz и специализированных системах правоохранительных органов.", author: "Government Sector", role: "Mission Critical", company: "Kazakhstan", avatar: "GS" },
  { content: "Банковский сектор: Duka Scopy Bank SA (Switzerland) — поддержка и развитие инфраструктурных практик.", author: "Duka Scopy Bank SA", role: "Banking", company: "Switzerland", avatar: "DB" },
  { content: "Банковский сектор: Ipak Yuli Bank (Uzbekistan) — автоматизация процессов и повышение надёжности сервисов.", author: "Ipak Yuli Bank", role: "Banking", company: "Uzbekistan", avatar: "IB" },
];

export function TestimonialsSection() {
  return (
    <section id="clients" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-background"></div>
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-tight mb-4">Реализованные <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">проекты</span></h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">Опыт в коммерческом, государственном и банковском секторах с фокусом на автоматизацию и надёжность.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: index * 0.1 }} whileHover={{ scale: 1.03, y: -5 }}>
              <Card className="h-full border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="mb-4 text-4xl text-primary/30">"</div>
                  <blockquote className="text-sm mb-6 text-muted-foreground">{testimonial.content}</blockquote>
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10 border-2 border-primary/20"><AvatarFallback className="bg-gradient-to-br from-primary/20 to-accent/20 text-primary">{testimonial.avatar}</AvatarFallback></Avatar>
                    <div><div className="font-medium text-sm">{testimonial.author}</div><div className="text-xs text-muted-foreground">{testimonial.role}, {testimonial.company}</div></div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
