// src/document-screens.jsx
// 3 telas relacionadas a documentos no novo design:
//   1) Documentos por Matrícula (tabela com expansão dupla: imóvel → matrícula → docs)
//   2) Modal de upload de documento (CCIR / CAR / Certidão / ITR…)
//   3) Tela "Tipo de Documento" — configuração do tipo
//
// Em produção:
//   - DocStatusBadge, RadioCard, ToggleCard, SegControl, DropZone → design-system/components/
//   - As 3 telas vivem em features/document/pages/

const { useState: useDs } = React;

// ─────────────────────────────────────────────────────────────────────
// DocStatusBadge — variantes Enviado / Incompleto / Nenhum / N arquivos / Vencido
// ─────────────────────────────────────────────────────────────────────
function DocStatusBadge({ kind, count }) {
  const cfg = {
    ok:    { cls: 'doc-status--ok',    ico: <I.check size={9} stroke={3}/>, label: count != null ? `${count} arquivo${count===1?'':'s'}` : 'Enviado' },
    full:  { cls: 'doc-status--full',  ico: <I.check size={9} stroke={3}/>, label: 'Completo' },
    warn:  { cls: 'doc-status--warn',  ico: <I.alert size={9} stroke={3}/>, label: 'Incompleto' },
    none:  { cls: 'doc-status--none',  ico: null,                            label: 'Nenhum' },
    err:   { cls: 'doc-status--err',   ico: <I.x size={9} stroke={3}/>,      label: 'Vencido' },
  }[kind] || { cls: '', ico: null, label: kind };
  return (
    <span className={cn('doc-status', cfg.cls)}>
      <span className="doc-status__ico">{cfg.ico}</span>
      {cfg.label}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────
// RadioCard
// ─────────────────────────────────────────────────────────────────────
function RadioCard({ icon, title, sub, selected, onClick }) {
  return (
    <button type="button" className={cn('radio-card', selected && 'is-selected')} onClick={onClick}>
      <span className="radio-card__ind"/>
      {icon && <span className="radio-card__icon">{icon}</span>}
      <div className="radio-card__body">
        <div className="radio-card__title">{title} <span className="help-i" title="Ajuda">?</span></div>
        {sub && <div className="radio-card__sub">{sub}</div>}
      </div>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────
// ToggleCard
// ─────────────────────────────────────────────────────────────────────
function ToggleCard({ icon, title, sub, checked, onChange }) {
  return (
    <button type="button" className={cn('toggle-card', checked && 'is-on')} onClick={() => onChange(!checked)}>
      <span className="toggle-card__check">{checked && <I.check size={11} stroke={3}/>}</span>
      <div className="toggle-card__body">
        <div className="toggle-card__title">
          {icon}
          {title}
          <span className="help-i" title="Ajuda">?</span>
        </div>
        {sub && <div className="toggle-card__sub">{sub}</div>}
      </div>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────
// SegControl
// ─────────────────────────────────────────────────────────────────────
function SegControl({ value, onChange, options }) {
  return (
    <div className="seg">
      {options.map(o => (
        <button key={o.value} className={cn('seg__btn', value === o.value && 'is-active')}
                onClick={() => onChange(o.value)}>{o.label}</button>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// DropZone
// ─────────────────────────────────────────────────────────────────────
function DropZone({ filename, onSelect }) {
  return (
    <div className="dropzone">
      <div className="dropzone__hint">
        <I.upload size={14}/>
        Arraste arquivos aqui ou clique para selecionar
      </div>
      <div className="dropzone__file-row">
        <I.doc size={14} style={{ color: 'var(--primary-600)' }}/>
        <span style={{ flex: 1 }}>{filename || 'Selecionar arquivo'}</span>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════
// SECTION 1 — Documentos por Matrícula
// ═════════════════════════════════════════════════════════════════════

const MOCK_IMOVEIS_DOCS = [
  { id: 'i1',  nome: '15-04-26 - cadastro feito na empresa4', municipio: 'Anamã',     proprietario: 'Empresa3',                  matriculas: [
    { num: '12121',  pct: 60, docs: null },
  ]},
  { id: 'i2',  nome: 'cadastro feito na empresa4 - arrendado da empresa 3', municipio: 'Acrelândia', proprietario: 'Empresa3', matriculas: [
    { num: '145',    pct: 40, docs: null },
  ]},
  { id: 'i3',  nome: 'empresa 2',         municipio: 'Arapiraca',  proprietario: 'Empresa Mudou teste assessor', matriculas: [
    { num: '333',    pct: 0,  docs: null },
  ]},
  { id: 'i4',  nome: 'Faz Furnas',        municipio: 'Arapuá',     proprietario: 'Empresa3', matriculas: [
    { num: '445414', pct: 80, docs: null },
  ]},
  { id: 'i5',  nome: 'Fazenda Boa Esperança', municipio: 'São Gotardo', proprietario: 'teste salvar assessor2', matriculas: [
    { num: '100',    pct: 15, docs: null },
  ]},
  { id: 'i6',  nome: 'Fazenda Teste',     municipio: 'Anamã',      proprietario: 'Empresa3', matriculas: [
    { num: '333',    pct: 100, docs: [
      { tipo: 'CAR',              linked: true,  emis: '2025',         val: '—', kind: 'ok',  count: 2,  file: 'teste_31122025_unificado.pdf' },
      { tipo: 'CCIR',             linked: false, emis: '2026',         val: '—', kind: 'ok',  count: 3,  file: 'uri_ifs___M_-Z8cJWgBHPy3DKvrO7GSuOm_k8B8FI6RfsAz2Phip_Q.jpg' },
      { tipo: 'Certidão',         linked: false, emis: '01/01/2026',   val: '—', kind: 'ok',  file: 'uri_ifs___M_-Z8cJWgBHPy3DKvrO7GSuOm_k8B8FI6RfsAz2Phip_Q.jpg' },
      { tipo: 'ITR',              linked: true,  emis: '10/10/2022',   val: '—', kind: 'ok',  file: 'teste_31122025_unificado.pdf' },
      { tipo: 'Licença Ambiental',linked: false, emis: '2026',         val: '—', kind: 'ok',  file: 'uri_ifs___M_-Z8cJWgBHPy3DKvrO7GSuOm_k8B8FI6RfsAz2Phip_Q.jpg' },
    ]},
    { num: '888',    pct: 70, docs: null },
    { num: '222',    pct: 30, docs: null },
    { num: '7777',   pct: 0,  docs: null },
  ]},
  { id: 'i7',  nome: 'imovel fora',       municipio: 'Batalha',    proprietario: 'Empresa Mudou teste assessor', matriculas: [
    { num: '2334',   pct: 10, docs: null },
  ]},
  { id: 'i8',  nome: 'imovel proprio - teste', municipio: 'Acrelândia', proprietario: 'Empresa3', matriculas: [
    { num: '123',    pct: 0,  docs: null },
  ]},
];

function ImovelStatusKit({ matriculas }) {
  // média ponderada das matrículas — mostra como ProgressBar
  const avg = matriculas.length === 0 ? 0 :
    matriculas.reduce((s, m) => s + m.pct, 0) / matriculas.length;
  return <ProgressBar value={avg}/>;
}

function MatriculaRow({ mat, onOpenUpload }) {
  const [open, setOpen] = useDs(!!mat.docs);
  const hasDocs = !!mat.docs;
  return (
    <>
      <div className={cn('mat-row', open && 'is-open')} onClick={() => hasDocs && setOpen(o => !o)}
           style={{ cursor: hasDocs ? 'pointer' : 'default' }}>
        <I.chevDown size={14} className="mat-row__chev" style={{ opacity: hasDocs ? 1 : 0.3 }}/>
        <span className="mat-row__num">{mat.num}</span>
        <ProgressBar value={mat.pct}/>
        <div className="mat-row__actions">
          <Tooltip label="Upload de documento">
            <Button variant="ghost" icon size="sm" onClick={(e) => { e.stopPropagation(); onOpenUpload?.(mat); }}>
              <I.upload size={14}/>
            </Button>
          </Tooltip>
          <Button variant="ghost" icon size="sm"><I.layers size={14}/></Button>
        </div>
      </div>
      {open && hasDocs && (
        <div className="mat-docs">
          <table className="tbl">
            <thead>
              <tr>
                <th>Tipo de Documento</th>
                <th>Data Emissão/Exercício</th>
                <th>Data de Validade</th>
                <th>Status</th>
                <th style={{ width: 80, textAlign: 'right' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {mat.docs.map((d, i) => (
                <tr key={i}>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {d.tipo}
                      {d.linked && <I.copy size={12} style={{ color: 'var(--primary-600)' }}/>}
                    </span>
                  </td>
                  <td>
                    <span className="mono" style={{ color: 'var(--text)' }}>{d.emis}</span>
                    {d.file && <span style={{ marginLeft: 6, fontSize: 11, color: 'var(--text-subtle)' }}>({d.file.length > 36 ? d.file.slice(0, 33) + '…' : d.file})</span>}
                  </td>
                  <td className="mono">{d.val}</td>
                  <td>
                    {d.kind === 'ok' && d.count != null
                      ? <DocStatusBadge kind="ok" count={d.count}/>
                      : <DocStatusBadge kind={d.kind}/>}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <Button variant="ghost" icon size="sm"><I.eye size={13}/></Button>
                    <Button variant="ghost" icon size="sm"><I.download size={13}/></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function ImovelDocsRow({ imovel, onOpenUpload }) {
  const [open, setOpen] = useDs(imovel.id === 'i6');  // demo: Fazenda Teste aberta
  return (
    <>
      <tr className={cn(open && 'is-selected')} onClick={() => setOpen(o => !o)} style={{ cursor: 'pointer' }}>
        <td style={{ width: 28 }}>
          <I.chevDown size={14} style={{ color: 'var(--text-subtle)', transition: 'transform 180ms', transform: open ? 'rotate(180deg)' : 'none' }}/>
        </td>
        <td className="cell-primary">{imovel.nome}</td>
        <td>{imovel.municipio}</td>
        <td>{imovel.proprietario}</td>
        <td>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span className="mono">{imovel.matriculas.length}</span>
            <span style={{ fontSize: 11, color: 'var(--text-subtle)' }}>
              {imovel.matriculas.length === 1 ? 'matrícula' : 'matrículas'}
            </span>
          </span>
        </td>
        <td><ImovelStatusKit matriculas={imovel.matriculas}/></td>
        <td style={{ textAlign: 'right' }}>
          <Button variant="ghost" icon size="sm" onClick={(e) => e.stopPropagation()}><I.upload size={13}/></Button>
          <Button variant="ghost" icon size="sm" onClick={(e) => e.stopPropagation()}><I.layers size={13}/></Button>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={7} style={{ padding: 0, background: 'var(--surface-sunk)' }}>
            <div style={{ padding: '6px 16px 8px 44px', borderTop: '1px solid var(--border)' }}>
              <div style={{ fontSize: 10.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, color: 'var(--text-subtle)', padding: '6px 12px' }}>
                Matrículas do imóvel
              </div>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)' }}>
                {imovel.matriculas.map((m, i) => (
                  <MatriculaRow key={i} mat={m} onOpenUpload={onOpenUpload}/>
                ))}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

function DocumentosImoveisSection({ onOpenUpload }) {
  return (
    <Section id="docs-imoveis" title="Documentos por Matrícula"
             slug="features/document/pages/PropertyDocsList.tsx"
             desc="Padrão hierárquico de 3 níveis: imóvel → matrícula → documentos. Status Kit unificado como ProgressBar (verm 0–20% · amar 20–99% · verde 100%). Documentos com ícone de link são vinculados a múltiplas matrículas.">

      <div className="card">
        <div className="card__hd">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <SubTabs value="documentos" onChange={()=>{}} items={[
              { value: 'detalhes',   icon: <I.home size={13}/>,  label: 'Detalhes' },
              { value: 'documentos', icon: <I.doc size={13}/>,   label: 'Documentos' },
              { value: 'garantias',  icon: <I.layers size={13}/>,label: 'Gestão de Garantias' },
            ]}/>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 8 }}>
              <b>Imóveis Próprios</b> · <span className="mono">{MOCK_IMOVEIS_DOCS.length}</span>
            </span>
          </div>
          <Button variant="secondary" size="sm" leftIcon={<I.doc size={13}/>}>Relatório</Button>
        </div>

        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: 28 }}></th>
              <th>Nome</th>
              <th style={{ width: 140 }}>Município</th>
              <th>Proprietário</th>
              <th style={{ width: 140 }}>Matrícula</th>
              <th style={{ width: 200 }}>Status Kit</th>
              <th style={{ width: 100, textAlign: 'right' }}>
                Ações <I.download size={11} style={{ marginLeft: 4, verticalAlign: 'middle', color: 'var(--text-subtle)' }}/>
              </th>
            </tr>
          </thead>
          <tbody>
            {MOCK_IMOVEIS_DOCS.map(im => (
              <ImovelDocsRow key={im.id} imovel={im} onOpenUpload={onOpenUpload}/>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

// ═════════════════════════════════════════════════════════════════════
// SECTION 2 — Modal de Upload (CCIR - Empresa3 - 05.330.167/0001-34 - 333)
// ═════════════════════════════════════════════════════════════════════
function UploadModalSection() {
  const [open, setOpen] = useDs(false);
  return (
    <Section id="docs-upload" title="Upload de Documento (modal)"
             slug="features/document/components/DocumentUploadModal.tsx"
             desc="Modal disparado pelo ícone de upload na linha de matrícula. Mostra histórico de versões (vigente + vencidas) e um formulário para a nova emissão. O título carrega o contexto completo: tipo · empresa · CNPJ · matrícula.">

      <Button variant="primary" leftIcon={<I.upload size={14}/>} onClick={() => setOpen(true)}>
        Abrir modal de upload
      </Button>

      <div style={{ marginTop: 16 }}>
        <UploadModalPreview/>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} size="md"
             title={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><I.copy size={16}/> CCIR - Empresa3 - 05.330.167/0001-34 - 333</span>}
             footer={<>
               <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
               <Button variant="primary" leftIcon={<I.check size={14}/>}>Adicionar</Button>
             </>}>
        <UploadModalBody/>
      </Modal>
    </Section>
  );
}

function UploadModalPreview() {
  // Preview estático do modal embutido na página (não overlay) — pra revisão visual
  return (
    <div className="modal" style={{ maxWidth: 560, margin: 0, boxShadow: 'var(--sh-md)' }}>
      <div className="modal__head" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 className="modal__title" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <I.copy size={16} style={{ color: 'var(--primary-600)' }}/>
          CCIR - Empresa3 - 05.330.167/0001-34 - 333
        </h3>
        <Button variant="ghost" icon size="sm"><I.x size={14}/></Button>
      </div>
      <div className="modal__body">
        <UploadModalBody/>
      </div>
      <div className="modal__foot">
        <Button variant="ghost">Cancelar</Button>
        <Button variant="primary" disabled leftIcon={<I.check size={14}/>}>Adicionar</Button>
      </div>
    </div>
  );
}

function UploadModalBody() {
  const [vincularTodas, setVincularTodas] = useDs(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Lista de arquivos existentes */}
      <div className="file-card file-card--active">
        <span className="file-card__icon"><I.doc size={16}/></span>
        <div className="file-card__body">
          <div className="file-card__title">teste</div>
          <div className="file-card__sub">Exercício: 2026</div>
        </div>
        <div className="file-card__actions">
          <Button variant="ghost" icon size="sm"><I.eye size={13}/></Button>
          <Button variant="ghost" icon size="sm"><I.trash size={13}/></Button>
          <Button variant="ghost" icon size="sm"><I.download size={13}/></Button>
        </div>
      </div>

      <div className="file-card file-card--expired">
        <span className="file-card__icon"><I.doc size={16}/></span>
        <div className="file-card__body">
          <div className="file-card__title">
            (Vencido) teste <span style={{ color: 'var(--text-muted)', fontWeight: 400, marginLeft: 4 }}>(válido até 02/02/2022)</span>
          </div>
          <div className="file-card__sub">Exercício: 2022</div>
        </div>
        <div className="file-card__actions">
          <Button variant="ghost" icon size="sm"><I.eye size={13}/></Button>
          <Button variant="ghost" icon size="sm"><I.trash size={13}/></Button>
          <Button variant="ghost" icon size="sm"><I.download size={13}/></Button>
        </div>
      </div>

      <div className="file-card file-card--expired">
        <span className="file-card__icon"><I.doc size={16}/></span>
        <div className="file-card__body">
          <div className="file-card__title">(Vencido) Documentos — CCIR - 31/12/2021</div>
          <div className="file-card__sub">
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(válido até 01/01/2022)</span> · Exercício: 2022
          </div>
        </div>
        <div className="file-card__actions">
          <Button variant="ghost" icon size="sm"><I.eye size={13}/></Button>
          <Button variant="ghost" icon size="sm"><I.trash size={13}/></Button>
          <Button variant="ghost" icon size="sm"><I.download size={13}/></Button>
        </div>
      </div>

      <div style={{ height: 1, background: 'var(--border)', margin: '4px 0 8px' }}/>

      {/* Form */}
      <FloatingField label="Título (Opcional)" placeholder="Ex: Quarta Alteração do Contrato"/>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <Select placeholder="Exercício *" options={[
          { value: '2026', label: '2026' },
          { value: '2025', label: '2025' },
          { value: '2024', label: '2024' },
        ]}/>
        <FloatingField label="Data de Validade" placeholder="dd/mm/aaaa"/>
      </div>

      <Select placeholder="Matrículas vinculadas *" value="333" options={[{ value: '333', label: '333' }]} onChange={()=>{}}/>

      <Checkbox checked={vincularTodas} onChange={setVincularTodas}>
        Vincular todas as matrículas do Imóvel
      </Checkbox>

      <DropZone/>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════
// SECTION 3 — Tela "Tipo de Documento"
// ═════════════════════════════════════════════════════════════════════
function TipoDocumentoSection() {
  const [desc, setDesc] = useDs('CAR');
  const [tipo, setTipo] = useDs('imovel');
  const [intervalo, setIntervalo] = useDs('custom');
  const [qtd, setQtd] = useDs(2);
  const [unidade, setUnidade] = useDs('meses');
  const [unif, setUnif] = useDs(false);
  const [vinc, setVinc] = useDs(true);
  const [exerc, setExerc] = useDs(true);
  const [irrig, setIrrig] = useDs(false);

  // resumo derivado pro preview
  const tipoLabels = { empresa: 'Empresa', pessoa: 'Pessoa', imovel: 'Imóvel', arrendamento: 'Arrendamento' };
  const validadeLabels = {
    '30d': '30 dias', '60d': '60 dias', '90d': '90 dias',
    'fim': 'Fim do ano vigente', 'mes': 'Mês do ano subsequente',
    'ind': 'Indeterminado',
    'custom': `${qtd} ${unidade === 'dias' ? 'dia(s)' : unidade === 'meses' ? 'mês(es)' : 'ano(s)'}`,
  };
  const flags = [
    unif  && 'Unificação de arquivos',
    vinc  && 'Vínculo com matrículas',
    exerc && 'Emissão por exercício',
    irrig && 'Só imóveis irrigados',
  ].filter(Boolean);

  return (
    <Section id="docs-tipo" title="Tipo de Documento (configuração)"
             slug="features/document/pages/DocumentTypeForm.tsx"
             desc="Tela de cadastro/edição de um tipo de documento. Layout em 2 colunas: configuração à esquerda, painel de preview à direita mostrando como esse tipo aparece no sistema. Sticky footer com Voltar / Salvar.">

      {/* HERO */}
      <div className="card" style={{ display: 'flex', gap: 18, padding: 20, alignItems: 'flex-start', marginBottom: 16 }}>
        <div style={{
          width: 56, height: 56, flexShrink: 0,
          background: 'var(--primary-50)',
          border: '1px solid var(--primary-200)',
          borderRadius: 'var(--r-md)',
          display: 'grid', placeItems: 'center',
          color: 'var(--primary-700)',
        }}>
          <I.doc size={28}/>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--text-subtle)' }}>
            Tipo de Documento · {tipoLabels[tipo]}
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, marginTop: 2, letterSpacing: '-0.015em' }}>
            {desc || 'Novo tipo'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6, maxWidth: 640 }}>
            Configure como este tipo de documento aparece nos cadastros, qual o seu prazo de validade e quais campos serão exigidos no upload.
          </div>
        </div>
        <Badge variant="primary" dot>Rascunho</Badge>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, alignItems: 'flex-start' }}>
        {/* COLUNA ESQUERDA — CONFIGURAÇÃO */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

          {/* Identificação */}
          <div className="sect-block">
            <div className="sect-block__hd">
              <span className="sect-block__title">Identificação</span>
            </div>
            <div className="card" style={{ padding: 16 }}>
              <FloatingField variant="underline" label="Descrição" required value={desc} onChange={e => setDesc(e.target.value)}/>
            </div>
          </div>

          {/* Onde aplica */}
          <div className="sect-block">
            <div className="sect-block__hd">
              <span className="sect-block__title">Aonde aplica</span>
              <span style={{ fontSize: 12, color: 'var(--text-subtle)' }}>Selecione um destino para este documento</span>
            </div>
            <div className="rc-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <RadioCard icon={<I.building size={16}/>} title="Empresa"
                         sub="Anexado aos cadastros de empresa"
                         selected={tipo==='empresa'} onClick={() => setTipo('empresa')}/>
              <RadioCard icon={<I.user size={16}/>} title="Pessoa"
                         sub="Documentos pessoais de sócios"
                         selected={tipo==='pessoa'} onClick={() => setTipo('pessoa')}/>
              <RadioCard icon={<I.home size={16}/>} title="Imóvel"
                         sub="Vinculado às matrículas"
                         selected={tipo==='imovel'} onClick={() => setTipo('imovel')}/>
              <RadioCard icon={<I.contract size={16}/>} title="Arrendamento"
                         sub="Contratos de uso de imóvel"
                         selected={tipo==='arrendamento'} onClick={() => setTipo('arrendamento')}/>
            </div>
          </div>

          {/* Validade */}
          <div className="sect-block">
            <div className="sect-block__hd">
              <span className="sect-block__title">Prazo de validade</span>
              <span style={{ fontSize: 12, color: 'var(--text-subtle)' }}>Quando este documento expira após a emissão</span>
            </div>
            <div className="rc-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <RadioCard icon={<I.calendar size={16}/>} title="30 dias" sub="Vence 30 dias após a emissão"
                         selected={intervalo==='30d'} onClick={() => setIntervalo('30d')}/>
              <RadioCard icon={<I.calendar size={16}/>} title="60 dias" sub="Vence 60 dias após a emissão"
                         selected={intervalo==='60d'} onClick={() => setIntervalo('60d')}/>
              <RadioCard icon={<I.calendar size={16}/>} title="90 dias" sub="Vence 90 dias após a emissão"
                         selected={intervalo==='90d'} onClick={() => setIntervalo('90d')}/>
              <RadioCard icon={<I.calendar size={16}/>} title="Fim do ano vigente" sub="Vence em 31/12 do ano corrente"
                         selected={intervalo==='fim'} onClick={() => setIntervalo('fim')}/>
              <RadioCard icon={<I.calendar size={16}/>} title="Mês do ano subsequente" sub="Vence em um mês específico do ano seguinte"
                         selected={intervalo==='mes'} onClick={() => setIntervalo('mes')}/>
              <RadioCard icon={<I.layers size={16}/>} title="Indeterminado" sub="Sem prazo de validade"
                         selected={intervalo==='ind'} onClick={() => setIntervalo('ind')}/>
            </div>

            {/* Customizar — linha própria ocupando largura total */}
            <div className={cn('radio-card', intervalo==='custom' && 'is-selected')}
                 style={{ padding: 14, marginTop: 4 }}
                 onClick={() => setIntervalo('custom')}>
              <span className="radio-card__ind"/>
              <span className="radio-card__icon"><I.settings size={16}/></span>
              <div className="radio-card__body" style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div className="radio-card__title">Customizar</div>
                  <div className="radio-card__sub">Defina a quantidade e a unidade — útil para prazos não padronizados</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, opacity: intervalo==='custom' ? 1 : 0.4, pointerEvents: intervalo==='custom' ? 'auto' : 'none' }}
                     onClick={e => e.stopPropagation()}>
                  <FloatingField label="Quantidade" value={qtd} onChange={e => setQtd(Number(e.target.value)||0)} style={{ width: 90 }}/>
                  <SegControl value={unidade} onChange={setUnidade} options={[
                    { value: 'dias',  label: 'Dia(s)' },
                    { value: 'meses', label: 'Mês(es)' },
                    { value: 'anos',  label: 'Ano(s)' },
                  ]}/>
                </div>
              </div>
            </div>
          </div>

          {/* Comportamento */}
          <div className="sect-block">
            <div className="sect-block__hd">
              <span className="sect-block__title">Comportamento no upload</span>
              <span style={{ fontSize: 12, color: 'var(--text-subtle)' }}>
                {flags.length === 0 ? 'Nenhuma regra ativa' : `${flags.length} regra${flags.length===1?'':'s'} ativa${flags.length===1?'':'s'}`}
              </span>
            </div>
            <div className="rc-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              <ToggleCard icon={<I.copy size={14}/>} title="Permitir unificação de arquivos"
                          sub="Múltiplos arquivos serão mesclados em um único PDF ao enviar."
                          checked={unif} onChange={setUnif}/>
              <ToggleCard icon={<I.layers size={14}/>} title="Vincular a matrículas"
                          sub="O upload exigirá a seleção de ao menos uma matrícula."
                          checked={vinc} onChange={setVinc}/>
              <ToggleCard icon={<I.calendar size={14}/>} title="Emissão por Exercício"
                          sub="O campo de emissão exibirá o formato AAAA (ano)."
                          checked={exerc} onChange={setExerc}/>
              {tipo === 'imovel' && (
                <ToggleCard icon={<I.sparkles size={14}/>} title="Apenas imóveis irrigados"
                            sub="O documento só aparece quando o imóvel tem área irrigada."
                            checked={irrig} onChange={setIrrig}/>
              )}
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA — PREVIEW */}
        <div style={{ position: 'sticky', top: 80 }}>
          <div className="sect-block">
            <div className="sect-block__hd">
              <span className="sect-block__title" style={{ fontSize: 13 }}>Pré-visualização</span>
            </div>
            <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--text-subtle)', marginBottom: 6 }}>
                  Como aparece na tabela
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: 'var(--surface-sunk)', borderRadius: 'var(--r-sm)', fontSize: 12.5 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    {desc || 'Tipo'}
                    {vinc && <I.copy size={11} style={{ color: 'var(--primary-600)' }}/>}
                  </span>
                  <DocStatusBadge kind="ok" count={2}/>
                </div>
              </div>

              <div>
                <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--text-subtle)', marginBottom: 6 }}>
                  Resumo
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.65 }}>
                  Aplica em <b style={{ color: 'var(--text)' }}>{tipoLabels[tipo]}</b><br/>
                  Validade: <b style={{ color: 'var(--text)' }}>{validadeLabels[intervalo]}</b><br/>
                  Campos: <b style={{ color: 'var(--text)' }}>{exerc ? 'Exercício (AAAA)' : 'Data completa'}</b>
                </div>
              </div>

              {flags.length > 0 && (
                <div>
                  <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--text-subtle)', marginBottom: 6 }}>
                    Regras ativas
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {flags.map((f, i) => (
                      <div key={i} style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text)' }}>
                        <I.check size={12} style={{ color: 'var(--success)' }}/> {f}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky footer */}
      <div style={{
        position: 'sticky',
        bottom: 0,
        marginTop: 24,
        padding: '14px 16px',
        background: 'rgba(243, 243, 246, 0.92)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--border)',
        borderRadius: 'var(--r-md)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
      }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          Alterações não salvas
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" leftIcon={<I.chevLeft size={14}/>}>Voltar</Button>
          <Button variant="primary" leftIcon={<I.check size={14}/>}>Salvar tipo de documento</Button>
        </div>
      </div>
    </Section>
  );
}

Object.assign(window, {
  DocStatusBadge, RadioCard, ToggleCard, SegControl, DropZone,
  DocumentosImoveisSection, UploadModalSection, TipoDocumentoSection,
});
