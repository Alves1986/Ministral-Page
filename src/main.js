import './style.css';

const env = import.meta.env || {};
const COMPANY_NAME = env.VITE_COMPANY_NAME || 'Ministral Tecnologia [Configurável via VITE_COMPANY_NAME]';
const COMPANY_CNPJ = env.VITE_COMPANY_CNPJ || '00.000.000/0001-00 [Configurável via VITE_COMPANY_CNPJ]';
const COMPANY_ADDRESS = env.VITE_COMPANY_ADDRESS || 'Endereço comercial configurável via VITE_COMPANY_ADDRESS';
const DPO_EMAIL = env.VITE_DPO_EMAIL || 'suporte@ministral.app';
const SUPPORT_EMAIL = env.VITE_SUPPORT_EMAIL || 'suporte@ministral.app';
const LEGAL_VERSION = 'v2026.11';
const COOKIE_STORAGE_KEY = 'ministral_lp_cookie_consent_v1';

const icon = (name, size = 20) => {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUp: '<path d="m5 12 7-7 7 7M12 19V5"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    shield: '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    spark: '<path d="m12 3-1.5 5.5L5 10l5.5 1.5L12 17l1.5-5.5L19 10l-5.5-1.5L12 3ZM19 16l-.7 2.3L16 19l2.3.7L19 22l.7-2.3L22 19l-2.3-.7L19 16Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    trend: '<path d="M3 17 9 11l4 4 8-9"/><path d="M17 6h4v4"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    external: '<path d="M14 3h7v7M10 14 21 3M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    heart: '<path d="M20.8 8.6c0 5.4-8.8 10.4-8.8 10.4S3.2 14 3.2 8.6A4.6 4.6 0 0 1 12 6.3a4.6 4.6 0 0 1 8.8 2.3Z"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
};

