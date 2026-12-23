/**
 * ============================================================================
 * PORTFÓLIO DE TI — VITOR MARTINS DOS SANTOS
 * ============================================================================
 * Estrutura organizada para fácil manutenção:
 *   1. DADOS EDITÁVEIS: Arrays `PROJECTS` e `CERTIFICATES` logo no topo.
 *   2. RENDERIZAÇÃO: Geração automática dos cards de projetos e certificados.
 *   3. MODAL & LIGHTBOX: Visualização detalhada e ampliação das imagens.
 *   4. NAVEGAÇÃO & ANIMAÇÕES: Navbar fixa, menu mobile, scroll-spy e fade-in.
 */

/* ============================================================================
 * 1. DADOS EDITÁVEIS — PROJETOS
 * ----------------------------------------------------------------------------
 * Para adicionar ou editar um projeto, basta alterar este array.
 * Campos:
 *   - id: identificador único (sem espaços)
 *   - title: nome exibido no card e no modal
 *   - category: tag de categoria do projeto
 *   - shortSummary: resumo curto (1 linha) exibido no card
 *   - cover: caminho da imagem de capa (use null se não tiver imagem)
 *   - isMobileCover: true se a capa for uma tela vertical de celular
 *   - placeholder: (opcional) dados do visual estilizado quando cover for null
 *   - gallery: lista de objetos { src, caption } exibidos no modal
 *   - summary: descrição objetiva do projeto
 *   - problem: qual dor operacional o projeto resolveu
 *   - architecture: visão de arquitetura/deploy (sem expor código-fonte)
 *   - technologies: lista de tags exibidas no modal
 *   - impact: resultado prático gerado na operação
 * ========================================================================== */

