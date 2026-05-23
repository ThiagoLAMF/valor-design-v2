// src/sections.jsx — Each section showcases a slice of the design system.
// Sections render the components from primitives.jsx with realistic content.

const { useState: useS, useMemo: useM } = React;

// ─────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────
function Section({ id, title, slug, desc, children }) {
  return (
    <section id={id} className="section" data-screen-label={`${id} ${title}`}>
      <header className="section__h">
        <h2 className="section__title">{title}</h2>
        <span className="section__id">{slug}</span>
      </header>
      {desc && <p className="section__desc">{desc}</p>}
      {children}
    </section>
  );
}

function Sub({ title, children, code }) {
  return (
    <div className="subsection">
      {title && <h3 className="subsection__title">{title}</h3>}
      <div className="demo">
        <div className="demo__body">{children}</div>
        {code && (
          <div className="demo__foot">
            <span className="demo__code">{code}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Foundations — Colors, Type, Spacing/Radius
// ─────────────────────────────────────────────────────────────────────
function FoundationsSection() {
  const primaryScale = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  const neutrals = [
    { name: 'bg',           v: 'var(--bg)' },
    { name: 'surface',      v: 'var(--surface)' },
    { name: 'surface-sunk', v: 'var(--surface-sunk)' },
    { name: 'border',       v: 'var(--border)' },
    { name: 'border-strong',v: 'var(--border-strong)' },
    { name: 'text-subtle',  v: 'var(--text-subtle)' },
    { name: 'text-muted',   v: 'var(--text-muted)' },
    { name: 'text',         v: 'var(--text)' },
  ];
  const semantic = [
    { name: 'success', v: 'var(--success)' },
    { name: 'warning', v: 'var(--warning)' },
    { name: 'danger',  v: 'var(--danger)' },
    { name: 'info',    v: 'var(--info)' },
  ];
  const typeScale = [
    { name: 'display', size: '36 / 1.2', cls: { fontSize: 36, lineHeight: 1.2, fontWeight: 600, letterSpacing: '-0.02em' }, text: 'Valor — Plataforma de gestão' },
    { name: 'h1',      size: '28 / 1.2', cls: { fontSize: 28, lineHeight: 1.2, fontWeight: 600, letterSpacing: '-0.015em' }, text: 'Listagem de Empresas' },
    { name: 'h2',      size: '22 / 1.25', cls: { fontSize: 22, lineHeight: 1.25, fontWeight: 600, letterSpacing: '-0.01em' }, text: 'Contratos em aberto' },
    { name: 'h3',      size: '18 / 1.3', cls: { fontSize: 18, lineHeight: 1.3, fontWeight: 600 }, text: 'Dados cadastrais' },
    { name: 'body-lg', size: '16 / 1.5', cls: { fontSize: 16, lineHeight: 1.5 }, text: 'Capital de giro com carência de até 12 meses para o ciclo da safra.' },
    { name: 'body',    size: '14 / 1.5', cls: { fontSize: 14, lineHeight: 1.5 }, text: 'Texto padrão do sistema. Usado em conteúdo, descrições e tabelas.' },
    { name: 'small',   size: '13 / 1.45', cls: { fontSize: 13, lineHeight: 1.45 }, text: 'Texto secundário, hints e descrições curtas.' },
    { name: 'caption', size: '11 / 1.4 · MONO', cls: { fontSize: 11, lineHeight: 1.4, fontFamily: 'var(--font-mono)', color: 'var(--text-subtle)', letterSpacing: '0.04em' }, text: 'CT-90412 · 12.345.678/0001-90' },
  ];
  const radii = [4, 6, 8, 12, 999];
  const shadows = [
    { name: 'sm', v: 'var(--sh-sm)' },
    { name: 'md', v: 'var(--sh-md)' },
    { name: 'lg', v: 'var(--sh-lg)' },
    { name: 'xl', v: 'var(--sh-xl)' },
  ];

  return (
    <Section id="foundations" title="Fundamentos" slug="design-system/tokens"
             desc="Tokens que definem a identidade visual. Cada token vira uma variável CSS e um valor TS em design-system/tokens/.">

      <Sub title="Cor primária" code="tokens/colors.ts → primary[50..900]">
        <div className="swatches" style={{ width: '100%' }}>
          {primaryScale.map(n => (
            <div className="swatch" key={n}>
              <div className="swatch__chip" style={{ background: `var(--primary-${n})` }}/>
              <div className="swatch__meta">
                <div className="swatch__name">primary.{n}</div>
                <div className="swatch__val">--primary-{n}</div>
              </div>
            </div>
          ))}
        </div>
      </Sub>

      <Sub title="Neutros" code="tokens/colors.ts → neutral">
        <div className="swatches" style={{ width: '100%' }}>
          {neutrals.map(c => (
            <div className="swatch" key={c.name}>
              <div className="swatch__chip" style={{ background: c.v, borderBottom: '1px solid var(--border)' }}/>
              <div className="swatch__meta">
                <div className="swatch__name">{c.name}</div>
                <div className="swatch__val">{c.v}</div>
              </div>
            </div>
          ))}
        </div>
      </Sub>

      <Sub title="Semânticos" code="tokens/colors.ts → semantic">
        <div className="swatches" style={{ width: '100%' }}>
          {semantic.map(c => (
            <div className="swatch" key={c.name}>
              <div className="swatch__chip" style={{ background: c.v }}/>
              <div className="swatch__meta">
                <div className="swatch__name">{c.name}</div>
                <div className="swatch__val">{c.v}</div>
              </div>
            </div>
          ))}
        </div>
      </Sub>

      <Sub title="Tipografia" code="tokens/typography.ts">
        <div style={{ width: '100%' }}>
          {typeScale.map(t => (
            <div className="type-row" key={t.name}>
              <span className="type-row__name">{t.name}</span>
              <span className="type-row__size">{t.size}</span>
              <span style={t.cls}>{t.text}</span>
            </div>
          ))}
        </div>
      </Sub>

      <Sub title="Raio &amp; sombras" code="tokens/borders.ts · tokens/shadows.ts">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, width: '100%' }}>
          {radii.map(r => (
            <div key={r} className="swatch">
              <div style={{ height: 64, display: 'grid', placeItems: 'center' }}>
                <div style={{ width: 56, height: 40, background: 'var(--primary-100)', border: '1px solid var(--primary-300)', borderRadius: r === 999 ? r : r }}/>
              </div>
              <div className="swatch__meta">
                <div className="swatch__name">r-{r === 999 ? 'full' : r}</div>
                <div className="swatch__val">{r === 999 ? '999px' : `${r}px`}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, width: '100%', marginTop: 12 }}>
          {shadows.map(s => (
            <div key={s.name} className="swatch">
              <div style={{ height: 72, display: 'grid', placeItems: 'center' }}>
                <div style={{ width: 56, height: 40, background: 'var(--surface)', borderRadius: 6, boxShadow: s.v }}/>
              </div>
              <div className="swatch__meta">
                <div className="swatch__name">shadow.{s.name}</div>
                <div className="swatch__val">{s.v}</div>
              </div>
            </div>
          ))}
        </div>
      </Sub>
    </Section>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Buttons
// ─────────────────────────────────────────────────────────────────────
function ButtonsSection() {
  const [loading, setLoading] = useS(false);
  return (
    <Section id="buttons" title="Buttons" slug="design-system/components/Button"
             desc="Botão é o componente mais visível do sistema. Variantes mapeiam intenção: primary para CTAs únicas, secondary para ações neutras, ghost para ações de baixa hierarquia, danger para destrutivas.">

      <Sub title="Variantes" code='<Button variant="primary | secondary | ghost | danger | link" />'>
        <Button variant="primary">Salvar empresa</Button>
        <Button variant="secondary">Cancelar</Button>
        <Button variant="ghost">Ver detalhes</Button>
        <Button variant="danger">Excluir</Button>
        <Button variant="link">Abrir documentação</Button>
      </Sub>

      <Sub title="Tamanhos" code='size="sm | md | lg"'>
        <Button variant="primary" size="sm">Novo</Button>
        <Button variant="primary" size="md">Novo</Button>
        <Button variant="primary" size="lg">Novo</Button>
      </Sub>

      <Sub title="Com ícones" code='leftIcon / rightIcon / icon'>
        <Button variant="primary" leftIcon={<I.plus size={14}/>}>Nova empresa</Button>
        <Button variant="secondary" leftIcon={<I.download size={14}/>}>Exportar CSV</Button>
        <Button variant="secondary" rightIcon={<I.chevDown size={14}/>}>Mais ações</Button>
        <Button variant="ghost" icon aria-label="Mais"><I.moreV size={14}/></Button>
        <Button variant="secondary" icon aria-label="Configurações"><I.settings size={14}/></Button>
      </Sub>

      <Sub title="Estados" code="loading · disabled">
        <Button variant="primary" loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1400); }}>
          {loading ? 'Salvando...' : 'Clique para simular'}
        </Button>
        <Button variant="primary" disabled>Indisponível</Button>
        <Button variant="secondary" disabled>Desabilitado</Button>
      </Sub>
    </Section>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Inputs / Form
// ─────────────────────────────────────────────────────────────────────
function InputsSection() {
  const [cnpj, setCnpj] = useS('12.345.678/0001-90');
  const [uf, setUf] = useS('SP');
  const [tag, setTag] = useS(false);
  return (
    <Section id="inputs" title="Formulário" slug="design-system/components/{Input,Select,...}"
             desc="Todos os campos seguem a mesma anatomia: Label · Field · Hint/Error. Em produção React Hook Form + Zod faz o controle e validação.">

      <Sub title="Inputs básicos">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, width: '100%' }}>
          <Field label="Razão social" required>
            <Input placeholder="Ex.: Agropecuária Vale Verde LTDA" defaultValue="Agropecuária Vale Verde LTDA"/>
          </Field>
          <Field label="Nome fantasia">
            <Input placeholder="Opcional"/>
          </Field>
          <Field label="CNPJ" required hint="Validação pela Receita ao salvar">
            <InputGroup leftIcon={<I.doc size={14}/>}>
              <Input className="input" value={cnpj} onChange={e => setCnpj(e.target.value)} style={{ background: 'transparent', border: 'none', height: '100%' }}/>
            </InputGroup>
          </Field>
          <Field label="Inscrição estadual" error="Inscrição não confere com a UF informada">
            <Input error placeholder="000.000.000.000" defaultValue="123.456.789.000"/>
          </Field>
          <Field label="Faturamento anual" hint="Em milhões de R$">
            <InputGroup leftAddon="R$" rightAddon="MM">
              <Input className="input" placeholder="0,00" defaultValue="12,4" style={{ background: 'transparent', border: 'none', height: '100%', textAlign: 'right' }}/>
            </InputGroup>
          </Field>
          <Field label="Site">
            <InputGroup leftAddon="https://">
              <Input className="input" placeholder="empresa.com.br" style={{ background: 'transparent', border: 'none', height: '100%' }}/>
            </InputGroup>
          </Field>
        </div>
      </Sub>

      <Sub title="Search + Select" code='<Select> renderiza Radix Select em produção'>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12, width: '100%' }}>
          <InputGroup leftIcon={<I.search size={14}/>}>
            <Input placeholder="Pesquisar por razão social, CNPJ, cidade…"/>
          </InputGroup>
          <Select value={uf} onChange={setUf} options={[
            { value: 'SP', label: 'São Paulo' },
            { value: 'RS', label: 'Rio Grande do Sul' },
            { value: 'PR', label: 'Paraná' },
            { value: 'MT', label: 'Mato Grosso' },
            { value: 'MG', label: 'Minas Gerais' },
            { value: 'GO', label: 'Goiás' },
          ]}/>
          <Select placeholder="Segmento" options={[
            { value: 'pec', label: 'Pecuária' },
            { value: 'gra', label: 'Grãos' },
            { value: 'caf', label: 'Café' },
            { value: 'imo', label: 'Imobiliário' },
          ]}/>
        </div>
      </Sub>

      <Sub title="Textarea">
        <Field label="Observações internas" hint="Visível apenas para o time interno">
          <Textarea placeholder="Ex.: cliente em renegociação após atraso de 60d na safra anterior."/>
        </Field>
      </Sub>

      <Sub title="Seleção" code="Checkbox · Radio · Switch">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Checkbox checked onChange={()=>{}}>Aceito os termos de uso</Checkbox>
          <Checkbox checked={false} onChange={()=>{}}>Receber alertas por e-mail</Checkbox>
          <Checkbox indeterminate onChange={()=>{}}>3 de 5 selecionados</Checkbox>
          <Checkbox disabled checked>Opção bloqueada</Checkbox>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginLeft: 32 }}>
          <Radio name="g" checked onChange={()=>{}}>Pessoa Jurídica</Radio>
          <Radio name="g" onChange={()=>{}}>Pessoa Física</Radio>
          <Radio name="g" onChange={()=>{}}>Produtor Rural</Radio>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginLeft: 32 }}>
          <Switch checked={tag} onChange={setTag}>Ativar 2FA</Switch>
          <Switch checked onChange={()=>{}}>Notificações habilitadas</Switch>
          <Switch disabled>Recurso indisponível</Switch>
        </div>
      </Sub>
    </Section>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Display: Badge, Avatar, Tag
