import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function CTABanner() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-accent/10 to-primary/15"></div>
      <div className="absolute inset-0 backdrop-blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/30 rounded-full blur-3xl animate-pulse"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-6xl tracking-tight mb-6">Готовы перейти на <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">One Point</span>?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Enterprise Refurbished поставка за 1–2 недели, SLA в цифрах и поддержка 24×7 с гарантийными обязательствами до 10 лет.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 active:scale-95 group text-lg px-8 py-6">Запросить расчёт / КП<ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" /></Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 hover:scale-105 active:scale-95 text-lg px-8 py-6">Получить консультацию</Button>
          </div>
          <p className="text-sm text-muted-foreground mt-6 font-medium">Мы работаем с вендорами</p>
          <p className="text-xs text-muted-foreground mt-2">HPE, Dell, Lenovo, Huawei, xFusion, IBM, Hitachi (Vantara), Cisco, Supermicro, Fujitsu, NetApp, Pure Storage, EMC (Dell), Juniper, Fortinet</p>
        </motion.div>
      </div>
    </section>
  );
}