const PROJECTS = [
  {
    id: 'bitestoque',
    title: 'BitEstoque (Gestão de Ativos de TI)',
    category: 'Gestão de Ativos · Web',
    shortSummary:
      'Sistema web para controle de inventário de TI, licenças, etiquetas QR Code e histórico de movimentações por setor.',
    cover: './assets/bitestoque-dash.jpg',
    isMobileCover: false,
    gallery: [
      {
        src: './assets/bitestoque-dash.jpg',
        caption: 'Dashboard gerencial com indicadores de ativos, movimentações recentes e distribuição por setor.',
      },
      {
        src: './assets/bitestoque-inv.jpg',
        caption: 'Gestão de inventário com busca rápida, filtros por status/setor, exportação e QR Code em lote.',
      },
      {
        src: './assets/bitestoque-cad.jpg',
        caption: 'Formulário de cadastro de ativo com patrimônio, número de série, criticidade e dados de aquisição.',
      },
    ],
    summary:
      'Plataforma web interna desenvolvida sob demanda para centralizar todo o ciclo de vida dos ativos de TI da unidade hospitalar — computadores, impressoras, ativos de rede, periféricos e licenças de software — com leitura rápida via QR Code.',
    problem:
      'O controle patrimonial em planilhas dificultava rastrear onde cada equipamento estava alocado, quem realizou a movimentação e qual era a situação real de computadores, impressoras, câmeras, ativos de rede e licenças entre os setores.',
    architecture:
      'Aplicação web interna executada em servidor Linux com containers Docker e proxy reverso Nginx, banco de dados relacional estruturado com log de auditoria por responsável e geração de etiquetas QR Code para conferência em campo.',
    technologies: ['Aplicação Web', 'Linux / Ubuntu', 'Docker', 'Nginx', 'QR Code', 'Auditoria de Ativos'],
    impact:
      'Mais de 450 ativos catalogados com rastreabilidade completa de movimentações por responsável e setor, agilizando conferências físicas, auditorias internas e tomadas de decisão de reposição.',
  },
  {
    id: 'maqueiros-hms',
    title: 'MaqueirosHMS (Logística Interna Hospitalar)',
    category: 'Logística Hospitalar · Web/Mobile',
    shortSummary:
      'Aplicação web e mobile para solicitação de transporte interno com fila de urgência, SLA e painel administrativo.',
    cover: './assets/maqueiros-dash.jpg',
    isMobileCover: false,
    gallery: [
      {
        src: './assets/maqueiros-dash.jpg',
        caption: 'Painel administrativo com total de pedidos, tempo médio de atendimento e perfil de chamados (Normais vs. Urgentes).',
      },
      {
        src: './assets/maqueiros-solicitar.jpg',
        caption: 'Tela de solicitação pelos setores com origem, destino, equipamento necessário e marcação de urgência.',
      },
      {
        src: './assets/maqueiros-painel.jpg',
        caption: 'Interface mobile do maqueiro com fila priorizada, cronômetro de espera e aceite imediato.',
      },
    ],
    summary:
      'Sistema web/mobile criado para digitalizar e organizar os chamados de transporte interno de pacientes no Hospital Maternidade de Suzano, com check-in/check-out de solicitações assistenciais, fila de urgência e integração ao WhatsApp.',
    problem:
      'Pedidos informais feitos apenas por telefone ou rádio dificultavam priorizar ocorrências urgentes, não geravam indicadores de tempo de espera (SLA) e deixavam a coordenação sem visibilidade sobre produtividade e gargalos por turno.',
    architecture:
      'Aplicação web/mobile responsiva integrada ao WhatsApp e hospedada na infraestrutura interna em servidor Linux com container Docker atrás de Nginx, com separação de perfis (Solicitante, Maqueiro e Administrativo) e relatórios de SLA.',
    technologies: ['Web & Mobile', 'Integração WhatsApp', 'Fila de Urgência', 'Relatórios SLA', 'Docker', 'Nginx'],
    impact:
      'Redução de ruído operacional nas solicitações, priorização visual imediata para chamados urgentes e geração de métricas confiáveis de tempo médio de atendimento e volume por período.',
  },
  {
    id: 'ronda-diaria-ti',
    title: 'Ronda Diária da TI (Checklist Operacional)',
    category: 'Operação & Qualidade · Mobile-First',
    shortSummary:
      'Ferramenta mobile-first para padronização de rondas técnicas por turno e setor, com histórico e bloqueio por responsável.',
    cover: './assets/ronda-ti.jpg',
    isMobileCover: true,
    gallery: [
      {
        src: './assets/ronda-ti.jpg',
        caption: 'Tela mobile da Ronda Diária da TI com identificação obrigatória do técnico, turno automático e checklist por setor.',
      },
    ],
    summary:
      'Aplicação mobile-first voltada para a execução padronizada de rondas preventivas da equipe de TI (formulário FP.TIC.031), registrando conformidade de equipamentos críticos por setor, data, horário e turno/plantão.',
    problem:
      'Checklists em papel ou anotações soltas dificultavam auditar se todos os setores (como recepção, totens de senha e estações críticas) foram verificados no plantão diurno/noturno e por qual técnico.',
    architecture:
      'Interface desenhada para preenchimento ágil com uma mão durante o deslocamento nos setores, com trava obrigatória de seleção do técnico responsável antes de liberar as marcações, detecção automática de turno e módulo de histórico/relatórios.',
    technologies: ['Mobile-First', 'Checklist Preventivo', 'Rastreabilidade', 'Histórico & Relatórios', 'Padronização POP'],
    impact:
      'Padronização completa das verificações preventivas entre turnos, eliminação de registros sem responsável e histórico digital acessível para auditorias internas e gestão de incidentes.',
  },
  {
    id: 'simplesvenda',
    title: 'SimplesVENDA (Sistema Desktop de PDV e OS)',
    category: 'Desktop Windows · PDV & OS',
    shortSummary:
      'Aplicativo desktop Windows 64-bit modular em Python com SQLite, relatórios em PDF, estoque e pacote standalone.',
    cover: null,
    isMobileCover: false,
    placeholder: {
      icon: 'desktop',
      title: 'SimplesVENDA',
      subtitle: 'Desktop Windows 64-bit · Standalone',
      pills: ['Python', 'SQLite', 'PDF', 'PDV & OS'],
    },
    gallery: [],
    summary:
      'Sistema desktop modular projetado para pequenas operações comerciais e assistências técnicas, reunindo Ponto de Venda (PDV), controle de Ordens de Serviço (OS), gestão de estoque e emissão de comprovantes e relatórios em PDF.',
    problem:
      'Pequenos estabelecimentos precisavam de uma solução estável, simples de instalar e capaz de operar 100% offline em máquinas Windows sem depender de servidores externos ou mensalidades complexas.',
    architecture:
      'Arquitetura modular em Python com persistência local em banco SQLite, geração automatizada de documentos em PDF, rotinas de backup local e empacotamento standalone Windows 64-bit acompanhado de manual ilustrado de instalação.',
    technologies: ['Python', 'SQLite', 'Windows 64-bit', 'Relatórios PDF', 'Empacotamento Standalone', 'Documentação'],
    impact:
      'Implantação rápida sem pré-requisitos técnicos no computador do usuário, operação confiável mesmo sem internet e controle unificado de vendas, ordens de serviço e movimentação de estoque.',
  },
  {
    id: 'agente-ia-bob',
    title: 'Agente de IA "Bob" (Abertura de Chamados via WhatsApp)',
    category: 'Agente de IA · Automação de Suporte',
    shortSummary:
      'Agente autônomo baseado em LLM e API própria integrado ao WhatsApp para abertura conversacional de chamados de TI.',
    cover: null,
    isMobileCover: false,
    isWide: true,
    placeholder: {
      icon: 'ai',
      title: 'Agente de IA "Bob"',
      subtitle: 'LLM · API Própria · WhatsApp → Service Desk',
      pills: ['Agente Autônomo', 'LLM', 'API REST', 'WhatsApp'],
    },
    gallery: [],
    summary:
      'Idealização e desenvolvimento de um agente autônomo de Inteligência Artificial integrado ao WhatsApp da unidade hospitalar, permitindo que colaboradores relatem problemas técnicos em linguagem natural e tenham o chamado estruturado e registrado automaticamente.',
    problem:
      'A abertura manual de chamados em portais tradicionais gerava atrito para equipes assistenciais em rotina corrida, causando subnotificação de incidentes, solicitações informais sem rastreio e falta de contexto técnico inicial.',
    architecture:
      'Orquestração de modelo de linguagem (LLM) com engenharia de prompt estruturada e API própria integrada ao WhatsApp, coletando setor, equipamento e descrição do incidente antes de encaminhar para o fluxo de atendimento da equipe de TI.',
    technologies: ['Agentes de IA', 'LLM & Prompt Engineering', 'API REST Própria', 'WhatsApp', 'Automação de Suporte'],
    impact:
      'Redução expressiva da subnotificação de incidentes, triagem inicial mais clara para o time de suporte e maior agilidade para os colaboradores solicitarem atendimento no dia a dia.',
  },
];