// ─────────────────────────────────────────────────────────────────────
function DisplaySection() {
  return (
    <Section id="display" title="Exibição" slug="design-system/components/{Badge,Avatar}"
             desc="Componentes para mostrar estado e identidade. Badges seguem a paleta semântica; Avatares geram cor a partir do nome.">

      <Sub title="Badges — variantes neutras">
        <Badge>Rascunho</Badge>
        <Badge variant="primary">Em revisão</Badge>
        <Badge variant="solid">Destaque</Badge>
        <Badge>SP</Badge>
        <Badge>R$ 1,2 MM</Badge>
      </Sub>

      <Sub title="Status semânticos" code="<StatusBadge value='ativa'/>">
        <StatusBadge value="ativa"/>
        <StatusBadge value="pendente"/>
        <StatusBadge value="inativa"/>
        <StatusBadge value="atraso"/>
        <StatusBadge value="em-analise"/>
        <StatusBadge value="liquidado"/>
      </Sub>

      <Sub title="Avatares" code='<Avatar name="..." size="xs|sm|md|lg|xl"/>'>
        <Avatar name="Helena Marques" size="xs"/>
        <Avatar name="Ricardo Lima" size="sm"/>
        <Avatar name="Bianca Souza"/>
        <Avatar name="Felipe Antunes" size="lg"/>
        <Avatar name="Augusto Ribeiro" size="xl"/>
      </Sub>

      <Sub title="Pilha de avatares (+ contador)">
        <div className="avatar-stack">
          <Avatar name="Helena Marques"/>
          <Avatar name="Ricardo Lima"/>
          <Avatar name="Bianca Souza"/>
          <Avatar name="Felipe Antunes"/>
          <span className="avatar" style={{ background: 'var(--surface-sunk)', color: 'var(--text-muted)', border: '2px solid var(--surface)', marginLeft: -8, fontSize: 11 }}>+8</span>
        </div>
      </Sub>

      <Sub title="Atalhos de teclado">
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Buscar:</span>
        <span className="kbd">⌘</span><span className="kbd">K</span>
        <span style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 16 }}>Nova empresa:</span>
        <span className="kbd">N</span>
        <span style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 16 }}>Confirmar:</span>
        <span className="kbd">↵</span>
      </Sub>
    </Section>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Feedback: Alert, Tooltip, Toast
