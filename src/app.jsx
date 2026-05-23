// src/app.jsx — App shell: sidebar + content + tweaks panel

const { useState: useSa, useEffect: useEa, useRef: useRa } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "valor",
  "density": "cozy",
  "radius": "soft",
  "fontFamily": "ibm-plex",
  "inputVariant": "none",
  "tableLines": "on"
}/*EDITMODE-END*/;

// Palettes — each is a primary scale (50..900)
// Generated from a base hue with consistent chroma curve
function paletteForHue(h, baseChroma = 0.1) {
  return {
    50:  `oklch(0.97 ${baseChroma * 0.12} ${h})`,
    100: `oklch(0.93 ${baseChroma * 0.25} ${h})`,
    200: `oklch(0.85 ${baseChroma * 0.5} ${h})`,
    300: `oklch(0.72 ${baseChroma * 0.8} ${h})`,
    400: `oklch(0.55 ${baseChroma} ${h})`,
    500: `oklch(0.42 ${baseChroma} ${h})`,
    600: `oklch(0.34 ${baseChroma * 0.8} ${h})`,
    700: `oklch(0.28 ${baseChroma * 0.6} ${h})`,
    800: `oklch(0.22 ${baseChroma * 0.4} ${h})`,
    900: `oklch(0.16 ${baseChroma * 0.25} ${h})`,
  };
}

// Valor — paleta tunada pra match com a referência do cliente:
//  - header verde escuro (primary-800)
//  - botão primário verde vivo (primary-500/600)
const PALETTES = {
  valor:    {  // tuned para o novo design do cliente
    50:  'oklch(0.97 0.025 152)',
    100: 'oklch(0.93 0.05 152)',
    200: 'oklch(0.85 0.09 152)',
    300: 'oklch(0.72 0.13 152)',
    400: 'oklch(0.6 0.16 150)',
    500: 'oklch(0.5 0.16 150)',
    600: 'oklch(0.42 0.13 152)',
    700: 'oklch(0.34 0.09 155)',
    800: 'oklch(0.28 0.06 158)',
    900: 'oklch(0.2 0.04 160)',
  },
  slate:    paletteForHue(250, 0.08),  // deep navy/slate — corporate classic
  burgundy: paletteForHue(20,  0.09),  // warm burgundy — financial
  graphite: paletteForHue(260, 0.02),  // monochrome neutral
};

const DENSITY = {
  compact: { row: 28, field: 28, padX: 8  },
  cozy:    { row: 36, field: 34, padX: 12 },
  comfy:   { row: 44, field: 40, padX: 16 },
};

const RADIUS = {
  sharp: { sm: 2, md: 3, lg: 4,  xl: 6 },
  soft:  { sm: 4, md: 6, lg: 8,  xl: 12 },
  round: { sm: 8, md: 10, lg: 14, xl: 18 },
};

const FONTS = {
  'ibm-plex': { sans: "'IBM Plex Sans', sans-serif",     mono: "'IBM Plex Mono', monospace" },
  'inter':    { sans: "'Inter', sans-serif",             mono: "'JetBrains Mono', monospace" },
  'dm':       { sans: "'DM Sans', sans-serif",           mono: "'DM Mono', monospace" },
  'geist':    { sans: "'Geist', sans-serif",             mono: "'Geist Mono', monospace" },
};