/* ============================================================================
 * 2. DADOS EDITÁVEIS — CERTIFICADOS & FORMAÇÃO
 * ----------------------------------------------------------------------------
 * Edite, adicione ou remova itens facilmente neste array.
 * Campos:
 *   - type: categoria exibida na badge (ex.: 'Graduação', 'Técnico', 'Certificação')
 *   - title: nome do curso ou certificação
 *   - institution: instituição emissora
 *   - period: ano ou status (ex.: 'Em andamento', 'Concluído · 2024')
 *   - description: breve resumo dos conhecimentos abordados
 *   - link: URL externa do certificado (ex.: 'https://...') ou null
 *   - image: caminho de imagem local do certificado (ex.: './assets/cert-cisco.jpg') ou null
 *   - isPlaceholder: true para destacar visualmente espaços prontos para novas certificações
 * ========================================================================== */

const CERTIFICATES = [
  // ---- FORMAÇÃO ACADÊMICA & TÉCNICA ----
  {
    type: 'Graduação',
    category: 'Formação',
    title: 'Tecnólogo em Sistemas para Internet',
    institution: 'Centro Universitário União das Américas Descomplica',
    period: 'Concluído · 2025',
    hours: null,
    description:
      'Formação superior concluída em abril de 2025 (colação em junho de 2025), abrangendo arquitetura de sistemas, redes, cloud, segurança da informação, bancos de dados e governança de TI.',
    link: null, // Diploma mantido privado por conter dados pessoais (RG/nascimento); disponível sob solicitação.
    image: null,
    statusText: 'Diploma verificado · disponível sob solicitação',
    featured: true,
    isPlaceholder: false,
  },
  {
    type: 'Formação Técnica',
    category: 'Formação',
    title: 'Programação em Inteligência Artificial',
    institution: 'SENAI Suzano',
    period: '2026',
    hours: null,
    description:
      'Formação técnica focada em fundamentos e aplicação prática de Inteligência Artificial, automação de processos e desenvolvimento de soluções orientadas a dados.',
    link: null,
    image: null,
    statusText: 'Formação técnica · SENAI',
    featured: true,
    isPlaceholder: false,
  },

  // ---- REDES & SEGURANÇA ----
  {
    type: 'Certificação · Segurança',
    category: 'Redes & Segurança',
    title: 'Introduction to Cybersecurity',
    institution: 'Cisco Networking Academy',
    period: 'Dez/2026',
    hours: null,
    description:
      'Fundamentos de cibersegurança, principais ameaças, vulnerabilidades, ataques cibernéticos e proteção de operações corporativas.',
    link: null,
    image: './assets/certificados/cisco-ciberseguranca.jpg',
    featured: true,
    isPlaceholder: false,
  },
  {
    type: 'Certificação · Cloud',
    category: 'Cloud & Infra',
    title: 'Programa AWS re/Start',
    institution: 'Escola da Nuvem · AWS',
    period: 'Nov/2024',
    hours: '189h',
    description:
      'Formação intensiva em computação em nuvem AWS, Linux, redes, segurança, automação e operações de infraestrutura com laboratórios práticos.',
    link: null,
    image: './assets/certificados/aws-restart-edn.jpg',
    featured: true,
    isPlaceholder: false,
  },
  {
    type: 'Monitoramento',
    category: 'Cloud & Infra',
    title: 'Monitoramento com Zabbix e Grafana',
    institution: 'Udemy',
    period: 'Jan/2025',
    hours: '1,5h',
    description:
      'Configuração prática de coleta de métricas, alertas preventivos e dashboards operacionais para infraestrutura e servidores.',
    link: null,
    image: './assets/certificados/zabbix-grafana.jpg',
    featured: true,
    isPlaceholder: false,
  },
  {
    type: 'Especialização Modular',
    category: 'Redes & Segurança',
    title: 'CyberSecurity',
    institution: 'Descomplica Faculdade Digital',
    period: 'Jan/2025',
    hours: '160h',
    description:
      'Módulo completo de segurança da informação, controle de acessos, defesa de ativos, gestão de riscos e boas práticas corporativas.',
    link: null,
    image: './assets/certificados/descomplica-cybersecurity.jpg',
    featured: true,
    isPlaceholder: false,
  },
  {
    type: 'Especialização Modular',
    category: 'Cloud & Infra',
    title: 'Microsserviços & Containers',
    institution: 'Descomplica Faculdade Digital',
    period: 'Set/2024',
    hours: '160h',
    description:
      'Empacotamento de aplicações em containers, arquitetura modular, isolamento de serviços e deploy estruturado.',
    link: null,
    image: './assets/certificados/descomplica-microservicos-containers.jpg',
    featured: true,
    isPlaceholder: false,
  },
  {
    type: 'Redes',
    category: 'Redes & Segurança',
    title: 'Redes: Dos Conceitos Iniciais à Criação de uma Intranet',
    institution: 'Alura',
    period: 'Mai/2024',
    hours: '12h',
    description:
      'Endereçamento IP, roteamento, DNS, diagnóstico de conectividade e estruturação de redes corporativas internas.',
    link: null,
    image: './assets/certificados/alura-redes-conceitos.jpg',
    featured: true,
    isPlaceholder: false,
  },

  // ---- DEMAIS CERTIFICAÇÕES (EXIBIDAS AO EXPANDIR OU FILTRAR) ----
  {
    type: 'Segurança',
    category: 'Redes & Segurança',
    title: 'Segurança da Informação para Todos: Proteção contra Ameaças Cibernéticas',
    institution: 'Alura',
    period: 'Set/2025',
    hours: '10h',
    description:
      'Prevenção contra engenharia social, proteção de credenciais, boas práticas de acesso e conscientização em ambientes corporativos.',
    link: null,
    image: './assets/certificados/alura-seguranca-informacao.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Redes em Nuvem',
    category: 'Redes & Segurança',
    title: 'Amazon VPC: Configurando Redes na AWS',
    institution: 'Alura',
    period: 'Nov/2024',
    hours: '8h',
    description:
      'Segmentação de sub-redes públicas e privadas, tabelas de rotas, gateways, security groups e isolamento de tráfego.',
    link: null,
    image: './assets/certificados/alura-aws-vpc.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Especialização Modular',
    category: 'Cloud & Infra',
    title: 'Cloud Platform',
    institution: 'Descomplica Faculdade Digital',
    period: 'Nov/2023',
    hours: '160h',
    description:
      'Arquitetura em nuvem, virtualização, provisionamento de serviços, alta disponibilidade e modelos IaaS/PaaS/SaaS.',
    link: null,
    image: './assets/certificados/descomplica-cloud-platform.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Infraestrutura Cloud',
    category: 'Cloud & Infra',
    title: 'Amazon EC2: Alta Disponibilidade e Escalabilidade',
    institution: 'Alura',
    period: 'Nov/2024',
    hours: '8h',
    description:
      'Provisionamento de instâncias Linux/Windows, balanceamento de carga, grupos de segurança e escalabilidade de aplicações.',
    link: null,
    image: './assets/certificados/alura-aws-ec2.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Armazenamento Cloud',
    category: 'Cloud & Infra',
    title: 'Amazon S3: Manipule e Armazene Objetos na Nuvem',
    institution: 'Alura',
    period: 'Dez/2024',
    hours: '8h',
    description:
      'Políticas de acesso, versionamento, ciclo de vida de arquivos e rotinas de armazenamento seguro e backup em nuvem.',
    link: null,
    image: './assets/certificados/alura-aws-s3.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Banco de Dados Cloud',
    category: 'Cloud & Infra',
    title: 'Banco de Dados na AWS: Gerencie RDS e DynamoDB',
    institution: 'Alura',
    period: 'Dez/2024',
    hours: '8h',
    description:
      'Administração de bancos relacionais gerenciados (RDS), snapshots, replicação e persistência NoSQL com DynamoDB.',
    link: null,
    image: './assets/certificados/alura-aws-rds.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'FinOps / Cloud',
    category: 'Cloud & Infra',
    title: 'AWS: Entendendo e Controlando os Custos dos Serviços',
    institution: 'Alura',
    period: 'Dez/2024',
    hours: '6h',
    description:
      'Monitoramento de consumo, alertas de orçamento, dimensionamento adequado de recursos e governança financeira em nuvem.',
    link: null,
    image: './assets/certificados/alura-aws-custos.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Especialização Modular',
    category: 'Cloud & Infra',
    title: 'Arquitetura e Organização de Computadores',
    institution: 'Descomplica Faculdade Digital',
    period: 'Nov/2024',
    hours: '240h',
    description:
      'Fundamentos de hardware, sistemas operacionais, gerenciamento de memória, armazenamento e diagnóstico de baixo nível.',
    link: null,
    image: './assets/certificados/descomplica-arquitetura-computadores.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Especialização Modular',
    category: 'Redes & Segurança',
    title: 'Governança Digital 4.0',
    institution: 'Descomplica Faculdade Digital',
    period: 'Out/2024',
    hours: '240h',
    description:
      'Gestão de processos de TI, conformidade, documentação operacional, auditoria e alinhamento tecnológico.',
    link: null,
    image: './assets/certificados/descomplica-governanca-digital.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Formação · Automação',
    category: 'Desenvolvimento',
    title: 'Formação: Aprenda a Programar em Python com Orientação a Objetos',
    institution: 'Alura',
    period: 'Ago/2025',
    hours: '25h',
    description:
      'Desenvolvimento modular em Python, orientação a objetos, automação de rotinas e criação de ferramentas práticas.',
    link: null,
    image: './assets/certificados/alura-python-poo.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Especialização Modular',
    category: 'Desenvolvimento',
    title: 'Programming Basics',
    institution: 'Descomplica Faculdade Digital',
    period: 'Out/2024',
    hours: '160h',
    description:
      'Lógica de programação, estruturação de algoritmos e base para desenvolvimento de scripts e sistemas internos.',
    link: null,
    image: './assets/certificados/descomplica-programacao-basica.jpg',
    featured: false,
    isPlaceholder: false,
  },
  {
    type: 'Produtividade & Dados',
    category: 'Desenvolvimento',
    title: 'Excel: Domine o Editor de Planilhas',
    institution: 'Alura',
    period: 'Mar/2023',
    hours: '10h',
    description:
      'Organização de inventários, fórmulas aplicadas à rotina de TI, consolidação de relatórios e análise operacional.',
    link: null,
    image: './assets/certificados/alura-excel.jpg',
    featured: false,
    isPlaceholder: false,
  },
];