// ─────────────────────────────────────────────────────────────────────
function FeedbackSection() {
  return (
    <Section id="feedback" title="Feedback" slug="design-system/components/{Alert,Toast,Tooltip}"
             desc="Comunicação assíncrona com o usuário. Inline (Alert) para informações persistentes na tela; Toast para confirmações pontuais; Tooltip para detalhes em hover.">

      <Sub title="Alerts">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
          <Alert variant="info" title="Importação em andamento">
            127 de 340 empresas processadas. Você receberá um email ao concluir.
          </Alert>
          <Alert variant="success" title="Contrato salvo">
            CT-90412 atualizado com sucesso. Os campos modificados foram registrados no histórico.
          </Alert>
          <Alert variant="warning" title="CNPJ não validado">
            A consulta à Receita falhou. Os dados foram salvos, mas marcados como pendentes.
          </Alert>
          <Alert variant="danger" title="Falha ao processar contrato" onClose={()=>{}}>
            Parcela 12/36 com valor inconsistente. Revise antes de tentar novamente.
          </Alert>
        </div>
      </Sub>

      <Sub title="Tooltip">
        <Tooltip label="Adicionar nova empresa (N)">
          <Button variant="primary" icon><I.plus size={14}/></Button>
        </Tooltip>
        <Tooltip label="Exportar resultado da pesquisa">
          <Button variant="secondary" icon><I.download size={14}/></Button>
        </Tooltip>
        <Tooltip label="12 contratos em aberto · 3 vencendo esta semana">
          <Badge variant="warning" dot>12 em aberto</Badge>
        </Tooltip>
      </Sub>

      <Sub title="Toast">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Toast variant="success" title="Empresa criada" message="Agropecuária Vale Verde foi adicionada."/>
          <Toast variant="info" title="Sincronização iniciada" message="A planilha será processada em segundo plano."/>
          <Toast variant="warning" title="Sessão expirando" message="Sua sessão expira em 5 minutos."/>
          <Toast variant="danger" title="Erro ao salvar" message="Verifique sua conexão e tente novamente."/>
        </div>
      </Sub>
    </Section>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Overlays: Modal, Popover, Dropdown
// ─────────────────────────────────────────────────────────────────────
function OverlaysSection() {
  const [modal, setModal] = useS(null);
  return (
    <Section id="overlays" title="Sobreposições" slug="design-system/components/{Modal,Dropdown,Popover}"
             desc="Construídos sobre Radix UI Dialog, DropdownMenu e Popover. Trap de foco, navegação por teclado e ARIA garantidos.">

      <Sub title="Modal · ConfirmDialog">
        <Button variant="secondary" onClick={() => setModal('form')}>Editar empresa</Button>
        <Button variant="danger" onClick={() => setModal('confirm')}>Excluir contrato</Button>
        <Button variant="secondary" onClick={() => setModal('info')}>Ver detalhes</Button>
      </Sub>

      <Sub title="Dropdown menu">
        <Dropdown align="start" trigger={<Button variant="secondary" rightIcon={<I.chevDown size={14}/>}>Ações</Button>}>
          <MenuLabel>Empresa</MenuLabel>
          <MenuItem icon={<I.eye size={14}/>} shortcut="V">Visualizar</MenuItem>
          <MenuItem icon={<I.edit size={14}/>} shortcut="E">Editar</MenuItem>
          <MenuItem icon={<I.copy size={14}/>} shortcut="⌘D">Duplicar</MenuItem>
          <MenuSeparator/>
          <MenuLabel>Exportar</MenuLabel>
          <MenuItem icon={<I.download size={14}/>}>Download CSV</MenuItem>
          <MenuItem icon={<I.download size={14}/>}>Download PDF</MenuItem>
          <MenuSeparator/>
          <MenuItem icon={<I.trash size={14}/>} danger shortcut="⌫">Excluir</MenuItem>
        </Dropdown>

        <Dropdown align="end" trigger={<Button variant="ghost" icon><I.moreV size={14}/></Button>}>
          <MenuItem icon={<I.eye size={14}/>}>Ver perfil</MenuItem>
          <MenuItem icon={<I.bell size={14}/>}>Silenciar alertas</MenuItem>
          <MenuSeparator/>
          <MenuItem icon={<I.x size={14}/>} danger>Desativar usuário</MenuItem>
        </Dropdown>
      </Sub>

      <Sub title="Popover (rich content)">
        <PopoverDemo/>
      </Sub>

      {/* Modal: form */}
      <Modal open={modal === 'form'} onClose={() => setModal(null)} title="Editar empresa"
             description="Os campos abaixo serão atualizados em todos os contratos vinculados."
             footer={<>
               <Button variant="ghost" onClick={() => setModal(null)}>Cancelar</Button>
               <Button variant="primary" onClick={() => setModal(null)}>Salvar alterações</Button>
             </>}>
        <div style={{ display: 'grid', gap: 14 }}>
          <Field label="Razão social"><Input defaultValue="Agropecuária Vale Verde LTDA"/></Field>
          <Field label="Nome fantasia"><Input defaultValue="Vale Verde"/></Field>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10 }}>
            <Field label="Cidade"><Input defaultValue="Ribeirão Preto"/></Field>
            <Field label="UF"><Input defaultValue="SP"/></Field>
          </div>
        </div>
      </Modal>

      {/* Modal: confirm */}
      <Modal open={modal === 'confirm'} onClose={() => setModal(null)} size="sm" title="Excluir contrato CT-90412?"
             description="Esta ação não pode ser desfeita. Todas as parcelas e documentos vinculados serão removidos."
             footer={<>
               <Button variant="ghost" onClick={() => setModal(null)}>Cancelar</Button>
               <Button variant="danger" onClick={() => setModal(null)}>Excluir definitivamente</Button>
             </>}>
        <Alert variant="warning">
          O contrato possui <b>R$ 580.000,00</b> em parcelas pendentes que serão perdidas.
        </Alert>
      </Modal>

      {/* Modal: info */}
      <Modal open={modal === 'info'} onClose={() => setModal(null)} size="lg" title="CT-90412 · Agropecuária Vale Verde LTDA"
             description="Financiamento rural · 12 de 36 parcelas pagas"
             footer={<Button variant="primary" onClick={() => setModal(null)}>Fechar</Button>}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            ['Valor original', 'R$ 1.200.000,00'],
            ['Saldo devedor', 'R$ 820.450,00'],
            ['Próxima parcela', '15/03/2026'],
            ['Taxa', 'IPCA + 6,8% a.a.'],
            ['Início', '04/03/2024'],
            ['Vencimento', '04/03/2027'],
          ].map(([l, v]) => (
            <div key={l}>
              <div style={{ fontSize: 11, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{l}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
      </Modal>
    </Section>
  );
}

function PopoverDemo() {
  const [open, setOpen] = useS(false);
  const ref = React.useRef(null);
  useClickOutside(ref, () => setOpen(false));
  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <Button variant="secondary" leftIcon={<I.filter size={14}/>} rightIcon={<I.chevDown size={14}/>} onClick={() => setOpen(o => !o)}>
        Filtrar por valor
      </Button>
      {open && (
        <div className="popover" style={{ position: 'absolute', top: 'calc(100% + 6px)', left: 0, zIndex: 50 }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--text-subtle)', marginBottom: 10 }}>
            Faixa de valor
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
            <Field label="Mínimo"><Input defaultValue="100.000"/></Field>
            <Field label="Máximo"><Input defaultValue="2.000.000"/></Field>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="ghost" size="sm" style={{ flex: 1 }} onClick={() => setOpen(false)}>Limpar</Button>
            <Button variant="primary" size="sm" style={{ flex: 1 }} onClick={() => setOpen(false)}>Aplicar</Button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Navigation: Tabs, Breadcrumbs, Pagination
// ─────────────────────────────────────────────────────────────────────
function NavSection() {
  const [tab, setTab] = useS('todas');
  const [page, setPage] = useS(3);
  return (
    <Section id="nav" title="Navegação" slug="design-system/components/{Tabs,Crumbs,Pagination}">

      <Sub title="Tabs">
        <div style={{ width: '100%' }}>
          <Tabs value={tab} onChange={setTab} items={[
            { value: 'todas',     label: 'Todas',         count: 142 },
            { value: 'ativas',    label: 'Ativas',        count: 98 },
            { value: 'pendentes', label: 'Pendentes',     count: 23 },
            { value: 'inativas',  label: 'Inativas',      count: 21 },
          ]}/>
        </div>
      </Sub>

      <Sub title="Breadcrumbs">
        <Crumbs items={[
          { label: 'Início', href: '/' },
          { label: 'Empresas', href: '/empresa' },
          { label: 'Agropecuária Vale Verde LTDA' },
        ]}/>
      </Sub>

      <Sub title="Paginação">
        <Pagination page={page} total={12} onChange={setPage}/>
      </Sub>
    </Section>
  );
}

Object.assign(window, {
  Section, Sub,
  FoundationsSection, ButtonsSection, InputsSection, DisplaySection,
  FeedbackSection, OverlaysSection, NavSection,
});