const whatsappIcon = (size = 22) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>`;

const navItems = [
  ['Como funciona', '#como-funciona'],
  ['Recursos', '#recursos'],
  ['Planos', '#assinar'],
  ['Casos de uso', '#casos-de-uso'],
  ['Dúvidas', '#faq']
];

const featureCards = [
  {
    number: '01',
    title: 'Quem não pode, troca direto',
    text: 'Quem não pode servir troca com outro da equipe, sem esperar aprovação do líder. A escala se atualiza na hora.',
    icon: 'calendar',
    tone: 'ouro',
    quadro: true
  },
  {
    number: '02',
    title: 'Todos os ministérios, um só lugar',
    text: 'Louvor, recepção, infantil e mídia: membros e ausências na mesma visão.',
    icon: 'users',
    tone: 'navy'
  },
  {
    number: '03',
    title: 'Presença que vira reconhecimento',
    text: 'Confirmação de presença, destaques com GloryCoins e IA da saúde do ministério.',
    icon: 'spark',
    tone: 'navy'
  }
];

const useCases = [
  {
    badge: 'LP',
    tone: 'avatar-ouro',
    cardClass: '',
    role: 'Liderança Pastoral',
    context: 'Visão de múltiplos ministérios',
    description: 'Listas em grupos viram um painel único de escalas e confirmações da semana.'
  },
  {
    badge: 'CV',
    tone: 'avatar-navy',
    cardClass: 'testimonial-card-blue',
    role: 'Coordenação de Voluntários',
    context: 'Prevenção de conflitos de agenda',
    description: 'Choques de horário aparecem antes de publicar a escala.'
  },
  {
    badge: 'LL',
    tone: 'avatar-creme',
    cardClass: 'testimonial-card-sand',
    role: 'Liderança de Louvor',
    context: 'Repertório e funções integrados',
    description: 'Músicas, tonalidades e escalados no mesmo evento.'
  }
];

const faqs = [
  ['O Ministral serve para qualquer tipo de equipe?', 'O Ministral foi pensado para igrejas e organizações que trabalham com voluntários, escalas e responsabilidades recorrentes. A configuração acompanha o tamanho e a dinâmica da sua operação.'],
  ['Preciso instalar algum programa?', 'Não. O Ministral é um aplicativo web: você acessa pelo navegador, do computador ou do celular, sem instalação complexa.'],
  ['Como funciona a parte de pagamentos e renovação?', 'Os planos pagos (Pro por R$ 49,00/mês e Enterprise por R$ 99,00/mês) possuem preço final transparente, sem taxas ocultas ou fidelidade, com renovação mensal automática processada via Asaas. Você recebe aviso antes da renovação.'],
  ['Como funcionam o cancelamento e o reembolso de 7 dias (CDC Art. 49)?', 'Você pode cancelar sua assinatura a qualquer momento diretamente dentro do aplicativo (menu Meu Plano > Gerenciar / Cancelar Assinatura), sem multa e sem precisar falar com atendente, ou pelo suporte se preferir. Conforme o Art. 49 do Código de Defesa do Consumidor, você tem 7 dias corridos após a primeira cobrança para desistir da contratação e receber reembolso integral (100%).'],
  ['O pagamento via Asaas é seguro?', 'Sim. O pagamento acontece no ambiente seguro de checkout do Asaas (instituição de pagamento regulada pelo Banco Central), separado da área de gestão do Ministral. O Ministral não armazena números completos de cartão de crédito.'],
  ['Como funcionam os 3 meses gratuitos no Plano Enterprise?', 'Ao cadastrar uma nova organização, o Plano Enterprise completo já entra liberado automaticamente por 3 meses gratuitos, sem exigir cartão de crédito e sem cobrança automática ao final. Durante os 3 meses, sua igreja tem acesso irrestrito: membros e ministérios ilimitados, múltiplos administradores, relatórios avançados, notificações Push e IA avançada ilimitada.'],
  ['O que acontece após os 3 meses gratuitos?', 'Não há cobrança automática. Ao final dos 3 meses gratuitos no Plano Enterprise, você escolhe livremente dentro do aplicativo se deseja manter o Plano Enterprise (R$ 99,00/mês) ou migrar para o Plano Pro (R$ 49,00/mês), de acordo com a realidade da sua equipe.'],
  ['Como meus dados pessoais e o uso de IA são protegidos (LGPD)?', 'Seguimos a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Coletamos apenas os dados necessários para a operação, não vendemos dados a terceiros e não utilizamos seus dados para treinar modelos públicos de Inteligência Artificial. No painel do app (Meu Perfil > Privacidade LGPD), você pode baixar todos os seus dados em JSON/CSV ou excluir sua conta definitivamente a qualquer momento.']
];

const pricingCards = [
  {
    name: 'Enterprise Free',
    badge: 'liberado no cadastro',
    price: 'Grátis',
    suffix: 'por 3 meses',
    description: 'Plano Enterprise completo para novas organizações · sem cartão de crédito',
    checkout: 'https://ministral.app/?register=true',
    ctaLabel: 'Liberar 3 meses grátis',
    buttonClass: 'button-dark',
    tone: 'trial',
    featured: true,
    legalNote: 'Sem cobrança automática ao fim dos 3 meses gratuitos.',
    features: ['Plano Enterprise já liberado ao entrar', 'Membros e ministérios ilimitados', 'Múltiplos administradores', 'Editor de Escala completo e Regras de conflitos', 'Disponibilidade inteligente e Avisos', 'Ranking e Destaques (GloryCoins)', 'Relatórios avançados e customizados', 'Repertório com YouTube e Notificações Push', 'IA Avançada ilimitada (sem uso para treino)', 'Exportação completa de dados (JSON/CSV)'],
    unavailable: []
  },
  {
    name: 'Pro',
    price: 'R$ 49,00',
    suffix: '/mês',
    description: 'Para continuar após o período grátis em equipes em crescimento · sem taxas ocultas',
    checkout: 'https://www.asaas.com/000/c/5ag05of6an6oi6w7',
    ctaLabel: 'Assinar Plano Pro',
    buttonClass: 'button-light',
    tone: 'pro',
    legalNote: 'Renovação mensal automática. Cancele em 1 clique no app. Reembolso integral em até 7 dias (CDC Art. 49).',
    features: ['Até 50 membros por ministério', 'Até 3 ministérios', 'Editor de Escala completo', 'Relatórios Mensais completos', 'Relatório de Disponibilidade', 'Regras de Escala (conflitos)', 'Repertório integrado com YouTube', 'Notificações Push', 'IA Avançada (Gemini — sem uso para treino)', 'Suporte via WhatsApp'],
    unavailable: []
  },
  {
    name: 'Enterprise',
    badge: 'assinatura mensal',
    price: 'R$ 99,00',
    suffix: '/mês',
    description: 'Controle ilimitado e atendimento dedicado · cobrança imediata via Asaas',
    checkout: 'https://www.asaas.com/000/c/x6no3kwe2ylb4a13',
    ctaLabel: 'Assinar Enterprise',
    buttonClass: 'button-light',
    tone: 'enterprise',
    legalNote: 'Cobrança mensal automática via Asaas (sem trial). Cancele em 1 clique no app. Reembolso integral em 7 dias (CDC Art. 49). Novas organizações: cadastre-se grátis e ganhe 3 meses Enterprise no plano "Enterprise Free".',
    features: ['Membros ilimitados', 'Ministérios ilimitados', 'Múltiplos administradores', 'Relatórios avançados e customizados', 'Suporte dedicado WhatsApp/Call', 'Orientação de implantação para equipe', 'Atendimento prioritário em horário comercial', 'Exportação completa de dados (JSON/CSV)'],
    unavailable: []
  }
];

const app = document.querySelector('#app');

app.innerHTML = `
  <a class="skip-link" href="#top">Pular para o conteúdo principal</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="wordmark" href="#top" aria-label="Ministral, início">
        <span class="brand-lockup"><span class="logo-crop"><img src="/ministral-logo-official.png" alt="" width="512" height="512" /></span><span>ministral</span></span>
      </a>
      <nav class="desktop-nav" aria-label="Navegação principal">
        ${navItems.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <a class="login-link" href="https://ministral.app" target="_blank" rel="noreferrer">Acessar sistema ${icon('external', 15)}</a>
        <a class="button button-ouro button-small" href="https://ministral.app/?register=true" target="_blank" rel="noreferrer">Liberar 3 meses grátis</a>
      </div>
      <a class="button button-ouro header-cta-mobile" href="https://ministral.app/?register=true" target="_blank" rel="noreferrer">3 meses grátis</a>
      <button class="mobile-menu-button" type="button" aria-label="Abrir menu" aria-expanded="false">${icon('menu', 23)}</button>
    </div>
    <div class="mobile-nav" aria-hidden="true">
      ${navItems.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}
      <a href="https://ministral.app" target="_blank" rel="noreferrer">Acessar sistema ${icon('external', 15)}</a>
      <a class="button button-ouro" href="https://ministral.app/?register=true" target="_blank" rel="noreferrer">Liberar 3 meses grátis ${icon('arrow', 16)}</a>
    </div>
  </header>

  <main id="top" tabindex="-1">
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-mark"></span> Gestão de ministérios de igreja</div>
          <h1>A escala da igreja inteira, <em>pronta sem planilha.</em></h1>
          <p class="hero-lead">Todos os ministérios num só lugar. Quem não pode, troca direto — sem aprovação do líder.</p>
          <div class="hero-actions">
            <a class="button button-ouro" data-cta="principal" href="https://ministral.app/?register=true" target="_blank" rel="noreferrer">Liberar 3 meses grátis ${icon('arrow', 18)}</a>
            <a class="text-link" href="#como-funciona">Ver como funciona <span>${icon('arrow', 16)}</span></a>
          </div>
          <div class="hero-note"><span class="note-check">${icon('check', 13)}</span> Sem cartão · sem cobrança automática</div>
        </div>
        <div class="hero-visual">
          <div class="quadro" role="img" aria-label="Quadro de escalas do Ministral: louvor, recepção, infantil e mídia confirmados para o culto de domingo">
            <svg viewBox="0 0 520 430" aria-hidden="true">
              <rect width="520" height="430" rx="16" fill="#0A1830"/>
              <rect width="520" height="430" rx="16" fill="url(#luzQuadro)"/>
              <defs>
                <radialGradient id="luzQuadro" cx="50%" cy="0%" r="80%">
                  <stop offset="0%" stop-color="#D6B25E" stop-opacity=".22"/><stop offset="60%" stop-color="#D6B25E" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="ouroQuadro" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#EBD193"/><stop offset="100%" stop-color="#B8933F"/>
                </linearGradient>
              </defs>
              <text x="36" y="54" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="3" fill="#D6B25E">DOMINGO · CULTO DA NOITE</text>
              <text x="36" y="92" font-family="Inter, Arial, sans-serif" font-size="27" font-weight="700" fill="#F5F7FC">Escala da semana</text>
              ${[['Louvor','8 confirmados',1],['Recepção','4 confirmados',1],['Infantil','6 confirmados',1],['Mídia','3 confirmados',1]].map(([nome,detalhe],i)=>`
              <g>
                <rect x="36" y="${122+i*66}" width="448" height="52" rx="14" fill="rgba(245,247,252,.06)" stroke="rgba(214,178,94,.3)"/>
                <circle cx="66" cy="${148+i*66}" r="13" fill="url(#ouroQuadro)"/>
                <path d="m60 ${148+i*66} 4 4 8-8" stroke="#0A1830" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                <text x="94" y="${143+i*66}" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="700" fill="#F5F7FC">${nome}</text>
                <text x="94" y="${164+i*66}" font-family="Inter, Arial, sans-serif" font-size="14" fill="#A9BAD6">${detalhe}</text>
                <circle cx="448" cy="${148+i*66}" r="5" fill="#D6B25E"/>
              </g>`).join('')}
            </svg>
          </div>
          <div class="quadro-selos">
            <span>${icon('check', 16)} Troca sem aprovação do líder</span>
            <span>${icon('spark', 16)} GloryCoins de presença</span>
          </div>
        </div>
      </div>
    </section>

    <section class="statement section-pad" id="como-funciona">
      <div class="container statement-inner reveal">
        <div class="fio-ouro"></div>
        <h2>Planilha resolve uma vez. <em>O Ministral resolve toda semana.</em></h2>
        <p>Quando alguém falta, a informação se espalha e o improviso custa o culto. Aqui, a escala se organiza antes de o problema aparecer.</p>
      </div>
    </section>

    <section class="features-section section-clara section-pad" id="recursos">
      <div class="container">
        <div class="section-heading"><div><div class="eyebrow"><span class="eyebrow-mark"></span> O que muda na prática</div><h2>Clareza para organizar.<br/><em>Tranquilidade para conduzir.</em></h2></div><p>A escala da igreja inteira, num lugar só.</p></div>
        <div class="feature-grid">${featureCards.map((card) => `<article class="feature-card reveal"><div class="feature-top"><span class="feature-number">${card.number}</span><span class="feature-icon">${icon(card.icon, 24)}</span></div><h3>${card.title}</h3><p>${card.text}</p>${card.quadro ? `<div class="mini-quadro" role="img" aria-label="Exemplo de troca direta: Ana não pode servir no domingo, Pedro entra no lugar e a escala é atualizada na hora, sem aprovação do líder"><svg viewBox="0 0 380 132"><rect x="6" y="6" width="368" height="54" rx="13" fill="rgba(245,247,252,.07)" stroke="rgba(214,178,94,.35)"/><circle cx="36" cy="33" r="12" fill="none" stroke="#D6B25E" stroke-width="2.4"/><path d="M30 33h12M37 27l6 6-6 6" stroke="#D6B25E" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="60" y="29" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700" fill="#F5F7FC">Domingo · Louvor</text><text x="60" y="49" font-family="Inter, Arial, sans-serif" font-size="14" fill="#A9BAD6">Ana não pode · Pedro entra no lugar</text><rect x="6" y="72" width="368" height="54" rx="13" fill="rgba(214,178,94,.14)" stroke="rgba(214,178,94,.55)"/><circle cx="36" cy="99" r="12" fill="#D6B25E"/><path d="m30.5 99 4 4 7.5-7.5" stroke="#0A1830" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="60" y="95" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700" fill="#F5F7FC">Troca aceita</text><text x="60" y="115" font-family="Inter, Arial, sans-serif" font-size="14" fill="#C7D2E8">Escala atualizada na hora, sem o líder</text></svg></div>` : ''}</article>`).join('')}</div>
        <div class="recursos-cta"><a class="button button-dark" data-cta href="https://ministral.app/?register=true" target="_blank" rel="noreferrer">Liberar 3 meses grátis ${icon('arrow', 17)}</a></div>
      </div>
    </section>

    <section class="steps-section section-pad">
      <div class="container steps-grid">
        <div class="steps-intro reveal"><div class="eyebrow"><span class="eyebrow-mark"></span> Como funciona</div><h2>Do caos da semana a um fluxo que <em>você enxerga.</em></h2><p>Comece com o que você já faz hoje.</p><a class="button button-outline" data-cta href="https://ministral.app/?register=true" target="_blank" rel="noreferrer">Liberar 3 meses grátis ${icon('arrow', 17)}</a></div>
        <div class="steps-list">
          <div class="step-item reveal"><span class="step-number">1</span><div><h3>Cadastre sua igreja</h3><p>3 meses grátis no Enterprise, sem cartão.</p></div></div>
          <div class="step-item reveal"><span class="step-number">2</span><div><h3>Monte a escala com clareza</h3><p>Distribua a semana e veja os conflitos antes.</p></div></div>
          <div class="step-item reveal"><span class="step-number">3</span><div><h3>Acompanhe e mantenha o ritmo</h3><p>Presença, ausências e trocas visíveis.</p></div></div>
          <div class="step-item reveal"><span class="step-number">4</span><div><h3>Se continuar, pague com transparência</h3><p>Via Asaas, sem taxas ocultas. Cancele em 1 clique; 7 dias de garantia (CDC Art. 49).</p></div></div>
        </div>
      </div>
    </section>

    <section class="real-product-section section-clara section-pad">
      <div class="container real-product-grid"><div class="real-product-image-wrap"><img src="/ministral-schedule-fictional.png" alt="Central de Escalas do Ministral com cultos, vagas e funções da semana" class="real-product-image" width="1723" height="913" loading="lazy" decoding="async" /><div class="real-image-caption"><span class="status-dot"></span><span>Captura real · perfis ilustrativos</span></div></div><div class="real-product-copy"><div class="eyebrow"><span class="eyebrow-mark"></span> Produto de verdade, rotina de verdade</div><h2>Da agenda do culto ao detalhe da <em>escala.</em></h2><p>A Central de Escalas reúne cultos, vagas, funções e regras de agenda em uma visão operacional única. Organize a equipe, libere a escala e acompanhe cada compromisso sem ruído.</p><div class="real-product-points"><span>${icon('calendar', 17)} Cultos e programações do mês</span><span>${icon('users', 17)} Membros organizados por função</span><span>${icon('spark', 17)} Escala liberada com poucos cliques</span></div><a class="text-link" href="https://ministral.app" target="_blank" rel="noreferrer">Ver o painel real <span>${icon('external', 15)}</span></a></div></div>
    </section>

    <section class="testimonials-section section-pad" id="casos-de-uso">
      <div class="container">
        <div class="testimonials-heading">
          <div>
            <div class="eyebrow"><span class="eyebrow-mark"></span> Aplicações reais por função</div>
            <h2>Mais presença no culto.<br/><em>Menos ruído na semana.</em></h2>
          </div>
          <p class="testimonials-disclaimer">Cenários operacionais demonstrativos das funcionalidades disponíveis no sistema Ministral (sem uso de depoimentos fictícios, em conformidade com o Art. 37 do CDC).</p>
        </div>
        <div class="testimonials-grid">
          ${useCases.map((item) => `
            <article class="testimonial-card ${item.cardClass}">
              <div class="testimonial-mark">${icon('spark', 28)}</div>
              <blockquote>${item.description}</blockquote>
              <div class="testimonial-person">
                <span class="testimonial-avatar ${item.tone}">${item.badge}</span>
                <span><strong>${item.role}</strong><small>${item.context}</small></span>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="pricing-section section-pad" id="assinar">
      <div class="container pricing-intro"><div><div class="eyebrow"><span class="eyebrow-mark"></span> Escolha o seu ritmo</div><h2>Comece no topo.<br/><em>3 meses por nossa conta.</em></h2></div><p><strong>Novas organizações:</strong> cadastre-se no plano <strong>Enterprise Free</strong> abaixo e ganhe 3 meses grátis sem cartão. <strong>Já tem organização?</strong> Escolha Pro (R$ 49/mês) ou Enterprise (R$ 99/mês) — cobrança imediata via Asaas, sem trial. Cancele em 1 clique, reembolso em 7 dias (CDC Art. 49).</p></div>
      <div class="container pricing-grid">${pricingCards.map((plan) => `<article class="pricing-card ${plan.featured ? 'pricing-card-featured' : ''} ${plan.tone}"><div class="pricing-card-top"><span class="pricing-name">${plan.name}</span>${plan.badge ? `<span class="pricing-badge">${plan.badge}</span>` : (plan.featured ? '<span class="pricing-badge">mais escolhido</span>' : '')}</div><p class="pricing-description">${plan.description}</p><div class="pricing-price">${plan.price}${plan.suffix ? `<small>${plan.suffix}</small>` : ''}</div><small class="pricing-legal-note">${plan.legalNote}</small><div class="pricing-divider"></div><ul class="pricing-features">${plan.features.map((feature) => `<li>${icon('check', 14)} ${feature}</li>`).join('')}${plan.unavailable.map((feature) => `<li class="pricing-unavailable">${icon('close', 14)} ${feature}</li>`).join('')}</ul><a class="button ${plan.featured ? 'button-ouro' : 'button-light'} button-full" ${plan.featured ? 'data-cta' : ''} href="${plan.checkout}" target="_blank" rel="noreferrer">${plan.ctaLabel || 'Assinar Agora'} ${icon('arrow', 16)}</a></article>`).join('')}</div>
      <div class="container pricing-footnote">
        <small>${icon('shield', 15)} Pagamento seguro via Asaas · Preço total final sem taxas ocultas (CDC Art. 31)</small>
        <small>Direito de arrependimento em 7 dias corridos com reembolso integral (CDC Art. 49) · Cancelamento direto no app.</small>
      </div>
    </section>

    <section class="faq-section section-pad" id="faq">
      <div class="container faq-grid">
        <div class="faq-intro">
          <div class="eyebrow"><span class="eyebrow-mark"></span> Perguntas frequentes</div>
          <h2>O que você precisa saber antes de <em>começar.</em></h2>
          <p>Transparência total sobre funcionamento, assinatura, cancelamento e proteção de dados pessoais (LGPD).</p>
          <a class="text-link" href="https://ministral.app" target="_blank" rel="noreferrer">Acessar o sistema <span>${icon('external', 15)}</span></a>
          <a class="text-link contact-email" href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL} <span>${icon('arrow', 15)}</span></a>
        </div>
        <div class="faq-list">
          ${faqs.map(([question, answer], index) => `
            <details class="faq-item">
              <summary><span>${question}</span><span class="faq-plus">${icon('plus', 17)}</span></summary>
              <p>${answer}</p>
            </details>
          `).join('')}
        </div>
      </div>
    </section>
    <section class="final-cta">
      <div class="final-cta-inner reveal">
        <div class="final-peca" aria-hidden="true"><svg viewBox="0 0 560 190"><path d="M70 190 V95 a210 95 0 0 1 420 0 V190" fill="none" stroke="rgba(214,178,94,.45)" stroke-width="2"/><path d="M105 190 V105 a175 80 0 0 1 350 0 V190" fill="none" stroke="rgba(214,178,94,.25)" stroke-width="2"/><circle cx="180" cy="128" r="17" fill="#D6B25E"/><path d="m172 128 6 6 11-11" stroke="#0A1830" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="280" cy="96" r="21" fill="#D6B25E"/><path d="m270 96 7 7 13-13" stroke="#0A1830" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="380" cy="128" r="17" fill="#D6B25E"/><path d="m372 128 6 6 11-11" stroke="#0A1830" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="40" y1="190" x2="520" y2="190" stroke="rgba(214,178,94,.5)" stroke-width="2"/></svg></div>
        <h2>Domingo que vem, a escala <em>já pode estar pronta.</em></h2>
        <p>Cadastre sua igreja e use o Plano Enterprise completo por 3 meses, sem cartão.</p>
        <a class="button button-ouro" data-cta href="https://ministral.app/?register=true" target="_blank" rel="noreferrer">Liberar 3 meses grátis ${icon('arrow', 18)}</a>
        <div class="hero-note"><span class="note-check">${icon('check', 13)}</span> Sem cartão · sem cobrança automática</div>
      </div>
    </section>
  </main>

  <div class="sticky-cta" id="sticky-cta"><a class="button button-ouro" href="https://ministral.app/?register=true" target="_blank" rel="noreferrer">Liberar 3 meses grátis ${icon('arrow', 18)}</a></div>

  <footer class="site-footer">
    <div class="container footer-top">
      <div>
        <a class="wordmark" href="#top"><span class="brand-lockup"><span class="logo-crop"><img src="/ministral-logo-official.png" alt="" width="512" height="512" /></span><span>ministral</span></span></a>
        <p class="footer-tagline">A operação da sua equipe,<br/><em>finalmente sob controle.</em></p>
      </div>
      <div class="footer-links">
        <a href="#como-funciona">Como funciona</a>
        <a href="#recursos">Recursos</a>
        <a href="#assinar">Planos e Preços</a>
        <a href="#faq">Dúvidas</a>
        <button type="button" class="footer-link-button" data-open-legal="terms">Termos de Uso (${LEGAL_VERSION})</button>
        <button type="button" class="footer-link-button" data-open-legal="privacy">Política de Privacidade (${LEGAL_VERSION})</button>
        <button type="button" class="footer-link-button" id="reopen-cookie-banner">Preferências de Cookies</button>
        <a href="https://ministral.app" target="_blank" rel="noreferrer">Acessar sistema ${icon('external', 14)}</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <small>© 2026 Ministral · Documentos Legais ${LEGAL_VERSION}</small>
      <small>Pagamentos via Asaas · LGPD (Lei 13.709/2018) e CDC (Lei 8.078/1990).</small>
      <a href="https://wa.me/5542991534011" target="_blank" rel="noreferrer" class="footer-whatsapp-cta" aria-label="Falar com o Ministral no WhatsApp" title="WhatsApp">${whatsappIcon(22)}</a>
      <a href="#top" class="back-top">voltar ao topo ${icon('arrowUp', 14)}</a>
    </div>
  </footer>

  <!-- Modal de Termos de Uso e Política de Privacidade em PT-BR (Item 27, 22, 28) -->
  <div class="legal-modal-backdrop" id="legal-modal" role="dialog" aria-modal="true" aria-labelledby="legal-modal-title" hidden>
    <div class="legal-modal-card">
      <div class="legal-modal-header">
        <div>
          <span class="eyebrow">Conformidade LGPD, ANPD e CDC · Versão ${LEGAL_VERSION}</span>
          <h2 id="legal-modal-title">Termos de Uso e Política de Privacidade</h2>
        </div>
        <button type="button" class="legal-modal-close" id="close-legal-modal" aria-label="Fechar documento legal">${icon('close', 20)}</button>
      </div>
      <div class="legal-modal-tabs" role="tablist">
        <button type="button" class="legal-tab is-active" data-legal-tab="terms" role="tab" aria-selected="true">Termos de Uso</button>
        <button type="button" class="legal-tab" data-legal-tab="privacy" role="tab" aria-selected="false">Política de Privacidade & Suboperadores</button>
      </div>
      <div class="legal-modal-body" id="legal-modal-content">
        <div data-legal-panel="terms">
          <h3>1. Objeto e Identificação (${COMPANY_NAME})</h3>
          <p>O Ministral (${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ}, ${COMPANY_ADDRESS}) disponibiliza plataforma SaaS para organização de escalas, equipes, repertórios e comunicação ministerial.</p>
          <h3>2. Planos, Preço Total e Renovação Automática (CDC Art. 31)</h3>
          <p>Novas organizações cadastradas recebem 3 (três) meses gratuitos de degustação no Plano Enterprise, sem exigência de cartão de crédito e sem cobrança automática ao término. Os planos pagos (Pro por R$ 49,00/mês e Enterprise por R$ 99,00/mês) possuem preço final sem taxas ocultas ou fidelidade, com renovação mensal automática via Asaas mediante aviso prévio.</p>
          <h3>3. Direito de Arrependimento em 7 Dias (CDC Art. 49) e Cancelamento Fácil</h3>
          <p>O assinante pode desistir da contratação no prazo de até 7 (sete) dias corridos a contar da confirmação do primeiro pagamento, com reembolso integral (100%). O cancelamento da assinatura recorrente pode ser feito a qualquer momento pelo próprio painel do aplicativo (menu <em>Meu Plano &gt; Gerenciar / Cancelar Assinatura</em>) ou pelo e-mail <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>, sem multa.</p>
          <h3>4. Requisitos de Idade e Consentimento Parental (LGPD Art. 14)</h3>
          <p>A criação de organizações e contratação de planos é exclusiva para maiores de 18 anos. O cadastro de voluntários menores de 12 anos em escalas exige consentimento específico e em destaque de pelo menos um dos pais ou responsável legal.</p>
          <h3>5. Transparência sobre Inteligência Artificial e Conteúdo de Usuários</h3>
          <p>Sugestões geradas por Inteligência Artificial são devidamente sinalizadas no sistema e servem como apoio à decisão humana. O aplicativo conta com botão de denúncia para remoção de conteúdos inadequados ou que violem direitos autorais (Marco Civil da Internet, Art. 19).</p>
        </div>
        <div data-legal-panel="privacy" hidden>
          <h3>1. Coleta Mínima e Finalidade (LGPD Art. 6º, III)</h3>
          <p>Coletamos apenas os dados estritamente necessários para autenticação, organização das escalas e faturamento (nome, e-mail, função ministerial e registros de disponibilidade). Comunicações de marketing dependem de consentimento separado e desmarcado por padrão (LGPD Art. 8º, § 4º).</p>
          <h3>2. Direitos do Titular: Download e Exclusão (LGPD Art. 18)</h3>
          <p>A qualquer momento, no menu <em>Meu Perfil &gt; Privacidade e Proteção de Dados</em> do aplicativo, o usuário pode: (a) exportar todos os seus dados pessoais em formatos estruturados <strong>JSON</strong> e <strong>CSV</strong>; (b) solicitar a exclusão definitiva de sua conta e dados; (c) desativar o uso de dados para recursos de IA e revogar comunicações de marketing em 1 clique.</p>
          <h3>3. Governança de IA (Sem Treinamento de Modelos de Terceiros)</h3>
          <p>Os dados processados pelas funcionalidades de Inteligência Artificial não são vendidos nem utilizados para treinar modelos públicos de terceiros.</p>
          <h3>4. Operadores e Suboperadores de Dados (Fornecedores)</h3>
          <ul>
            <li><strong>Supabase Inc.</strong> — Banco de dados PostgreSQL, autenticação criptografada e armazenamento seguro.</li>
            <li><strong>Asaas Gestão Financeira Instituição de Pagamento S.A.</strong> — Processamento de cobranças e assinaturas.</li>
            <li><strong>Google Cloud / Google Gemini API</strong> — Processamento sob demanda de sugestões de escala (sem retenção para treino).</li>
            <li><strong>Vercel Inc.</strong> — Hospedagem da aplicação web e entrega segura via HTTPS/TLS.</li>
          </ul>
          <h3>5. Prazos de Retenção, Expurgo e Resposta a Incidentes (Res. ANPD nº 15/2024)</h3>
          <p>Dados operacionais permanecem ativos durante a vigência da conta e são excluídos ou anonimizados após a exclusão pelo titular, ressalvada a guarda de registros de acesso (6 meses — Marco Civil Art. 15) e documentos fiscais (5 anos — CTN Art. 173). Em caso de incidente de segurança com risco relevante, a comunicação à ANPD e aos titulares ocorre em até 3 dias úteis (Resolução CD/ANPD nº 15/2024).</p>
          <h3>6. Contato do Encarregado pelo Tratamento de Dados (DPO — LGPD Art. 41, § 1º)</h3>
          <p>Encarregado (DPO): <a href="mailto:${DPO_EMAIL}">${DPO_EMAIL}</a>.</p>
        </div>
      </div>
      <div class="legal-modal-footer">
        <a class="text-link" href="https://ministral.app/?register=true" target="_blank" rel="noreferrer">Abrir documentos completos no App ${icon('external', 14)}</a>
        <button type="button" class="button button-dark button-small" id="ok-legal-modal">Entendi</button>
      </div>
    </div>
  </div>

  <!-- Banner de Cookies e Armazenamento Local (Guia ANPD 2022 — Item 7) -->
  <aside class="cookie-banner" id="cookie-banner" role="region" aria-label="Preferências de cookies e privacidade" hidden>
    <div class="cookie-banner-inner">
      <div class="cookie-banner-copy">
        <strong>Privacidade e Cookies (LGPD & Guia ANPD)</strong>
        <p>Não utilizamos cookies de publicidade ou rastreadores invasivos nesta página. Utilizamos apenas armazenamento essencial para lembrar suas preferências. Você pode recusar todos os cookies não essenciais ou aceitar.</p>
      </div>
      <div class="cookie-banner-actions">
        <button type="button" class="cookie-btn" id="cookie-reject-btn">Recusar todos</button>
        <button type="button" class="cookie-btn" id="cookie-accept-btn">Aceitar todos</button>
      </div>
    </div>
  </aside>
`;

const menuButton = document.querySelector('.mobile-menu-button');
const mobileNav = document.querySelector('.mobile-nav');
menuButton?.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.innerHTML = icon(open ? 'close' : 'menu', 23);
  mobileNav.setAttribute('aria-hidden', String(!open));
});

document.querySelectorAll('.mobile-nav a').forEach((link) => link.addEventListener('click', () => {
  mobileNav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.innerHTML = icon('menu', 23);
}));

document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', (event) => {
  const href = link.getAttribute('href');
  if (!href || href === '#') return;
  const target = document.querySelector(href);
  if (target) {
    event.preventDefault();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  }
}));