/* ============================================================================
 * 3. UTILITÁRIOS E ESTADO DA INTERFACE
 * ========================================================================== */

const state = {
  activeProject: null,
  activeGalleryIndex: 0,
  lightboxImages: [],
  lightboxIndex: 0,
  lastFocusedElement: null,
  certCategory: 'Todos',
  showAllCerts: false,
};

const els = {
  navbar: document.getElementById('navbar'),
  navToggle: document.getElementById('nav-toggle'),
  navMobile: document.getElementById('nav-mobile'),
  navLinks: document.querySelectorAll('.nav__link, .nav-mobile__link'),
  avatarFrame: document.getElementById('avatar-frame'),
  profilePhoto: document.getElementById('profile-photo'),
  projectsGrid: document.getElementById('projects-grid'),
  certsFilters: document.getElementById('certs-filters'),
  certsGrid: document.getElementById('certs-grid'),
  certsActions: document.getElementById('certs-actions'),
  copyEmailBtn: document.getElementById('copy-email-btn'),
  // Modal
  modal: document.getElementById('project-modal'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  modalCategory: document.getElementById('modal-category'),
  modalTitle: document.getElementById('modal-title'),
  modalGallery: document.getElementById('modal-gallery'),
  modalSummary: document.getElementById('modal-summary'),
  modalProblem: document.getElementById('modal-problem'),
  modalArchitecture: document.getElementById('modal-architecture'),
  modalTechList: document.getElementById('modal-tech-list'),
  modalImpact: document.getElementById('modal-impact'),
  // Lightbox
  lightbox: document.getElementById('lightbox'),
  lightboxCloseBtn: document.getElementById('lightbox-close-btn'),
  lightboxImg: document.getElementById('lightbox-img'),
  lightboxCaption: document.getElementById('lightbox-caption'),
  lightboxPrev: document.getElementById('lightbox-prev'),
  lightboxNext: document.getElementById('lightbox-next'),
};

/** Escapa caracteres especiais para evitar injeção de HTML acidental */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Cria o HTML do placeholder visual para projetos sem print obrigatória */
function buildPlaceholderMarkup(project) {
  const meta = project.placeholder || {
    title: project.title,
    subtitle: project.category,
    pills: project.technologies.slice(0, 3),
  };

  const pillsHtml = (meta.pills || [])
    .map((pill) => `<span class="project-placeholder__pill">${escapeHtml(pill)}</span>`)
    .join('');

  const iconSvg =
    meta.icon === 'ai'
      ? `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 8V4H8" />
            <rect width="16" height="12" x="4" y="8" rx="2" />
            <path d="M2 14h2" />
            <path d="M20 14h2" />
            <path d="M15 13v2" />
            <path d="M9 13v2" />
          </svg>
        `
      : `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect width="20" height="14" x="2" y="3" rx="2" />
            <line x1="8" x2="16" y1="21" y2="21" />
            <line x1="12" x2="12" y1="17" y2="21" />
          </svg>
        `;

  return `
    <div class="project-placeholder">
      <div class="project-placeholder__bar" aria-hidden="true">
        <span class="project-placeholder__dot"></span>
        <span class="project-placeholder__dot"></span>
        <span class="project-placeholder__dot"></span>
      </div>
      <div class="project-placeholder__center">
        <div class="project-placeholder__icon" aria-hidden="true">
          ${iconSvg}
        </div>
        <span class="project-placeholder__title">${escapeHtml(meta.title)}</span>
        <span class="project-placeholder__meta">${escapeHtml(meta.subtitle)}</span>
      </div>
      <div class="project-placeholder__footer">${pillsHtml}</div>
    </div>
  `;
}

/* ============================================================================
 * 4. RENDERIZAÇÃO DOS PROJETOS E CERTIFICADOS
 * ========================================================================== */

function renderProjects() {
  if (!els.projectsGrid) return;

  els.projectsGrid.innerHTML = PROJECTS.map((project, index) => {
    const hasCover = Boolean(project.cover);
    const mediaClass = project.isMobileCover
      ? 'project-card__media project-card__media--mobile'
      : 'project-card__media';

    const countBadge =
      project.gallery.length > 1
        ? `<span class="project-card__count">${project.gallery.length} telas</span>`
        : project.gallery.length === 1
        ? `<span class="project-card__count">1 tela</span>`
        : '';

    const mediaMarkup = hasCover
      ? `<img
          class="project-card__img"
          src="${escapeHtml(project.cover)}"
          alt="Prévia do projeto ${escapeHtml(project.title)}"
          loading="lazy"
          data-fallback-project="${index}"
        />${countBadge}`
      : buildPlaceholderMarkup(project);

    const cardClass = project.isWide ? 'project-card project-card--wide reveal' : 'project-card reveal';

    return `
      <article
        class="${cardClass}"
        role="button"
        tabindex="0"
        data-project-id="${escapeHtml(project.id)}"
        aria-label="Abrir detalhes do projeto ${escapeHtml(project.title)}"
      >
        <div class="${mediaClass}">
          ${mediaMarkup}
        </div>
        <div class="project-card__body">
          <div class="project-card__top">
            <span class="badge">${escapeHtml(project.category)}</span>
          </div>
          <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
          <p class="project-card__summary">${escapeHtml(project.shortSummary)}</p>
          <span class="project-card__cta">
            Ver detalhes e telas
            <svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </div>
      </article>
    `;
  }).join('');

  // Fallback automático caso alguma imagem de capa ainda não esteja na pasta assets
  els.projectsGrid.querySelectorAll('img[data-fallback-project]').forEach((img) => {
    img.addEventListener('error', () => {
      const idx = Number(img.dataset.fallbackProject);
      const project = PROJECTS[idx];
      if (!project) return;
      const mediaBox = img.closest('.project-card__media');
      if (mediaBox) {
        mediaBox.classList.remove('project-card__media--mobile');
        mediaBox.innerHTML = buildPlaceholderMarkup(project);
      }
    });
  });

  // Eventos de clique e teclado (Enter / Espaço) nos cards
  els.projectsGrid.querySelectorAll('.project-card').forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId, card);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });
}