const NAV = [
  {
    title: 'Fundamentos',
    items: [
      { id: 'foundations', label: 'Tokens', icon: <I.sparkles size={14}/> },
    ]
  },
  {
    title: 'Primitivos',
    items: [
      { id: 'buttons',  label: 'Buttons',       icon: <I.command size={14}/> },
      { id: 'inputs',   label: 'Formulário',    icon: <I.doc size={14}/> },
      { id: 'display',  label: 'Exibição',      icon: <I.users size={14}/> },
      { id: 'feedback', label: 'Feedback',      icon: <I.bell size={14}/> },
      { id: 'overlays', label: 'Sobreposições', icon: <I.layers size={14}/> },
      { id: 'nav',      label: 'Navegação',     icon: <I.arrowRight size={14}/> },
    ]
  },
  {
    title: 'Dashboard (novo)',
    items: [
      { id: 'patterns', label: 'KPI · Progress · Chart', icon: <I.sparkles size={14}/> },
    ]
  },
  {
    title: 'Documentos (novo)',
    items: [
      { id: 'docs-imoveis', label: 'Docs por Matrícula', icon: <I.doc size={14}/> },
      { id: 'docs-upload',  label: 'Upload (modal)',     icon: <I.upload size={14}/> },
      { id: 'docs-tipo',    label: 'Tipo de Documento',  icon: <I.settings size={14}/> },
    ]
  },
  {
    title: 'Padrões compostos',
    items: [
      { id: 'pattern-empresa', label: 'Tela Empresa (novo)', icon: <I.building size={14}/> },
      { id: 'empresas',  label: 'Listagem Empresas',  icon: <I.building size={14}/> },
      { id: 'pessoas',   label: 'Listagem Pessoas',   icon: <I.user size={14}/> },
      { id: 'contratos', label: 'Tabela Contratos',   icon: <I.contract size={14}/> },
    ]
  }
];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [active, setActive] = useSa('foundations');
  const contentRef = useRa(null);

  // Apply tweak values to CSS variables
  useEa(() => {
    const root = document.documentElement;
    const pal = PALETTES[t.palette] || PALETTES.slate;
    for (const [k, v] of Object.entries(pal)) root.style.setProperty(`--primary-${k}`, v);

    const d = DENSITY[t.density] || DENSITY.cozy;
    root.style.setProperty('--row-h', `${d.row}px`);
    root.style.setProperty('--field-h', `${d.field}px`);
    root.style.setProperty('--pad-x', `${d.padX}px`);

    const r = RADIUS[t.radius] || RADIUS.soft;
    root.style.setProperty('--r-sm', `${r.sm}px`);
    root.style.setProperty('--r-md', `${r.md}px`);
    root.style.setProperty('--r-lg', `${r.lg}px`);
    root.style.setProperty('--r-xl', `${r.xl}px`);

    const f = FONTS[t.fontFamily] || FONTS['ibm-plex'];
    root.style.setProperty('--font-sans', f.sans);
    root.style.setProperty('--font-mono', f.mono);

    // Input variant override (global, via body data attribute)
    if (t.inputVariant && t.inputVariant !== 'none') {
      document.body.setAttribute('data-iv', t.inputVariant);
    } else {
      document.body.removeAttribute('data-iv');
    }

    // Table row separator lines: on | off (zebra) | none (sem nada)
    document.body.setAttribute('data-tl', t.tableLines || 'on');
  }, [t.palette, t.density, t.radius, t.fontFamily, t.inputVariant, t.tableLines]);

  // Scrollspy
  useEa(() => {
    const ids = NAV.flatMap(g => g.items.map(i => i.id));
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: [0, 0.25, 0.5, 1] }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const jump = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const activeTitle = NAV.flatMap(g => g.items).find(i => i.id === active)?.label || '';

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar__brand">
          <div className="brand__mark">V</div>
          <div>
            <div className="brand__name">Valor</div>
            <div className="brand__sub">design-system v2</div>
          </div>
        </div>
        {NAV.map(group => (
          <div className="sidebar__group" key={group.title}>
            <h4>{group.title}</h4>
            {group.items.map(it => (
              <button key={it.id}
                      className={cn('sidebar__link', active === it.id && 'is-active')}
                      onClick={() => jump(it.id)}>
                {it.icon}
                <span>{it.label}</span>
              </button>
            ))}
          </div>
        ))}
        <div className="sidebar__foot">
          fsd · react 19 · tailwind 4<br/>
          radix · zustand · tanstack-query
        </div>
      </aside>

      <main className="main" ref={contentRef}>
        <div className="topbar">
          <div className="topbar__crumb">design-system / <b>{activeTitle}</b></div>
          <div className="topbar__right">
            <InputGroup leftIcon={<I.search size={14}/>}>
              <Input placeholder="Buscar componente…" style={{ width: 220 }}/>
            </InputGroup>
            <span className="kbd">⌘</span><span className="kbd">K</span>
            <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 4px' }}/>
            <Tooltip label="Notificações">
              <Button variant="ghost" icon><I.bell size={14}/></Button>
            </Tooltip>
            <Avatar name="Você" size="sm"/>
          </div>
        </div>

        <div className="content">
          <FoundationsSection/>
          <ButtonsSection/>
          <InputsSection/>
          <DisplaySection/>
          <FeedbackSection/>
          <OverlaysSection/>
          <NavSection/>
          <NewPrimitivesSection/>
          <DocumentosImoveisSection/>
          <UploadModalSection/>
          <TipoDocumentoSection/>
          <EmpresaPatternSection/>
          <EmpresasSection/>
          <PessoasSection/>
          <ContratosSection/>

          <footer style={{ padding: '40px 0 32px', color: 'var(--text-subtle)', fontSize: 12, fontFamily: 'var(--font-mono)', borderTop: '1px solid var(--border)' }}>
            valor · playground · 10 componentes · 3 padrões compostos · arquitetura FSD
          </footer>
        </div>
      </main>

      {/* Tweaks panel */}
      <TweaksPanel>
        <TweakSection label="Cor da marca"/>
        <TweakRadio
          label="Paleta de cores"
          value={t.palette}
          options={[
            { value: 'valor',    label: 'Verde Valor' },
            { value: 'slate',    label: 'Azul corporativo' },
            { value: 'burgundy', label: 'Vinho' },
            { value: 'graphite', label: 'Grafite' },
          ]}
          onChange={(v) => setTweak('palette', v)}
        />
        <TweakSelect
          label="Fonte do sistema"
          value={t.fontFamily}
          options={[
            { value: 'ibm-plex', label: 'IBM Plex (clássico moderno)' },
            { value: 'dm',       label: 'DM Sans (geométrico)' },
            { value: 'geist',    label: 'Geist (minimalista)' },
            { value: 'inter',    label: 'Inter (familiar)' },
          ]}
          onChange={(v) => setTweak('fontFamily', v)}
        />
        <TweakSection label="Tamanho e espaçamento"/>
        <TweakRadio
          label="Densidade das telas"
          value={t.density}
          options={[
            { value: 'compact', label: 'Compacto' },
            { value: 'cozy',    label: 'Normal' },
            { value: 'comfy',   label: 'Confortável' },
          ]}
          onChange={(v) => setTweak('density', v)}
        />
        <TweakRadio
          label="Cantos arredondados"
          value={t.radius}
          options={[
            { value: 'sharp', label: 'Reto' },
            { value: 'soft',  label: 'Suave' },
            { value: 'round', label: 'Arredondado' },
          ]}
          onChange={(v) => setTweak('radius', v)}
        />
        <TweakSection label="Aspecto dos campos"/>
        <TweakSelect
          label="Estilo dos campos de formulário"
          value={t.inputVariant}
          options={[
            { value: 'none',             label: 'Padrão (definido por componente)' },
            { value: 'card',             label: 'Cartolado — borda + fundo' },
            { value: 'underline',        label: 'Linha inferior — sempre visível' },
            { value: 'underline-focus',  label: 'Linha inferior — só ao clicar' },
            { value: 'clean',            label: 'Limpo — sem borda nem linha' },
          ]}
          onChange={(v) => setTweak('inputVariant', v)}
        />
        <TweakSection label="Aspecto das tabelas"/>
        <TweakRadio
          label="Linhas separadoras"
          value={t.tableLines}
          options={[
            { value: 'on',   label: 'Com linhas' },
            { value: 'off',  label: 'Zebra' },
            { value: 'none', label: 'Sem separador' },
          ]}
          onChange={(v) => setTweak('tableLines', v)}
        />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