// Modal Jurídico (Termos de Uso e Política de Privacidade)
const legalModal = document.querySelector('#legal-modal');
const legalTabs = document.querySelectorAll('[data-legal-tab]');
const legalPanels = document.querySelectorAll('[data-legal-panel]');

const switchLegalTab = (tabName) => {
  legalTabs.forEach((tab) => {
    const active = tab.getAttribute('data-legal-tab') === tabName;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  legalPanels.forEach((panel) => {
    panel.hidden = panel.getAttribute('data-legal-panel') !== tabName;
  });
};

const openLegalModal = (tabName = 'terms') => {
  if (!legalModal) return;
  switchLegalTab(tabName);
  legalModal.hidden = false;
  document.querySelector('#close-legal-modal')?.focus();
};

const closeLegalModal = () => {
  if (!legalModal) return;
  legalModal.hidden = true;
};

document.querySelectorAll('[data-open-legal]').forEach((btn) => {
  btn.addEventListener('click', () => openLegalModal(btn.getAttribute('data-open-legal') || 'terms'));
});

legalTabs.forEach((tab) => {
  tab.addEventListener('click', () => switchLegalTab(tab.getAttribute('data-legal-tab') || 'terms'));
});

document.querySelector('#close-legal-modal')?.addEventListener('click', closeLegalModal);
document.querySelector('#ok-legal-modal')?.addEventListener('click', closeLegalModal);
legalModal?.addEventListener('click', (event) => {
  if (event.target === legalModal) closeLegalModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && legalModal && !legalModal.hidden) {
    closeLegalModal();
  }
});

// Banner de Cookies (ANPD 2022 — Recusar todos e Aceitar todos com mesmo destaque)
const cookieBanner = document.querySelector('#cookie-banner');
const saveCookieChoice = (choice) => {
  try {
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify({
      choice,
      version: LEGAL_VERSION,
      timestamp: new Date().toISOString()
    }));
  } catch {
    // Ignora caso o navegador bloqueie storage
  }
  if (cookieBanner) cookieBanner.hidden = true;
};