const CERT_CATEGORIES = ['Todos', 'Formação', 'Redes & Segurança', 'Cloud & Infra', 'Desenvolvimento'];

function renderCertificateFilters() {
  if (!els.certsFilters) return;

  els.certsFilters.innerHTML = CERT_CATEGORIES.map((category) => {
    const count =
      category === 'Todos'
        ? CERTIFICATES.length
        : CERTIFICATES.filter((item) => item.category === category).length;
    const isActive = state.certCategory === category;

    return `
      <button
        type="button"
        class="filter-pill ${isActive ? 'is-active' : ''}"
        role="tab"
        aria-selected="${isActive}"
        data-cert-category="${escapeHtml(category)}"
      >
        <span>${escapeHtml(category)}</span>
        <span class="filter-pill__count">${count}</span>
      </button>
    `;
  }).join('');

  els.certsFilters.querySelectorAll('[data-cert-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.certCategory = btn.dataset.certCategory;
      renderCertificateFilters();
      renderCertificates(true);
    });
  });
}

function renderCertificates(immediateVisible = false) {
  if (!els.certsGrid) return;

  const filtered =
    state.certCategory === 'Todos'
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.category === state.certCategory);

  const shouldCollapse =
    state.certCategory === 'Todos' && !state.showAllCerts && filtered.length > 8;
  const visibleList = shouldCollapse ? filtered.slice(0, 8) : filtered;

  // Lista de imagens dos certificados filtrados para permitir navegar entre eles no Lightbox
  const lightboxPool = filtered
    .filter((cert) => Boolean(cert.image))
    .map((cert) => ({
      src: cert.image,
      caption: `${cert.title} — ${cert.institution}${cert.hours ? ` (${cert.hours})` : ''}`,
    }));

  els.certsGrid.innerHTML = visibleList.map((cert) => {
    const badgeClass = cert.isPlaceholder ? 'badge badge--neutral' : 'badge';
    const revealClass = immediateVisible ? 'reveal is-visible' : 'reveal';
    const cardClass = cert.isPlaceholder
      ? `cert-card cert-card--placeholder ${revealClass}`
      : `cert-card ${revealClass}`;

    const hoursHtml = cert.hours
      ? `<span class="cert-card__hours">${escapeHtml(cert.hours)}</span>`
      : '';

    let actionMarkup = '';
    if (cert.link) {
      actionMarkup = `
        <a
          class="cert-card__link"
          href="${escapeHtml(cert.link)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver certificado
          <svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
          </svg>
        </a>
      `;
    } else if (cert.image) {
      actionMarkup = `
        <button
          type="button"
          class="cert-card__link"
          data-cert-image-src="${escapeHtml(cert.image)}"
        >
          Ver certificado
          <svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </button>
      `;
    } else {
      const label = cert.statusText || 'Certificado pronto para vincular';
      actionMarkup = `<span class="cert-card__status">${escapeHtml(label)}</span>`;
    }

    return `
      <article class="${cardClass}">
        <div class="cert-card__header">
          <span class="${badgeClass}">${escapeHtml(cert.type)}</span>
          <div class="cert-card__meta-right">
            ${hoursHtml}
            <span class="cert-card__period">${escapeHtml(cert.period)}</span>
          </div>
        </div>
        <h3 class="cert-card__title">${escapeHtml(cert.title)}</h3>
        <p class="cert-card__org">${escapeHtml(cert.institution)}</p>
        <p class="cert-card__desc">${escapeHtml(cert.description)}</p>
        <div class="cert-card__footer">${actionMarkup}</div>
      </article>
    `;
  }).join('');

  // Permite abrir imagem local de certificado diretamente no Lightbox (com navegação entre certificados)
  els.certsGrid.querySelectorAll('[data-cert-image-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.certImageSrc;
      const startIdx = Math.max(
        0,
        lightboxPool.findIndex((item) => item.src === src)
      );
      openLightbox(lightboxPool, startIdx, btn);
    });
  });

  // Botão para expandir/recolher quando estiver na aba "Todos"
  if (els.certsActions) {
    if (state.certCategory === 'Todos' && filtered.length > 8) {
      els.certsActions.innerHTML = `
        <button type="button" class="btn btn--secondary" id="toggle-certs-btn">
          ${
            state.showAllCerts
              ? 'Mostrar apenas destaques'
              : `Ver todos os certificados (${filtered.length})`
          }
        </button>
      `;
      const toggleBtn = document.getElementById('toggle-certs-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          state.showAllCerts = !state.showAllCerts;
          renderCertificates(true);
        });
      }
    } else {
      els.certsActions.innerHTML = '';
    }
  }
}

