import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { motion } from "motion/react";

const testimonials = [
  { content: "Это восстановленное и протестированное оборудование корпоративного класса, подготовленное по сервисному регламенту перед внедрением.", author: "Что такое Enterprise Refurbished?", role: "FAQ", company: "One Point", avatar: "Q1" },
  { content: "Экономика ниже официального канала, потому что вы оплачиваете железо и его ресурс, а не стоимость первичного вендорского канала.", author: "Почему дешевле официального канала?", role: "FAQ", company: "One Point", avatar: "Q2" },
  { content: "Обычно 1–2 недели из наличия. Точные сроки фиксируются после аудита требований и подтверждения спецификации.", author: "Какие сроки поставки?", role: "FAQ", company: "One Point", avatar: "Q3" },
  { content: "Мониторинг 24×7, алерты, инцидент-менеджмент, восстановление по SLA, журнал работ и регулярные отчёты с рекомендациями.", author: "Что входит в поддержку 24×7?", role: "FAQ", company: "One Point", avatar: "Q4" },
  { content: "SLA закрепляется в договоре: время реакции, время восстановления и условия выезда инженера по уровням критичности.", author: "Как фиксируется SLA?", role: "FAQ", company: "One Point", avatar: "Q5" },
  { content: "Гарантия One Point до 10 лет, с чётко зафиксированными условиями покрытия и исключениями в договоре.", author: "Что покрывает гарантия до 10 лет?", role: "FAQ", company: "One Point", avatar: "Q6" },
  { content: "HPE, Dell, Lenovo, Huawei, xFusion, IBM, Hitachi Vantara, Cisco, Supermicro, Fujitsu, NetApp, Pure Storage, EMC (Dell), Juniper и Fortinet.", author: "С какими вендорами вы работаете?", role: "FAQ", company: "One Point", avatar: "Q7" },
];

export function TestimonialsSection() {
  return (
    <section id="clients" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-background"></div>
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-tight mb-4">Частые <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">вопросы (FAQ)</span></h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">Ключевые ответы по Enterprise Refurbished, SLA, 24×7 поддержке и гарантии One Point до 10 лет.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
