import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Github, Twitter, Linkedin, Youtube } from "lucide-react";
import { motion } from "motion/react";

const footerLinks = {
  services: [
    { label: "Enterprise Refurbished", href: "#services" },
    { label: "Поддержка 24×7", href: "#support" },
    { label: "DevOps as a Service", href: "#infrastructure" },
    { label: "Мониторинг и SLA", href: "#support" },
  ],
  resources: [
    { label: "Презентация", href: "#" },
    { label: "Кейсы и проекты", href: "#clients" },
    { label: "Технологический стек", href: "#" },
    { label: "Регламент сервиса", href: "#" },
  ],
  company: [
    { label: "О компании", href: "#" },
    { label: "15+ лет в IT", href: "#" },
    { label: "5+ лет в DevOps", href: "#" },
    { label: "Контакты", href: "#" },
  ],
  legal: [
    { label: "SLA договор", href: "#" },
    { label: "Условия гарантии", href: "#" },
    { label: "Политика безопасности", href: "#" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          <motion.div className="lg:col-span-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="flex items-center space-x-2 mb-4"><div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent"></div><span className="font-semibold text-lg">Enterprise Refurbished</span></div>
            <p className="text-muted-foreground mb-6 max-w-md text-sm">Поставляем и сопровождаем корпоративную инфраструктуру: от Enterprise Refurbished-оборудования до DevOps-автоматизации и круглосуточной поддержки.</p>
            <div className="flex flex-col sm:flex-row gap-2 mb-6"><Input placeholder="Email для связи" className="max-w-xs bg-background/50 border-border/50 focus:border-primary/50" /><Button className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/30 transition-all duration-300">Отправить</Button></div>
            <div className="flex items-center space-x-3">
              {socialLinks.map((social, index) => (
                <motion.a key={index} href={social.href} aria-label={social.label} className="w-9 h-9 rounded-lg bg-muted/50 hover:bg-primary/20 flex items-center justify-center transition-all duration-300 hover:scale-110 border border-transparent hover:border-primary/30" whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}>
                  <social.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {([
            { title: "Услуги", key: "services" as const, delay: 0.1 },
            { title: "Ресурсы", key: "resources" as const, delay: 0.2 },
            { title: "Компания", key: "company" as const, delay: 0.3 },
            { title: "Документы", key: "legal" as const, delay: 0.4 },
          ]).map((group) => (
            <motion.div key={group.key} className="lg:col-span-2" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: group.delay }}>
              <h4 className="font-medium mb-4">{group.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {footerLinks[group.key].map((link, index) => (
                  <li key={index}><a href={link.href} className="hover:text-foreground transition-colors duration-200 hover:translate-x-1 inline-block">{link.label}</a></li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <Separator className="mb-8 bg-border/50" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">© 2026 Enterprise Refurbished. All rights reserved.</p>
          <div className="flex items-center space-x-6 text-sm text-muted-foreground"><span>SLA 24×7</span><span>·</span><span>Гарантия до 10 лет</span></div>
        </div>
      </div>
    </footer>
  );
}