/* ============================================================================
 * 5. MODAL DE PROJETO + GALERIA INTERATIVA
 * ========================================================================== */

function renderModalGallery(project) {
  const gallery = project.gallery || [];

  if (!gallery.length) {
    els.modalGallery.innerHTML = `
      <div class="gallery-stage">
        ${buildPlaceholderMarkup(project)}
      </div>
    `;
    return;
  }

  const current = gallery[state.activeGalleryIndex] || gallery[0];

  const thumbsHtml =
    gallery.length > 1
      ? `
        <div class="gallery-thumbs" role="tablist" aria-label="Miniaturas das telas do projeto">
          ${gallery
            .map(
              (item, idx) => `
              <button
                type="button"
                class="gallery-thumb ${idx === state.activeGalleryIndex ? 'is-active' : ''}"
                role="tab"
                aria-selected="${idx === state.activeGalleryIndex}"
                aria-label="Visualizar tela ${idx + 1} de ${gallery.length}"
                data-thumb-index="${idx}"
              >
                <img src="${escapeHtml(item.src)}" alt="" loading="lazy" />
              </button>
            `
            )
            .join('')}
        </div>
      `
      : '';

  els.modalGallery.innerHTML = `
    <div class="gallery-stage">
      <button
        type="button"
        class="gallery-stage__btn"
        id="gallery-zoom-trigger"
        aria-label="Ampliar imagem em tela cheia"
      >
        <img
          class="gallery-stage__img"
          src="${escapeHtml(current.src)}"
          alt="${escapeHtml(current.caption || project.title)}"
        />
      </button>
      <span class="gallery-stage__zoom-hint" aria-hidden="true">
        <svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          <line x1="11" x2="11" y1="8" y2="14" />
          <line x1="8" x2="14" y1="11" y2="11" />
        </svg>
        Clique para ampliar
      </span>
    </div>
    ${current.caption ? `<p class="gallery-caption">${escapeHtml(current.caption)}</p>` : ''}
    ${thumbsHtml}
  `;

  // Clique na imagem principal abre o Lightbox ampliado
  const zoomTrigger = document.getElementById('gallery-zoom-trigger');
  if (zoomTrigger) {
    zoomTrigger.addEventListener('click', () => {
      openLightbox(gallery, state.activeGalleryIndex, zoomTrigger);
    });
  }

  // Troca de tela pelas miniaturas
  els.modalGallery.querySelectorAll('[data-thumb-index]').forEach((thumbBtn) => {
    thumbBtn.addEventListener('click', () => {
      state.activeGalleryIndex = Number(thumbBtn.dataset.thumbIndex);
      renderModalGallery(project);
    });
  });
}