// O banner não cobre a primeira tela (onde mora o CTA): aparece após a
// primeira rolagem ou 20s. A página não usa cookies não essenciais.
const mostrarCookieBanner = () => { if (cookieBanner) cookieBanner.hidden = false; };
try {
  const existingConsent = localStorage.getItem(COOKIE_STORAGE_KEY);
  if (!existingConsent && cookieBanner) {
    const timer = setTimeout(mostrarCookieBanner, 20000);
    window.addEventListener('scroll', () => {
      if (window.scrollY > 900) { clearTimeout(timer); mostrarCookieBanner(); }
    }, { passive: true, once: true });
  }
} catch {
  mostrarCookieBanner();
}

document.querySelector('#cookie-reject-btn')?.addEventListener('click', () => saveCookieChoice('rejected_non_essential'));
document.querySelector('#cookie-accept-btn')?.addEventListener('click', () => saveCookieChoice('accepted_all'));
document.querySelector('#reopen-cookie-banner')?.addEventListener('click', () => {
  if (cookieBanner) cookieBanner.hidden = false;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

// Barra fixa do polegar: entra depois do hero e sai quando planos/chamada estão na tela.
const stickyCta = document.querySelector('#sticky-cta');
if (stickyCta && 'IntersectionObserver' in window) {
  const zonas = new Set();
  const vigia = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) zonas.add(entry.target); else zonas.delete(entry.target);
    });
    stickyCta.classList.toggle('is-on', zonas.size === 0 && window.scrollY > 520);
  }, { threshold: 0.12 });
  document.querySelectorAll('.hero, #assinar, .final-cta').forEach((el) => vigia.observe(el));
  window.addEventListener('scroll', () => {
    stickyCta.classList.toggle('is-on', zonas.size === 0 && window.scrollY > 520);
  }, { passive: true });
}
