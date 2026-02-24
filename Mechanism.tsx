import { Layers, Crosshair, Zap, BarChart3, Repeat, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export function Mechanism() {
  const { ref, isVisible } = useInView(0.1);

  const pillars = [
    { icon: Layers, title: 'Sequência Estratégica', desc: 'Cada etapa do protocolo foi desenhada em ordem lógica para potencializar a seguinte.' },
    { icon: Crosshair, title: 'Direcionamento Anatômico', desc: 'Mapeamento inteligente de pontos estratégicos que maximizam a redefinição visível.' },
    { icon: Zap, title: 'Ativação Sequencial', desc: 'Sistema progressivo de estímulos que ativa a definição de contornos por camadas.' },
    { icon: BarChart3, title: 'Padronização de Resultado', desc: 'Protocolo que elimina variáveis e garante consistência em cada sessão aplicada.' },
    { icon: Repeat, title: 'Sistema Replicável', desc: 'Estrutura que pode ser reproduzida por qualquer profissional com precisão total.' },
  ];

  return (
    <section id="mecanismo" ref={ref} className="relative bg-cream-warm overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cream-warm via-rose-nude-pale/30 to-cream" />
      <div className="absolute top-[20%] right-0 w-[400px] h-[400px] bg-gold/[0.02] rounded-full blur-[100px]" />

      <div className="relative section-padding max-w-6xl mx-auto">
        <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <p className="text-[10px] text-gold-dark uppercase tracking-[0.35em] font-semibold mb-5">
              O Mecanismo Exclusivo
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.8rem] font-bold text-charcoal leading-tight tracking-tight mb-6">
              LipoEscultura HD™ não é uma técnica.
              <br />
              <span className="bg-gradient-to-r from-gold via-gold-dark to-gold-rose bg-clip-text text-transparent">
                É um protocolo proprietário.
              </span>
            </h2>
            <div className="gold-line-center mb-8" />
            <p className="text-warm-gray text-[15px] max-w-2xl mx-auto leading-relaxed">
              A LipoEscultura HD™ utiliza um protocolo proprietário de ativação estratégica, 
              combinando direcionamento técnico específico e sequência inteligente de estímulos 
              que promovem redefinição visível, padronização de resultados e fidelização imediata.
            </p>
          </div>

          {/* Quote block */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="relative bg-charcoal rounded-2xl p-10 md:p-14 text-center border border-gold/10 premium-shadow-lg">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
              <span className="text-gold/15 font-serif text-7xl absolute top-3 left-7">"</span>
              <p className="font-serif text-xl md:text-2xl lg:text-[1.7rem] text-white leading-snug font-medium relative z-10">
                Enquanto o mercado aplica técnicas isoladas,
                <br />
                <span className="bg-gradient-to-r from-gold to-gold-rose bg-clip-text text-transparent">
                  o método aplica um sistema estruturado.
                </span>
              </p>
              <span className="text-gold/15 font-serif text-7xl absolute bottom-[-8px] right-7 rotate-180">"</span>
            </div>
          </div>

          {/* Subtitle */}
          <div className="text-center mb-12">
            <p className="font-accent text-xl md:text-2xl text-charcoal-light italic">
              Não é sobre aplicar. <strong className="text-charcoal not-italic font-semibold">É sobre estruturar.</strong>
            </p>
          </div>

          {/* 5 Pillars */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              const isLarge = i >= 3;
              return (
                <div
                  key={i}
                  className={`group bg-white rounded-2xl p-7 border border-rose-warm/12 hover:border-gold/20 transition-all duration-600 hover:-translate-y-2 hover:shadow-[0_15px_50px_rgba(198,166,100,0.1)] ${
                    isLarge ? 'lg:col-span-1' : ''
                  } ${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                >
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-gold/[0.08] to-gold/[0.03] group-hover:from-gold/15 group-hover:to-gold/[0.06] flex items-center justify-center transition-all duration-500">
                      <Icon size={20} className="text-gold-dark group-hover:text-gold transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-charcoal mb-2">{pillar.title}</h3>
                      <p className="text-warm-gray text-sm leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center mt-14">
            <a href="#oferta" className="btn-primary group">
              QUERO DOMINAR ESTE SISTEMA
              <ArrowRight size={14} className="ml-2.5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="gold-line" />
    </section>
  );
}