function openProjectModal(projectId, triggerElement) {
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project) return;

  state.activeProject = project;
  state.activeGalleryIndex = 0;
  state.lastFocusedElement = triggerElement || document.activeElement;

  els.modalCategory.textContent = project.category;
  els.modalTitle.textContent = project.title;
  els.modalSummary.textContent = project.summary;
  els.modalProblem.textContent = project.problem;
  els.modalArchitecture.textContent = project.architecture;
  els.modalImpact.textContent = project.impact;

  els.modalTechList.innerHTML = project.technologies
    .map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
    .join('');

  renderModalGallery(project);

  els.modal.classList.add('is-open');
  els.modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');

  // Move o foco para o botão fechar para boa acessibilidade
  window.setTimeout(() => els.modalCloseBtn.focus(), 60);
}

function closeProjectModal() {
  if (!els.modal.classList.contains('is-open')) return;

  els.modal.classList.remove('is-open');
  els.modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  state.activeProject = null;

  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus();
  }
}

/* ============================================================================
 * 6. LIGHTBOX (AMPLIAÇÃO DE IMAGENS EM TELA CHEIA)
 * ========================================================================== */

function updateLightboxView() {
  const item = state.lightboxImages[state.lightboxIndex];
  if (!item) return;

  els.lightboxImg.src = item.src;
  els.lightboxImg.alt = item.caption || 'Imagem ampliada';
  els.lightboxCaption.textContent = item.caption || '';

  const hasMultiple = state.lightboxImages.length > 1;
  els.lightboxPrev.hidden = !hasMultiple;
  els.lightboxNext.hidden = !hasMultiple;
}

