import { useState } from "react";
import { Button } from "./ui/button";
import { Copy, Check, Server } from "lucide-react";
import { motion } from "motion/react";

const specExample = `О компании

15+ лет в IT, 5+ лет в DevOps
Эксперты по CI/CD, IaC, мониторингу и безопасности
Стек: AWS, Azure, Proxmox VE, VMware, Kubernetes, Docker Swarm,
Terraform, Ansible, Helm, Prometheus, Grafana, ELK, Loki, Argo CD, Jenkins
Опыт: KIVORK, NOVENTIQ, CSSSR, Kazdream, BI GROUP`;

export function CodeSection() {
  const [copied, setCopied] = useState(false);
  const [specLines, setSpecLines] = useState<string[]>([]);

  const handleCopy = () => {
    navigator.clipboard.writeText(specExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displaySpecs = () => {
    setSpecLines([]);
    const lines = [
      "Проверка текущей инфраструктуры...",
      "✓ Оценка CI/CD и релизного процесса",
      "✓ Аудит надёжности и отказоустойчивости",
      "✓ Проверка мониторинга и логирования",
      "✓ Формирование roadmap оптимизаций",
      "Готово к запуску проекта",
    ];

    lines.forEach((line, index) => {
      setTimeout(() => {
        setSpecLines((prev) => [...prev, line]);
      }, index * 500);
    });
  };

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-muted/20"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-tight mb-6">Команда с подтверждённой <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">экспертизой</span></h2>
            <p className="text-lg text-muted-foreground mb-6">Работаем с международными и локальными компаниями, автоматизируем инфраструктуру, снижаем издержки и ускоряем релизы.</p>
            <ul className="space-y-3 mb-8">
              {[
                "Infrastructure as Code: Terraform, Ansible, Helm",
                "Kubernetes / Docker, On-Prem и Cloud",
                "CI/CD: Argo CD, Jenkins, GitLab CI, Bitbucket Pipelines",
                "Observability: Prometheus, Grafana, ELK, Loki, Sentry",
              ].map((item, index) => (
                <motion.li key={index} className="flex items-center space-x-3" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }}>
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><Check className="h-3 w-3 text-primary" /></div>
                  <span className="text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>
            <Button onClick={displaySpecs} className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 active:scale-95">
              <Server className="mr-2 h-4 w-4" />
              Запустить аудит
            </Button>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <div className="relative rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-sm shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-muted/30">
                <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full bg-red-500/80"></div><div className="w-3 h-3 rounded-full bg-yellow-500/80"></div><div className="w-3 h-3 rounded-full bg-green-500/80"></div></div>
                <Button size="sm" variant="ghost" onClick={handleCopy} className="h-7 text-xs hover:bg-primary/10 transition-all duration-200">
                  {copied ? <><Check className="h-3 w-3 mr-1" />Скопировано</> : <><Copy className="h-3 w-3 mr-1" />Копировать</>}
                </Button>
              </div>
              <div className="p-6 font-mono text-sm overflow-x-auto">
                {specLines.length > 0 ? (
                  <div className="space-y-2">
                    {specLines.map((line, index) => (
                      <motion.div key={index} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} className={line.startsWith("✓") ? "text-green-400" : line.startsWith("Готово") ? "text-primary" : "text-muted-foreground"}>{line}</motion.div>
                    ))}
                  </div>
                ) : (
                  <pre className="text-xs md:text-sm leading-relaxed"><code>{specExample}</code></pre>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
