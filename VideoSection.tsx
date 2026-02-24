import { Play, Volume2, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export function VideoSection() {
  const { ref, isVisible } = useInView(0.1);

  return (
    <section id="aplicacao" ref={ref} className="relative bg-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-soft-black via-charcoal to-soft-black" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-gold) 0.4px, transparent 0)`,
        backgroundSize: '60px 60px',
      }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/[0.02] rounded-full blur-[120px]" />

      <div className="relative section-padding max-w-5xl mx-auto text-center">
        <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-[10px] text-gold uppercase tracking-[0.35em] font-semibold mb-5">
            Aplicação Prática
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 tracking-tight">
            Veja o Protocolo em Ação
          </h2>
          <div className="gold-line-center mb-6" />
          <p className="text-white/30 text-sm max-w-lg mx-auto mb-16 leading-relaxed">
            Veja na prática como o protocolo da LipoEscultura HD™ redefine 
            contornos com precisão estratégica desde a primeira aplicação.
          </p>
        </div>

        {/* Video container */}
        <div className={`${isVisible ? 'animate-scale-in delay-200' : 'opacity-0'}`}>
          <div className="relative rounded-2xl overflow-hidden border border-gold/10 shadow-[0_40px_100px_rgba(0,0,0,0.4)] group cursor-pointer">
            <div className="aspect-video bg-gradient-to-br from-charcoal-light/30 via-charcoal to-soft-black flex items-center justify-center relative">
              <div className="absolute inset-6 border border-gold/[0.04] rounded-xl" />

              {/* Play button */}
              <div className="relative z-10">
                <div className="rounded-full border-2 border-gold/25 flex items-center justify-center group-hover:border-gold/50 group-hover:scale-110 transition-all duration-700" style={{ width: '96px', height: '96px' }}>
                  <div className="bg-gradient-to-br from-gold to-gold-rose rounded-full flex items-center justify-center shadow-[0_8px_40px_rgba(198,166,100,0.3)] group-hover:shadow-[0_12px_50px_rgba(198,166,100,0.45)] transition-all duration-500" style={{ width: '68px', height: '68px' }}>
                    <Play size={24} className="text-white ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>

              {/* Corner brackets */}
              <div className="absolute top-5 left-5 w-10 h-10 border-t border-l border-gold/10 rounded-tl" />
              <div className="absolute top-5 right-5 w-10 h-10 border-t border-r border-gold/10 rounded-tr" />
              <div className="absolute bottom-5 left-5 w-10 h-10 border-b border-l border-gold/10 rounded-bl" />
              <div className="absolute bottom-5 right-5 w-10 h-10 border-b border-r border-gold/10 rounded-br" />

              {/* Bottom bar */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-soft-black/80 to-transparent">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gold/15 flex items-center justify-center">
                      <Play size={10} className="text-gold ml-0.5" fill="currentColor" />
                    </div>
                    <div className="text-left">
                      <p className="text-white/60 text-xs font-medium">Demonstração do Protocolo</p>
                      <p className="text-gold/35 text-[10px]">LipoEscultura HD™</p>
                    </div>
                  </div>
                  <Volume2 size={14} className="text-white/15" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-12 ${isVisible ? 'animate-fade-in delay-400' : 'opacity-0'}`}>
          <a href="#oferta" className="btn-primary group">
            QUERO APRENDER ESTE PROTOCOLO
            <ArrowRight size={14} className="ml-2.5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