function openLightbox(images, startIndex = 0, returnFocusTo = null) {
  if (!images || !images.length) return;

  state.lightboxImages = images;
  state.lightboxIndex = startIndex;
  state.lightboxReturnFocus = returnFocusTo;

  updateLightboxView();

  els.lightbox.classList.add('is-open');
  els.lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');

  window.setTimeout(() => els.lightboxCloseBtn.focus(), 50);
}

function closeLightbox() {
  if (!els.lightbox.classList.contains('is-open')) return;

  els.lightbox.classList.remove('is-open');
  els.lightbox.setAttribute('aria-hidden', 'true');

  // Só libera o scroll da página se o modal de projeto não estiver aberto por baixo
  if (!els.modal.classList.contains('is-open')) {
    document.body.classList.remove('no-scroll');
  }

  if (state.lightboxReturnFocus && typeof state.lightboxReturnFocus.focus === 'function') {
    state.lightboxReturnFocus.focus();
  }
}

function stepLightbox(direction) {
  if (state.lightboxImages.length <= 1) return;
  const total = state.lightboxImages.length;
  state.lightboxIndex = (state.lightboxIndex + direction + total) % total;
  updateLightboxView();
}

/* ============================================================================
 * 7. FOTO DE PERFIL (FALLBACK ELEGANTE), NAVBAR, SCROLL-SPY & FADE-IN
 * ========================================================================== */

function initProfileFallback() {
  if (!els.profilePhoto || !els.avatarFrame) return;

  const activateFallback = () => {
    els.avatarFrame.classList.add('is-fallback');
  };

  els.profilePhoto.addEventListener('error', activateFallback);

  // Caso a imagem já tenha falhado antes do JS anexar o listener
  if (els.profilePhoto.complete && els.profilePhoto.naturalWidth === 0) {
    activateFallback();
  }
}

function initMobileMenu() {
  if (!els.navToggle || !els.navMobile) return;

  const closeMenu = () => {
    els.navMobile.hidden = true;
    els.navToggle.setAttribute('aria-expanded', 'false');
    els.navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
  };

  els.navToggle.addEventListener('click', () => {
    const isOpen = !els.navMobile.hidden;
    if (isOpen) {
      closeMenu();
    } else {
      els.navMobile.hidden = false;
      els.navToggle.setAttribute('aria-expanded', 'true');
      els.navToggle.setAttribute('aria-label', 'Fechar menu de navegação');
    }
  });

  // Fecha ao clicar em qualquer link do menu mobile
  els.navMobile.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Fecha automaticamente ao redimensionar para desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) closeMenu();
  });

  // Fecha com Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !els.navMobile.hidden) {
      closeMenu();
    }
  });
}

function initScrollEffects() {
  // 1) Borda e fundo da navbar ao rolar
  const handleNavbarScroll = () => {
    if (!els.navbar) return;
    els.navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // 2) Animação suave (fade-in) com IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 3) Destaque do link ativo no menu conforme a seção visível
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeHref = `#${entry.target.id}`;
          els.navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

function initCopyEmail() {
  if (!els.copyEmailBtn) return;

  let resetTimer = null;
  const labelEl = els.copyEmailBtn.querySelector('.copy-btn__label');

  els.copyEmailBtn.addEventListener('click', async () => {
    const email = els.copyEmailBtn.dataset.email || '';
    if (!email) return;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      els.copyEmailBtn.classList.add('is-copied');
      if (labelEl) labelEl.textContent = 'Copiado!';

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        els.copyEmailBtn.classList.remove('is-copied');
        if (labelEl) labelEl.textContent = 'Copiar';
      }, 2200);
    } catch {
      // Caso o navegador bloqueie clipboard, mantém o comportamento padrão silenciosamente
    }
  });
}

function initModalAndLightboxEvents() {
  // Fechar modal clicando no backdrop ou no botão X
  els.modal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeProjectModal);
  });

  // Fechar lightbox clicando no backdrop ou no botão X
  els.lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  // Navegação anterior / próxima no lightbox
  els.lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  els.lightboxNext.addEventListener('click', () => stepLightbox(1));

  // Atalhos de teclado globais (Escape e setas)
  document.addEventListener('keydown', (event) => {
    const isLightboxOpen = els.lightbox.classList.contains('is-open');
    const isModalOpen = els.modal.classList.contains('is-open');

    if (event.key === 'Escape') {
      if (isLightboxOpen) {
        closeLightbox();
      } else if (isModalOpen) {
        closeProjectModal();
      }
      return;
    }

    if (isLightboxOpen) {
      if (event.key === 'ArrowLeft') stepLightbox(-1);
      if (event.key === 'ArrowRight') stepLightbox(1);
    }
  });
}

/* ============================================================================
 * 8. INICIALIZAÇÃO
 * ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initProfileFallback();
  renderProjects();
  renderCertificateFilters();
  renderCertificates();
  initMobileMenu();
  initScrollEffects();
  initCopyEmail();
  initModalAndLightboxEvents();
});
