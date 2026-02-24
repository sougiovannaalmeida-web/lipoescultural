import { useEffect, useRef, useState, type ReactNode } from 'react';

/* ───────────────────────── Scroll Animation Hook ───────────────────────── */
function AnimateIn({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `all 0.7s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ───────────────────────── Gold Divider ───────────────────────── */
function GoldDivider() {
  return <div style={{ width: 60, height: 1.5, background: 'var(--gold)', margin: '0 auto', opacity: 0.5 }} />;
}

/* ───────────────────────── Play Icon SVG ───────────────────────── */
function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function DiamondIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5">
      <polygon points="12 2 22 8.5 12 22 2 8.5" />
      <line x1="2" y1="8.5" x2="22" y2="8.5" />
      <line x1="12" y1="2" x2="8" y2="8.5" />
      <line x1="12" y1="2" x2="16" y2="8.5" />
      <line x1="8" y1="8.5" x2="12" y2="22" />
      <line x1="16" y1="8.5" x2="12" y2="22" />
    </svg>
  );
}

/* ───────────────────────── CTA Button ───────────────────────── */
function CTAButton({ children, size = 'normal' }: { children: ReactNode; size?: 'normal' | 'large' }) {
  const padding = size === 'large' ? '20px 56px' : '18px 48px';
  const fontSize = size === 'large' ? '14px' : '13px';
  return (
    <a
      href="#planos"
      className="cta-button"
      style={{ padding, fontSize, display: 'inline-flex' }}
    >
      {children}
      <ArrowIcon />
    </a>
  );
}

/* ═══════════════════════════════════════════════════════════════
   1. HERO
   ═══════════════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section style={{
      background: 'var(--off-white)',
      paddingTop: 120,
      paddingBottom: 80,
      paddingLeft: 24,
      paddingRight: 24,
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle decorative circle */}
      <div style={{
        position: 'absolute',
        top: -200,
        right: -200,
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(198,169,108,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative' }}>
        <AnimateIn>
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: 5,
            textTransform: 'uppercase',
            color: 'var(--gold)',
            display: 'block',
            marginBottom: 28,
          }}>
            Método Exclusivo
          </span>
        </AnimateIn>

        <AnimateIn delay={100}>
          <h1 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(38px, 6vw, 68px)',
            fontWeight: 400,
            color: 'var(--text-primary)',
            lineHeight: 1.05,
            marginBottom: 8,
            letterSpacing: '-0.02em',
          }}>
            LipoEscultura
          </h1>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 36,
          }}>
            <span style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(38px, 6vw, 68px)',
              fontWeight: 400,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
            }}>HD</span>
            <span style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: 2,
              color: 'var(--gold)',
              background: 'linear-gradient(135deg, rgba(198,169,108,0.12), rgba(198,169,108,0.06))',
              padding: '5px 14px',
              borderRadius: 4,
              border: '1px solid rgba(198,169,108,0.2)',
            }}>™</span>
          </div>
        </AnimateIn>

        <AnimateIn delay={200}>
          <p style={{
            fontSize: 'clamp(16px, 2.2vw, 20px)',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            maxWidth: 640,
            margin: '0 auto 44px',
            fontWeight: 300,
          }}>
            O método com protocolo estratégico de definição inteligente que transforma
            resultados comuns em contornos visivelmente redefinidos e posiciona você como
            especialista de alto valor.
          </p>
        </AnimateIn>

        <AnimateIn delay={300}>
          <CTAButton size="large">QUERO ACESSAR AGORA</CTAButton>
        </AnimateIn>

        {/* VSL Video Space */}
        <AnimateIn delay={400}>
          <div style={{
            marginTop: 64,
            background: 'var(--nude-rose-light)',
            borderRadius: 12,
            aspectRatio: '16/9',
            maxWidth: 780,
            margin: '64px auto 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            border: '1px solid rgba(198,169,108,0.12)',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(74,63,53,0.02) 0%, rgba(74,63,53,0.06) 100%)',
            }} />
            <div style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: 'var(--gold-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: '0 4px 24px rgba(198,169,108,0.3)',
              position: 'relative',
              zIndex: 1,
            }}>
              <PlayIcon />
            </div>
            <span style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 12,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: 'var(--text-light)',
              fontWeight: 500,
              position: 'relative',
              zIndex: 1,
            }}>
              ASSISTA A APRESENTAÇÃO
            </span>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   2. BLOCO DE IDENTIFICAÇÃO
   ═══════════════════════════════════════════════════════════════ */
function Identification() {
  const painPoints = [
    'Aplica técnicas mas não consegue fidelizar clientes',
    'Não consegue cobrar o valor que realmente merece',
    'Seus resultados são inconsistentes e imprevisíveis',
    'Sente que o mercado está saturado demais',
    'Falta diferenciação real no que você oferece',
  ];

  return (
    <section style={{ background: 'var(--nude-rose-light)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
        <AnimateIn>
          <span className="section-label">Identificação</span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(26px, 3.5vw, 40px)',
            color: 'var(--text-primary)',
            fontWeight: 400,
            marginBottom: 48,
            lineHeight: 1.2,
          }}>
            Se você sente que algo precisa mudar...
          </h2>
        </AnimateIn>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 48 }}>
          {painPoints.map((point, i) => (
            <AnimateIn key={i} delay={i * 80}>
              <div style={{
                background: 'var(--off-white)',
                padding: '20px 28px',
                borderRadius: 8,
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                boxShadow: 'var(--shadow-soft)',
                border: '1px solid rgba(198,169,108,0.06)',
              }}>
                <div style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--rose-accent)',
                  flexShrink: 0,
                  opacity: 0.6,
                }} />
                <span style={{ color: 'var(--text-secondary)', fontSize: 15, fontWeight: 300 }}>
                  {point}
                </span>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={500}>
          <div style={{
            background: 'var(--off-white)',
            padding: '36px 32px',
            borderRadius: 10,
            borderLeft: '3px solid var(--gold)',
            textAlign: 'left',
          }}>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(20px, 2.8vw, 26px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              lineHeight: 1.5,
              fontStyle: 'italic',
            }}>
              Então você não precisa de mais técnica.<br />
              <span style={{ color: 'var(--gold-dark)' }}>Você precisa de um sistema.</span>
            </p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   3. MECANISMO EXCLUSIVO
   ═══════════════════════════════════════════════════════════════ */
function Mechanism() {
  const pillars = [
    { title: 'Ativação Sequencial Estratégica', desc: 'Protocolo que ativa camadas progressivas de definição em uma ordem cientificamente estruturada.' },
    { title: 'Direcionamento Inteligente', desc: 'Cada aplicação segue um mapeamento estratégico que otimiza a resposta de contornos corporais.' },
    { title: 'Protocolo Proprietário Validado', desc: 'Sistema exclusivo desenvolvido e refinado através de centenas de aplicações práticas reais.' },
    { title: 'Padronização de Entrega', desc: 'Resultados consistentes e previsíveis em cada sessão, independente do perfil do cliente.' },
    { title: 'Estrutura Replicável', desc: 'Método organizado para que você replique com segurança desde a primeira aplicação.' },
  ];

  return (
    <section style={{ background: 'var(--off-white)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 840, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <span className="section-label">O Mecanismo</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              marginBottom: 20,
              lineHeight: 1.2,
            }}>
              O que torna a LipoEscultura HD™<br />diferente de tudo que existe
            </h2>
            <div style={{ width: 60, height: 1.5, background: 'var(--gold)', margin: '0 auto 24px', opacity: 0.5 }} />
            <p style={{
              fontSize: 16,
              color: 'var(--text-secondary)',
              maxWidth: 600,
              margin: '0 auto',
              fontWeight: 300,
              lineHeight: 1.8,
            }}>
              A LipoEscultura HD™ não é uma técnica. É um protocolo proprietário com cinco
              pilares estratégicos que nenhum outro método oferece.
            </p>
          </div>
        </AnimateIn>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {pillars.map((p, i) => (
            <AnimateIn key={i} delay={i * 100}>
              <div style={{
                display: 'flex',
                gap: 20,
                alignItems: 'flex-start',
                padding: '28px 32px',
                background: 'var(--nude-rose-light)',
                borderRadius: 10,
                border: '1px solid rgba(198,169,108,0.08)',
                transition: 'all 0.3s ease',
              }}>
                <div style={{
                  minWidth: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(198,169,108,0.12), rgba(198,169,108,0.06))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-serif)',
                  fontSize: 16,
                  color: 'var(--gold)',
                  fontWeight: 500,
                  flexShrink: 0,
                  marginTop: 2,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 20,
                    color: 'var(--text-primary)',
                    fontWeight: 500,
                    marginBottom: 6,
                  }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.7 }}>
                    {p.desc}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={600}>
          <div style={{
            marginTop: 48,
            padding: '36px 32px',
            background: 'var(--text-primary)',
            borderRadius: 10,
            textAlign: 'center',
          }}>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(20px, 2.5vw, 26px)',
              color: '#FFFCF9',
              fontWeight: 400,
              lineHeight: 1.5,
              fontStyle: 'italic',
              opacity: 0.95,
            }}>
              "Enquanto o mercado ensina movimentos,<br />
              <span style={{ color: 'var(--gold-light)' }}>o método ensina estrutura."</span>
            </p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   4. PROVA SOCIAL – VÍDEOS DAS ALUNAS
   ═══════════════════════════════════════════════════════════════ */
function SocialProof() {
  const testimonials = [
    { quote: 'O método mudou completamente a minha forma de trabalhar.', name: 'Mariana S.', city: 'São Paulo, SP' },
    { quote: 'Minha agenda lotou em menos de dois meses.', name: 'Carla M.', city: 'Belo Horizonte, MG' },
    { quote: 'Hoje eu cobro o triplo e minhas clientes agradecem.', name: 'Juliana R.', city: 'Curitiba, PR' },
    { quote: 'Me tornei referência na minha cidade.', name: 'Fernanda S.', city: 'Florianópolis, SC' },
  ];

  return (
    <section style={{ background: 'var(--nude-rose-light)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Prova Social</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              marginBottom: 16,
            }}>
              Elas decidiram aplicar. E cresceram.
            </h2>
            <GoldDivider />
          </div>
        </AnimateIn>

        {/* Video Placeholders */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 20,
          marginBottom: 56,
        }}>
          {testimonials.map((t, i) => (
            <AnimateIn key={i} delay={i * 100}>
              <div style={{
                background: 'var(--off-white)',
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid rgba(198,169,108,0.08)',
                boxShadow: 'var(--shadow-soft)',
              }}>
                {/* Video Placeholder */}
                <div style={{
                  aspectRatio: '16/9',
                  background: 'linear-gradient(135deg, var(--nude-rose) 0%, var(--nude-rose-medium) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: 'var(--gold-gradient)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    boxShadow: '0 4px 16px rgba(198,169,108,0.3)',
                  }}>
                    <PlayIcon />
                  </div>
                </div>
                <div style={{ padding: '20px 20px 22px' }}>
                  <p style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 17,
                    color: 'var(--text-primary)',
                    fontStyle: 'italic',
                    marginBottom: 12,
                    lineHeight: 1.5,
                  }}>
                    "{t.quote}"
                  </p>
                  <p style={{ fontSize: 13, color: 'var(--gold-dark)', fontWeight: 500 }}>{t.name}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-light)', fontWeight: 300 }}>{t.city}</p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   5. MÓDULOS
   ═══════════════════════════════════════════════════════════════ */
function Modules() {
  const modules = [
    {
      num: '01',
      title: 'Fundamentos da Ativação Estratégica',
      desc: 'Compreenda a base científica do método, os princípios da ativação sequencial e como preparar o corpo para a redefinição inteligente. Construa a base sólida que diferencia um profissional comum de um especialista.',
    },
    {
      num: '02',
      title: 'Protocolo Estruturado de Redefinição',
      desc: 'Domine o protocolo proprietário completo: sequência de aplicação, posicionamento técnico, zonas de ativação e tempo estratégico. Cada detalhe foi desenhado para máxima eficiência.',
    },
    {
      num: '03',
      title: 'Sequência Inteligente de Aplicação',
      desc: 'Aprenda a lógica sequencial que torna cada aplicação previsível e replicável. Entenda por que a ordem importa e como cada etapa potencializa a seguinte para resultados visíveis.',
    },
    {
      num: '04',
      title: 'Padronização para Resultados Previsíveis',
      desc: 'Desenvolva a capacidade de entregar resultados consistentes em cada sessão. Protocolos de avaliação, calibragem técnica e métricas de evolução para cada perfil corporal.',
    },
    {
      num: '05',
      title: 'Posicionamento e Autoridade',
      desc: 'Posicione-se como especialista de alto valor no mercado. Estratégias de comunicação, percepção de marca pessoal e como criar diferenciação real que atrai clientes premium.',
    },
    {
      num: '06',
      title: 'Estratégia de Fidelização e Escala',
      desc: 'Transforme cada cliente em uma promotora do seu trabalho. Planos de sessão, estratégias de recorrência, precificação inteligente e escalabilidade do seu negócio.',
    },
  ];

  return (
    <section style={{ background: 'var(--off-white)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 840, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <span className="section-label">Conteúdo Completo</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              marginBottom: 16,
            }}>
              O que você vai dominar
            </h2>
            <GoldDivider />
          </div>
        </AnimateIn>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {modules.map((m, i) => (
            <AnimateIn key={i} delay={i * 80}>
              <div style={{
                display: 'flex',
                gap: 24,
                padding: '32px 0',
                borderBottom: i < modules.length - 1 ? '1px solid rgba(198,169,108,0.1)' : 'none',
                alignItems: 'flex-start',
              }}>
                <span style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 32,
                  color: 'var(--gold)',
                  opacity: 0.35,
                  fontWeight: 300,
                  lineHeight: 1,
                  minWidth: 44,
                  flexShrink: 0,
                }}>
                  {m.num}
                </span>
                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(18px, 2.2vw, 22px)',
                    color: 'var(--text-primary)',
                    fontWeight: 500,
                    marginBottom: 8,
                  }}>
                    {m.title}
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.8 }}>
                    {m.desc}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   6. VÍDEO DE APLICAÇÃO
   ═══════════════════════════════════════════════════════════════ */
function VideoSection() {
  return (
    <section style={{ background: 'var(--nude-rose-light)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <AnimateIn>
          <span className="section-label">Aplicação Prática</span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(26px, 3.5vw, 40px)',
            color: 'var(--text-primary)',
            fontWeight: 400,
            marginBottom: 16,
          }}>
            Veja o protocolo em ação
          </h2>
          <GoldDivider />
          <p style={{
            fontSize: 16,
            color: 'var(--text-secondary)',
            maxWidth: 540,
            margin: '24px auto 40px',
            fontWeight: 300,
            lineHeight: 1.8,
          }}>
            Veja na prática como o protocolo da LipoEscultura HD™ redefine contornos
            com precisão estratégica e entrega resultados visíveis.
          </p>
        </AnimateIn>

        <AnimateIn delay={200}>
          <div style={{
            background: 'var(--nude-rose)',
            borderRadius: 12,
            aspectRatio: '16/9',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            border: '1px solid rgba(198,169,108,0.1)',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, rgba(74,63,53,0.02), rgba(74,63,53,0.05))',
            }} />
            <div style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: 'var(--gold-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: '0 4px 24px rgba(198,169,108,0.3)',
              position: 'relative',
              zIndex: 1,
            }}>
              <PlayIcon />
            </div>
            <span style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 11,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: 'var(--text-light)',
              fontWeight: 500,
              position: 'relative',
              zIndex: 1,
            }}>
              ASSISTIR DEMONSTRAÇÃO
            </span>
          </div>
        </AnimateIn>

        <AnimateIn delay={300}>
          <div style={{ marginTop: 40 }}>
            <CTAButton>QUERO APRENDER ESTA TÉCNICA</CTAButton>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   7. QUEM SOU EU
   ═══════════════════════════════════════════════════════════════ */
function About() {
  return (
    <section style={{ background: 'var(--off-white)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">A Criadora</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              marginBottom: 16,
            }}>
              Quem está por trás do método
            </h2>
            <GoldDivider />
          </div>
        </AnimateIn>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 48,
          alignItems: 'center',
        }}>
          <AnimateIn delay={100}>
            <div style={{
              background: 'var(--nude-rose-light)',
              borderRadius: 12,
              aspectRatio: '3/4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(198,169,108,0.1)',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '30%',
                background: 'linear-gradient(to top, rgba(74,63,53,0.06), transparent)',
              }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: 'var(--nude-rose-medium)',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-light)', letterSpacing: 2, textTransform: 'uppercase' }}>
                  Foto Profissional
                </span>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={200}>
            <div>
              <p style={{
                fontSize: 15,
                color: 'var(--text-secondary)',
                lineHeight: 1.9,
                fontWeight: 300,
                marginBottom: 24,
              }}>
                Sou profissional da área da estética com anos de experiência prática em
                aplicação manual e desenvolvimento de protocolos estruturados de alta performance.
              </p>
              <p style={{
                fontSize: 15,
                color: 'var(--text-secondary)',
                lineHeight: 1.9,
                fontWeight: 300,
                marginBottom: 24,
              }}>
                A LipoEscultura HD™ nasceu da minha insatisfação com técnicas desorganizadas
                e resultados imprevisíveis. Decidi criar um sistema que unisse estratégia,
                precisão e replicabilidade em um único protocolo proprietário.
              </p>
              <p style={{
                fontSize: 15,
                color: 'var(--text-secondary)',
                lineHeight: 1.9,
                fontWeight: 300,
                marginBottom: 24,
              }}>
                Minha missão é transformar profissionais comuns em especialistas de alto valor,
                entregando não apenas conhecimento técnico, mas um sistema completo de
                posicionamento e resultados.
              </p>
              <p style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 18,
                color: 'var(--text-primary)',
                fontStyle: 'italic',
                fontWeight: 400,
                marginTop: 28,
                paddingTop: 24,
                borderTop: '1px solid rgba(198,169,108,0.15)',
              }}>
                "Eu não ensino técnicas isoladas. Eu entrego um sistema que transforma carreiras."
              </p>

              {/* Signature space */}
              <div style={{
                marginTop: 24,
                fontFamily: 'var(--font-serif)',
                fontSize: 20,
                color: 'var(--gold)',
                fontStyle: 'italic',
                opacity: 0.7,
              }}>
                — Assinatura
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   8. RESULTADOS
   ═══════════════════════════════════════════════════════════════ */
function Results() {
  return (
    <section style={{ background: 'var(--nude-rose-light)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Resultados</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              marginBottom: 16,
            }}>
              Resultados Visíveis. Método Estruturado.
            </h2>
            <GoldDivider />
            <p style={{
              fontSize: 16,
              color: 'var(--text-secondary)',
              maxWidth: 500,
              margin: '24px auto 0',
              fontWeight: 300,
            }}>
              Não são promessas. São transformações reais alcançadas através do protocolo.
            </p>
          </div>
        </AnimateIn>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 20,
        }}>
          {[1, 2, 3, 4, 5, 6].map((_, i) => (
            <AnimateIn key={i} delay={i * 80}>
              <div style={{
                background: 'var(--off-white)',
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid rgba(198,169,108,0.08)',
                boxShadow: 'var(--shadow-soft)',
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                }}>
                  <div style={{
                    aspectRatio: '1',
                    background: 'var(--nude-rose)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <span style={{ fontSize: 11, color: 'var(--text-light)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Antes</span>
                  </div>
                  <div style={{
                    aspectRatio: '1',
                    background: 'var(--nude-rose-medium)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <span style={{ fontSize: 11, color: 'var(--text-light)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Depois</span>
                  </div>
                </div>
                <div style={{ padding: '14px 16px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 2, marginBottom: 4 }}>
                    {[...Array(5)].map((_, j) => <StarIcon key={j} />)}
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text-light)', fontWeight: 300 }}>Resultado após protocolo completo</p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={600}>
          <p style={{
            textAlign: 'center',
            marginTop: 32,
            fontSize: 12,
            color: 'var(--text-light)',
            fontWeight: 300,
            fontStyle: 'italic',
          }}>
            Resultados podem variar conforme aplicação e contexto individual.
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   9. DEPOIMENTOS ESCRITOS
   ═══════════════════════════════════════════════════════════════ */
function WrittenTestimonials() {
  const deps = [
    { quote: 'Depois do método, minha agenda lotou completamente. Tenho lista de espera toda semana.', name: 'Mariana C.', city: 'São Paulo, SP', tag: 'Agenda Lotada' },
    { quote: 'Eu triplicei meu faturamento em 3 meses. O método me deu a segurança de cobrar mais.', name: 'Amanda K.', city: 'Curitiba, PR', tag: 'Faturamento 3x' },
    { quote: 'Sou reconhecida como referência na minha cidade. As clientes me procuram pelo diferencial.', name: 'Patrícia L.', city: 'Goiânia, GO', tag: 'Autoridade Local' },
    { quote: 'Nunca tive tanta segurança técnica na minha carreira. O protocolo muda tudo.', name: 'Roberta M.', city: 'Belo Horizonte, MG', tag: 'Segurança Técnica' },
    { quote: 'Comecei do zero e em 60 dias já estava atendendo. O método é claro e organizado.', name: 'Bianca F.', city: 'Rio de Janeiro, RJ', tag: 'Do Zero ao Resultado' },
    { quote: 'O investimento se pagou na primeira semana. Hoje minha renda é completamente outra.', name: 'Renata S.', city: 'Brasília, DF', tag: 'Retorno Rápido' },
  ];

  return (
    <section style={{ background: 'var(--off-white)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Depoimentos</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              marginBottom: 16,
            }}>
              O que dizem as profissionais formadas
            </h2>
            <GoldDivider />
          </div>
        </AnimateIn>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: 20,
        }}>
          {deps.map((d, i) => (
            <AnimateIn key={i} delay={i * 80}>
              <div style={{
                background: 'var(--nude-rose-light)',
                padding: '28px 24px',
                borderRadius: 10,
                border: '1px solid rgba(198,169,108,0.08)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}>
                <span style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, rgba(198,169,108,0.1), rgba(198,169,108,0.05))',
                  padding: '4px 12px',
                  borderRadius: 20,
                  display: 'inline-block',
                  marginBottom: 16,
                  alignSelf: 'flex-start',
                }}>
                  {d.tag}
                </span>
                <div style={{ display: 'flex', gap: 2, marginBottom: 14 }}>
                  {[...Array(5)].map((_, j) => <StarIcon key={j} />)}
                </div>
                <p style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 16,
                  color: 'var(--text-primary)',
                  fontStyle: 'italic',
                  lineHeight: 1.6,
                  flex: 1,
                  marginBottom: 16,
                }}>
                  "{d.quote}"
                </p>
                <div style={{ borderTop: '1px solid rgba(198,169,108,0.1)', paddingTop: 14 }}>
                  <p style={{ fontSize: 13, color: 'var(--gold-dark)', fontWeight: 500 }}>{d.name}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-light)', fontWeight: 300 }}>{d.city}</p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   10. PARA QUEM É
   ═══════════════════════════════════════════════════════════════ */
function ForWhom() {
  const items = [
    'Profissionais que querem diferenciação real e não apenas mais um certificado',
    'Quem deseja aumentar significativamente o faturamento mensal',
    'Quem quer ser reconhecida como autoridade e referência na sua cidade',
    'Quem busca padronização de resultados com segurança técnica',
    'Quem quer transformar clientes em promotoras do seu trabalho',
    'Quem está começando e quer iniciar já com um método estruturado',
  ];

  return (
    <section style={{ background: 'var(--nude-rose-light)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <AnimateIn>
          <span className="section-label">Para Você</span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(26px, 3.5vw, 40px)',
            color: 'var(--text-primary)',
            fontWeight: 400,
            marginBottom: 16,
          }}>
            Para quem é a LipoEscultura HD™
          </h2>
          <GoldDivider />
        </AnimateIn>

        <div style={{ marginTop: 48, display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'left' }}>
          {items.map((item, i) => (
            <AnimateIn key={i} delay={i * 80}>
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 16,
                padding: '18px 24px',
                background: 'var(--off-white)',
                borderRadius: 8,
                border: '1px solid rgba(198,169,108,0.06)',
              }}>
                <div style={{ marginTop: 2, flexShrink: 0 }}>
                  <CheckIcon />
                </div>
                <span style={{ fontSize: 15, color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.6 }}>
                  {item}
                </span>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={600}>
          <div style={{ marginTop: 40 }}>
            <CTAButton>QUERO ACESSAR AGORA</CTAButton>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   11. BÔNUS
   ═══════════════════════════════════════════════════════════════ */
function Bonuses() {
  const bonuses = [
    { title: 'Protocolo Avançado de Definição HD', desc: 'Protocolo extra com sequências avançadas para potencializar resultados em áreas específicas de alta complexidade.', value: 'R$ 297' },
    { title: 'Guia de Precificação Premium', desc: 'Estratégia completa para precificar seus serviços com margem alta, sem perder clientes. Tabelas prontas e scripts de apresentação.', value: 'R$ 197' },
    { title: 'Estratégia de Agenda Lotada', desc: 'Plano prático para lotar sua agenda em até 60 dias usando estratégias orgânicas e posicionamento estratégico.', value: 'R$ 247' },
    { title: 'Scripts de Autoridade', desc: 'Modelos prontos de comunicação para redes sociais, WhatsApp e atendimento que posicionam você como especialista.', value: 'R$ 147' },
    { title: 'Checklist de Aplicação Segura', desc: 'Guia completo de segurança e boas práticas para cada sessão. Avaliação, contraindicações e protocolos de cuidado.', value: 'R$ 97' },
  ];

  return (
    <section style={{ background: 'var(--off-white)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 840, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Bônus Exclusivos</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              marginBottom: 16,
            }}>
              Além do método, você recebe
            </h2>
            <GoldDivider />
          </div>
        </AnimateIn>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {bonuses.map((b, i) => (
            <AnimateIn key={i} delay={i * 80}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 20,
                padding: '24px 28px',
                background: 'var(--nude-rose-light)',
                borderRadius: 10,
                border: '1px solid rgba(198,169,108,0.08)',
                flexWrap: 'wrap',
              }}>
                <div style={{ flex: 1, minWidth: 240 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <DiamondIcon />
                    <h3 style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 18,
                      color: 'var(--text-primary)',
                      fontWeight: 500,
                    }}>{b.title}</h3>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.7, paddingLeft: 30 }}>
                    {b.desc}
                  </p>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-light)', fontWeight: 300 }}>Valor:</span>
                  <span style={{
                    display: 'block',
                    fontFamily: 'var(--font-serif)',
                    fontSize: 20,
                    color: 'var(--gold-dark)',
                    fontWeight: 500,
                    textDecoration: 'line-through',
                    opacity: 0.6,
                  }}>{b.value}</span>
                  <span style={{
                    fontSize: 12,
                    color: 'var(--gold)',
                    fontWeight: 600,
                    letterSpacing: 1,
                  }}>INCLUSO</span>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={500}>
          <div style={{
            marginTop: 40,
            textAlign: 'center',
            padding: '24px',
            background: 'linear-gradient(135deg, rgba(198,169,108,0.06), rgba(198,169,108,0.02))',
            borderRadius: 10,
            border: '1px solid rgba(198,169,108,0.1)',
          }}>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300 }}>
              Valor total dos bônus: <span style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 22,
                color: 'var(--gold-dark)',
                fontWeight: 500,
                textDecoration: 'line-through',
                margin: '0 6px',
              }}>R$ 985</span>
              <span style={{ color: 'var(--gold)', fontWeight: 600 }}>— Inclusos gratuitamente</span>
            </p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   12. ANCORAGEM DE VALOR
   ═══════════════════════════════════════════════════════════════ */
function ValueAnchoring() {
  return (
    <section style={{ background: 'var(--nude-rose-light)', padding: '80px 24px' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <AnimateIn>
          <p style={{
            fontSize: 16,
            color: 'var(--text-secondary)',
            lineHeight: 1.8,
            fontWeight: 300,
            marginBottom: 24,
          }}>
            Se você fosse investir em formações separadas para dominar técnica,
            protocolo, posicionamento, precificação e estratégia de clientes…
          </p>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(28px, 4vw, 44px)',
            color: 'var(--text-primary)',
            textDecoration: 'line-through',
            opacity: 0.4,
            marginBottom: 8,
          }}>
            R$ 2.985
          </p>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(20px, 2.5vw, 28px)',
            color: 'var(--text-primary)',
            fontWeight: 400,
            fontStyle: 'italic',
          }}>
            Mas hoje, você acessa tudo por uma fração desse valor.
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   13. PLANOS DE INVESTIMENTO
   ═══════════════════════════════════════════════════════════════ */
function Plans() {
  return (
    <section id="planos" style={{ background: 'var(--off-white)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Investimento</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              marginBottom: 16,
            }}>
              Escolha seu plano
            </h2>
            <GoldDivider />
          </div>
        </AnimateIn>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20,
          alignItems: 'stretch',
        }}>
          {/* Plano Essencial */}
          <AnimateIn delay={0}>
            <div style={{
              background: 'var(--nude-rose-light)',
              borderRadius: 12,
              padding: '40px 32px',
              border: '1px solid rgba(198,169,108,0.1)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.3s ease',
            }}>
              <span style={{
                fontSize: 11,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: 'var(--text-light)',
                fontWeight: 500,
                marginBottom: 8,
              }}>Plano</span>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 28,
                color: 'var(--text-primary)',
                fontWeight: 400,
                marginBottom: 24,
              }}>Essencial</h3>

              <div style={{ marginBottom: 28 }}>
                <span style={{ fontSize: 14, color: 'var(--text-light)', fontWeight: 300 }}>Por apenas</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>R$</span>
                  <span style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 48,
                    color: 'var(--text-primary)',
                    fontWeight: 400,
                    lineHeight: 1,
                  }}>97</span>
                </div>
                <span style={{ fontSize: 13, color: 'var(--text-light)', fontWeight: 300 }}>ou 12x de R$ 9,70</span>
              </div>

              <div style={{
                borderTop: '1px solid rgba(198,169,108,0.1)',
                paddingTop: 24,
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginBottom: 28,
              }}>
                {[
                  'Módulos 1 a 4 completos',
                  'Protocolo estruturado base',
                  'Material de apoio digital',
                  'Acesso por 12 meses',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckIcon />
                    <span style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300 }}>{item}</span>
                  </div>
                ))}
              </div>

              <a href="#" className="cta-button" style={{
                width: '100%',
                justifyContent: 'center',
                padding: '16px 24px',
                fontSize: 12,
                background: 'transparent',
                color: 'var(--gold-dark)',
                border: '2px solid var(--gold)',
                boxShadow: 'none',
                textShadow: 'none',
              }}>
                QUERO COMEÇAR
              </a>
            </div>
          </AnimateIn>

          {/* Plano Profissional - DESTAQUE */}
          <AnimateIn delay={100}>
            <div style={{
              background: 'var(--text-primary)',
              borderRadius: 12,
              padding: '40px 32px',
              border: '2px solid var(--gold)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              transform: 'scale(1.03)',
              boxShadow: '0 12px 48px rgba(74,63,53,0.15)',
            }}>
              {/* Badge */}
              <div style={{
                position: 'absolute',
                top: -14,
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'var(--gold-gradient)',
                padding: '6px 24px',
                borderRadius: 20,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: '#fff',
                whiteSpace: 'nowrap',
              }}>
                MAIS ESCOLHIDO
              </div>

              <span style={{
                fontSize: 11,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: 'var(--gold-light)',
                fontWeight: 500,
                marginBottom: 8,
              }}>Plano</span>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 28,
                color: '#FFFCF9',
                fontWeight: 400,
                marginBottom: 24,
              }}>Profissional</h3>

              <div style={{ marginBottom: 28 }}>
                <span style={{ fontSize: 14, color: 'rgba(255,252,249,0.5)', fontWeight: 300 }}>Por apenas</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
                  <span style={{ fontSize: 14, color: 'var(--gold-light)' }}>R$</span>
                  <span style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 48,
                    color: '#FFFCF9',
                    fontWeight: 400,
                    lineHeight: 1,
                  }}>197</span>
                </div>
                <span style={{ fontSize: 13, color: 'rgba(255,252,249,0.4)', fontWeight: 300 }}>ou 12x de R$ 19,70</span>
              </div>

              <div style={{
                borderTop: '1px solid rgba(198,169,108,0.2)',
                paddingTop: 24,
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginBottom: 28,
              }}>
                {[
                  'Todos os 6 módulos completos',
                  'Protocolo HD avançado',
                  'Todos os 5 bônus inclusos',
                  'Certificado digital de conclusão',
                  'Suporte por 90 dias',
                  'Acesso por 24 meses',
                  'Atualizações futuras inclusas',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold-light)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span style={{ fontSize: 14, color: 'rgba(255,252,249,0.8)', fontWeight: 300 }}>{item}</span>
                  </div>
                ))}
              </div>

              <a href="#" className="cta-button" style={{
                width: '100%',
                justifyContent: 'center',
                padding: '18px 24px',
                fontSize: 13,
              }}>
                QUERO O PROFISSIONAL
              </a>
            </div>
          </AnimateIn>

          {/* Plano Elite */}
          <AnimateIn delay={200}>
            <div style={{
              background: 'var(--nude-rose-light)',
              borderRadius: 12,
              padding: '40px 32px',
              border: '1px solid rgba(198,169,108,0.1)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.3s ease',
            }}>
              <span style={{
                fontSize: 11,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: 'var(--text-light)',
                fontWeight: 500,
                marginBottom: 8,
              }}>Plano</span>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 28,
                color: 'var(--text-primary)',
                fontWeight: 400,
                marginBottom: 24,
              }}>Elite</h3>

              <div style={{ marginBottom: 28 }}>
                <span style={{ fontSize: 14, color: 'var(--text-light)', fontWeight: 300 }}>Por apenas</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>R$</span>
                  <span style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 48,
                    color: 'var(--text-primary)',
                    fontWeight: 400,
                    lineHeight: 1,
                  }}>297</span>
                </div>
                <span style={{ fontSize: 13, color: 'var(--text-light)', fontWeight: 300 }}>ou 12x de R$ 29,70</span>
              </div>

              <div style={{
                borderTop: '1px solid rgba(198,169,108,0.1)',
                paddingTop: 24,
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginBottom: 28,
              }}>
                {[
                  'Tudo do Plano Profissional',
                  'Mentoria em grupo exclusiva',
                  'Encontro ao vivo mensal',
                  'Estratégia de captação de clientes',
                  'Roteiro de divulgação premium',
                  'Acesso vitalício',
                  'Grupo VIP de networking',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckIcon />
                    <span style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300 }}>{item}</span>
                  </div>
                ))}
              </div>

              <a href="#" className="cta-button" style={{
                width: '100%',
                justifyContent: 'center',
                padding: '16px 24px',
                fontSize: 12,
                background: 'transparent',
                color: 'var(--gold-dark)',
                border: '2px solid var(--gold)',
                boxShadow: 'none',
                textShadow: 'none',
              }}>
                QUERO O ELITE
              </a>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   14. GARANTIA
   ═══════════════════════════════════════════════════════════════ */
function Guarantee() {
  return (
    <section style={{ background: 'var(--nude-rose-light)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
        <AnimateIn>
          <div style={{
            background: 'var(--off-white)',
            padding: '48px 40px',
            borderRadius: 12,
            border: '1px solid rgba(198,169,108,0.12)',
            boxShadow: 'var(--shadow-card)',
          }}>
            <ShieldIcon />
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(24px, 3vw, 34px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              margin: '20px 0 8px',
            }}>
              Garantia de 7 Dias
            </h2>
            <div style={{ width: 40, height: 1, background: 'var(--gold)', margin: '0 auto 24px', opacity: 0.5 }} />
            <p style={{
              fontSize: 15,
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              fontWeight: 300,
              marginBottom: 16,
            }}>
              Você pode acessar todo o conteúdo, explorar o método e vivenciar
              a experiência completa. Se dentro de 7 dias sentir que não é para você,
              basta solicitar o reembolso.
            </p>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 18,
              color: 'var(--text-primary)',
              fontStyle: 'italic',
              fontWeight: 400,
              marginTop: 20,
            }}>
              Sem perguntas. Sem burocracia. Sem risco.
            </p>
            <p style={{
              fontSize: 13,
              color: 'var(--text-light)',
              fontWeight: 300,
              marginTop: 20,
            }}>
              Conforme legislação vigente para compras online (CDC Art. 49).
            </p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   15. FAQ
   ═══════════════════════════════════════════════════════════════ */
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Preciso ter experiência prévia?',
      a: 'Não. O método foi estruturado do zero ao avançado. Mesmo que você nunca tenha trabalhado na área, o protocolo te guia passo a passo até a aplicação profissional com segurança.',
    },
    {
      q: 'Em quanto tempo vejo resultados?',
      a: 'Alunas que seguem o protocolo relatam capacidade de aplicação segura já nas primeiras semanas. Resultados de posicionamento e faturamento dependem da dedicação individual, mas o método acelera significativamente o processo.',
    },
    {
      q: 'O acesso é online?',
      a: 'Sim, 100% online. Você acessa de qualquer lugar, no seu ritmo, pelo celular, tablet ou computador. O conteúdo fica disponível conforme o período do seu plano.',
    },
    {
      q: 'Terei suporte durante a formação?',
      a: 'Sim. Nos planos Profissional e Elite, você conta com suporte dedicado para esclarecer dúvidas técnicas e receber orientação sobre aplicação do protocolo.',
    },
    {
      q: 'Recebo certificado?',
      a: 'Sim. Os planos Profissional e Elite incluem certificado digital de conclusão, que pode ser utilizado para posicionamento profissional e fortalecimento da sua autoridade.',
    },
    {
      q: 'O método substitui uma formação regulamentada?',
      a: 'A LipoEscultura HD™ é uma capacitação técnica complementar. Não substitui formações regulamentadas por órgãos oficiais. É um sistema de aprimoramento técnico e posicionamento profissional.',
    },
  ];

  return (
    <section style={{ background: 'var(--off-white)', padding: '100px 24px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Dúvidas</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              marginBottom: 16,
            }}>
              Perguntas frequentes
            </h2>
            <GoldDivider />
          </div>
        </AnimateIn>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {faqs.map((faq, i) => (
            <AnimateIn key={i} delay={i * 60}>
              <div style={{
                background: 'var(--nude-rose-light)',
                borderRadius: 10,
                border: '1px solid rgba(198,169,108,0.06)',
                overflow: 'hidden',
              }}>
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  style={{
                    width: '100%',
                    padding: '22px 28px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 16,
                    textAlign: 'left',
                  }}
                >
                  <span style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 17,
                    color: 'var(--text-primary)',
                    fontWeight: 500,
                  }}>
                    {faq.q}
                  </span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--gold)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      transform: openIndex === i ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      flexShrink: 0,
                    }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div style={{
                  maxHeight: openIndex === i ? 200 : 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.4s ease',
                }}>
                  <p style={{
                    padding: '0 28px 22px',
                    fontSize: 14,
                    color: 'var(--text-secondary)',
                    fontWeight: 300,
                    lineHeight: 1.8,
                  }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   16. CTA FINAL
   ═══════════════════════════════════════════════════════════════ */
function FinalCTA() {
  return (
    <section style={{
      background: 'var(--text-primary)',
      padding: '100px 24px',
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <AnimateIn>
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: 'var(--gold)',
            display: 'block',
            marginBottom: 20,
          }}>
            Sua Transformação Começa Aqui
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(26px, 3.5vw, 40px)',
            color: '#FFFCF9',
            fontWeight: 400,
            marginBottom: 20,
            lineHeight: 1.3,
          }}>
            Domine o protocolo que redefine carreiras e transforma resultados.
          </h2>
          <div style={{ width: 40, height: 1, background: 'var(--gold)', margin: '0 auto 24px', opacity: 0.5 }} />
          <p style={{
            fontSize: 16,
            color: 'rgba(255,252,249,0.6)',
            lineHeight: 1.8,
            fontWeight: 300,
            marginBottom: 40,
          }}>
            A LipoEscultura HD™ não é mais uma formação genérica.<br />
            É o sistema que vai posicionar você como especialista de alto valor.
          </p>
          <CTAButton size="large">QUERO ACESSAR A LIPOESCULTURA HD™</CTAButton>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   17. HEADER (Minimal floating)
   ═══════════════════════════════════════════════════════════════ */
function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: scrolled ? '14px 24px' : '20px 24px',
      background: scrolled ? 'rgba(255,252,249,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(198,169,108,0.08)' : 'none',
      transition: 'all 0.4s ease',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <div style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 18,
        color: 'var(--text-primary)',
        fontWeight: 400,
        letterSpacing: 1,
      }}>
        LipoEscultura <span style={{
          fontSize: 16,
          color: 'var(--gold)',
        }}>HD</span>
        <span style={{ fontSize: 10, verticalAlign: 'super', color: 'var(--gold)', marginLeft: 2 }}>™</span>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════
   18. FOOTER
   ═══════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{
      background: 'var(--nude-rose)',
      padding: '48px 24px',
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <div style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 20,
          color: 'var(--text-primary)',
          marginBottom: 24,
        }}>
          LipoEscultura <span style={{ color: 'var(--gold)' }}>HD</span>
          <span style={{ fontSize: 10, verticalAlign: 'super', color: 'var(--gold)', marginLeft: 2 }}>™</span>
        </div>

        {/* Social */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 32 }}>
          <a href="#" style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'var(--off-white)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a href="#" style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'var(--off-white)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </a>
        </div>

        {/* Legal */}
        <div style={{
          borderTop: '1px solid rgba(198,169,108,0.12)',
          paddingTop: 24,
        }}>
          <p style={{
            fontSize: 12,
            color: 'var(--text-light)',
            lineHeight: 1.9,
            fontWeight: 300,
            maxWidth: 520,
            margin: '0 auto',
          }}>
            O Método LipoEscultura HD™ é uma capacitação técnica de aplicação manual.
            Não substitui formação regulamentada. Não realiza diagnóstico.
            Não promete resultados específicos. Não garante ganhos financeiros.
            Resultados dependem da aplicação individual.
            Conteúdo protegido por direitos autorais.
          </p>
          <p style={{
            fontSize: 11,
            color: 'var(--text-light)',
            marginTop: 20,
            fontWeight: 300,
            opacity: 0.7,
          }}>
            © {new Date().getFullYear()} LipoEscultura HD™ — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════
   APP — COMPOSIÇÃO FINAL
   ═══════════════════════════════════════════════════════════════ */
export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Identification />
      <Mechanism />
      <VideoSection />
      <SocialProof />
      <Modules />
      <About />
      <Results />
      <WrittenTestimonials />
      <ForWhom />
      <Bonuses />
      <ValueAnchoring />
      <Plans />
      <Guarantee />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}
