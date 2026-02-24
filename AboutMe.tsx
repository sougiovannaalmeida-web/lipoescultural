import { Award, BookOpen, Star, Users, Pen } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export function AboutMe() {
  const { ref, isVisible } = useInView(0.1);

  return (
    <section ref={ref} className="relative bg-cream overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-rose-nude-pale/20 to-cream" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-rose-nude-light/20 to-transparent" />

      <div className="relative section-padding max-w-6xl mx-auto">
        <div className={`grid lg:grid-cols-2 gap-16 lg:gap-24 items-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Photo */}
          <div className="relative">
            <div className="relative max-w-md mx-auto">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-rose-warm/15 shadow-[0_30px_80px_rgba(107,94,84,0.12)] relative bg-gradient-to-br from-rose-nude-light via-rose-nude-pale to-cream-warm">
                <div className="absolute inset-5 border border-gold/[0.06] rounded-2xl z-10" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-gold/[0.06] flex items-center justify-center mx-auto mb-4 border border-gold/10">
                      <Users size={36} className="text-gold/25" />
                    </div>
                    <p className="text-warm-gray-light text-[9px] uppercase tracking-[0.4em] font-medium">Foto Profissional</p>
                    <p className="text-warm-gray-light/60 text-[8px] uppercase tracking-[0.3em] mt-1">Da Criadora</p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-cream-warm/80 to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-3 md:-right-5 glass-warm rounded-xl p-4 shadow-lg z-10 border border-rose-warm/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <Award size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-[9px] text-warm-gray uppercase tracking-wider">Criadora</p>
                    <p className="text-sm font-bold text-gold font-serif">Método HD™</p>
                  </div>
                </div>
              </div>

              {/* Signature icon */}
              <div className="absolute -top-4 -left-3 md:-left-4 glass-warm rounded-xl p-3 shadow-lg z-10 border border-rose-warm/10">
                <Pen size={16} className="text-gold/50" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-[10px] text-gold-dark uppercase tracking-[0.35em] font-semibold mb-4">
              A Criadora do Método
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight tracking-tight">
              Quem Está Por Trás da{' '}
              <span className="text-gold-dark">LipoEscultura HD™</span>
            </h2>
            <div className="gold-line-short mb-10" />

            <div className="space-y-5 text-warm-gray text-[15px] leading-[1.9]">
              <p>
                Minha trajetória começou na prática — atendendo, testando e aprimorando cada detalhe 
                da técnica até chegar a um sistema que entrega resultados <strong className="text-charcoal font-medium">consistentes 
                e previsíveis</strong> em cada sessão.
              </p>
              <p>
                Criei a <strong className="text-gold-dark font-semibold">LipoEscultura HD™</strong> porque 
                percebi que o mercado precisava de algo além de técnicas soltas: 
                um protocolo completo, com sequência lógica, direcionamento estratégico 
                e resultado padronizado.
              </p>
              <p>
                Minha visão é clara: <em className="text-charcoal-light">profissionais precisam de método, 
                não de informação fragmentada</em>. Minha missão é formar especialistas que dominam 
                um sistema e se posicionam como referência.
              </p>
            </div>

            {/* Credentials */}
            <div className="mt-12 grid grid-cols-3 gap-4">
              {[
                { icon: BookOpen, label: 'Método', sub: 'Autoral' },
                { icon: Star, label: 'Referência', sub: 'No Mercado' },
                { icon: Award, label: 'Resultados', sub: 'Validados' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="text-center group">
                    <div className="w-12 h-12 rounded-xl bg-gold/[0.06] group-hover:bg-gold/[0.12] flex items-center justify-center mx-auto mb-2 transition-all duration-500 border border-gold/[0.06]">
                      <Icon size={18} className="text-gold" />
                    </div>
                    <p className="text-[10px] font-semibold text-charcoal-light uppercase tracking-wider">{item.label}</p>
                    <p className="text-[9px] text-warm-gray-light mt-0.5">{item.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Signature */}
            <div className="mt-10 pt-8 border-t border-rose-warm/15">
              <p className="font-accent text-xl text-gold/70 italic">Assinatura da Criadora</p>
              <p className="text-[10px] text-warm-gray-light uppercase tracking-[0.2em] mt-1">Criadora do Método LipoEscultura HD™</p>
            </div>
          </div>
        </div>
      </div>

      <div className="gold-line" />
    </section>
  );
}
