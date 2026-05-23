// src/patterns.jsx — Componentes inspirados no novo design + template completo da tela Empresa.
//
// Em produção:
//  - KPICard, ProgressBar, StatusKit, DonutStat, BarStat, FloatingField, TopNav, SubTabs, EntityHeader
//    → design-system/components/<Name>/
//  - EmpresaPatternSection (a tela completa) → features/company/pages/CompanyEdit.tsx

const { useState: usePt } = React;

// ─────────────────────────────────────────────────────────────────────
// KPICard — número grande + label uppercase + valor secundário opcional
// ─────────────────────────────────────────────────────────────────────
function KPICard({ label, value, unit, split }) {
  return (
    <div className="kpi">
      <span className="kpi__label">{label}</span>
      <span className="kpi__value">{value}</span>
      {unit && <span className="kpi__unit">{unit}</span>}
      {split && (
        <div className="kpi__split">
          {split.map((s, i) => (
            <div key={i} className="kpi__split-item">
              <span className="kpi__split-label">{s.label}</span>
              <span className={cn('kpi__split-value', `kpi__split-value--${s.tone || 'a'}`)}>{s.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// ProgressBar — barra fina com gradação de cor por faixa
// ─────────────────────────────────────────────────────────────────────
// Thresholds (em uso em todo o sistema):
//  0–20%   → vermelho (crítico)
//  20–99%  → amarelo (incompleto)
//  100%    → verde (completo)
function progressTone(v) {
  if (v >= 100) return 'high';
  if (v >= 20)  return 'mid';
  return 'low';
}
function ProgressBar({ value, showValue = true }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={cn('progbar', `progbar--${progressTone(v)}`)}>
      <div className="progbar__track">
        <div className="progbar__fill" style={{ width: `${v}%` }}/>
      </div>
      {showValue && <span className="progbar__val">{v.toFixed(0)}%</span>}
    </div>
  );
}
window.progressTone = progressTone;

// ─────────────────────────────────────────────────────────────────────
// DonutStat — donut SVG simples com label central e legenda
// ─────────────────────────────────────────────────────────────────────
function DonutStat({ size = 120, thickness = 18, segments, centerLabel }) {
  // segments: [{ label, value, color }]
  const total = segments.reduce((s, x) => s + x.value, 0);
  const r = (size - thickness) / 2;
  const C = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="donut-wrap">
      <div className="donut" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--surface-sunk)" strokeWidth={thickness}/>
          {segments.map((s, i) => {
            const len = (s.value / total) * C;
            const dasharray = `${len} ${C - len}`;
            const el = (
              <circle key={i} cx={size/2} cy={size/2} r={r} fill="none"
                      stroke={s.color} strokeWidth={thickness}
                      strokeDasharray={dasharray} strokeDashoffset={-offset}/>
            );
            offset += len;
            return el;
          })}
        </svg>
        {centerLabel && <div className="donut__center">{centerLabel}</div>}
      </div>
      <div className="donut__legend">
        {segments.map((s, i) => (
          <span key={i} className="donut__legend-item">
            <span className="donut__legend-dot" style={{ background: s.color }}/>
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// BarStat — lista horizontal de barras
// ─────────────────────────────────────────────────────────────────────
function BarStat({ items, max }) {
  const m = max ?? Math.max(...items.map(i => i.value));
  return (
    <div className="barlist">
      {items.map((it, i) => (
        <div key={i} className="barlist__row">
          <span className="barlist__label">{it.label}</span>
          <span className="barlist__track">
            <span className="barlist__fill" style={{ width: `${(it.value/m)*100}%`, background: it.color || 'var(--success)' }}/>
          </span>
          <span className="barlist__val">{it.value}</span>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// FloatingField — label uppercase em cima, valor abaixo.
// Variants:
//   - card (default) — borda + fundo branco (forms tradicionais)
//   - underline — sem borda, só underline no foco (Material flat, novo design)
//   - clean — apenas label + valor, sem border nem underline (forms super densos)
//   - ghost — fundo cinza claro tipo legado
// ─────────────────────────────────────────────────────────────────────
function FloatingField({ label, required, error, variant = 'card', filled, className, ...props }) {
  const hasValue = filled ?? !!(props.value ?? props.defaultValue);
  return (
    <label className={cn('ff',
      variant !== 'card' && `ff--${variant}`,
      hasValue && 'ff--filled',
      error && 'ff--error',
      className
    )}>
      <span className="ff__label">{label}{required && <span className="req">*</span>}</span>
      <input className="ff__input" {...props}/>
    </label>
  );
}

// ─────────────────────────────────────────────────────────────────────
// SubTabs — segmented control (Detalhes / Documentos / Garantias)
// ─────────────────────────────────────────────────────────────────────
function SubTabs({ value, onChange, items }) {
  return (
    <div className="subtabs">
      {items.map(it => (
        <button key={it.value}
                className={cn('subtab', value === it.value && 'is-active')}
                onClick={() => onChange?.(it.value)}>
          {it.icon}
          {it.label}
        </button>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// TopNav — header verde com tabs e indicador azul
// ─────────────────────────────────────────────────────────────────────
function TopNav({ brand, value, onChange, items, right }) {
  return (
    <div className="topnav">
      <div className="topnav__burger"><I.bars size={16}/></div>
      <div className="topnav__brand">{brand}</div>
      <div className="topnav__tabs">
        {items.map(it => (
          <button key={it.value}
                  className={cn('topnav__tab', value === it.value && 'is-active')}
                  onClick={() => onChange?.(it.value)}>
            {it.label}
          </button>
        ))}
      </div>
      <div className="topnav__spacer"/>
      <div className="topnav__right">{right}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// EntityHeader — logo + nome + status + 3 assessores
// ─────────────────────────────────────────────────────────────────────
function EntityHeader({ logo, name, identifier, type, status, assessores }) {
  return (
    <div className="entity-hdr">
      <div className="entity-hdr__logo" style={logo ? { background: 'none', border: 'none' } : {}}>
        {logo || <>LOGO /<br/>AVATAR DE<br/>INICIAIS</>}
      </div>
      <div className="entity-hdr__main">
        <div className="entity-hdr__name">{name}</div>
        <div className="entity-hdr__sub"><b>{identifier}</b> · {type}</div>
        <div className="entity-hdr__tags">
          {status && <StatusBadge value={status}/>}
        </div>
      </div>
      <div className="entity-hdr__assessores">
        {assessores.map((a, i) => (
          <div key={i} className="assessor">
            <span className="assessor__label">{a.label}</span>
            <div className="assessor__row">
              {a.name ? <Avatar size="xs" name={a.name}/> : <Avatar size="xs" name="?"/>}
              <span className={cn('assessor__name', !a.name && 'assessor__name--empty')}>
                {a.name || '(sem responsável)'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// PATTERN SECTION — Tela completa de Empresa (recompondo o novo design)
// ─────────────────────────────────────────────────────────────────────
function EmpresaPatternSection() {
  const [tab, setTab] = usePt('empresa');
  const [subTab, setSubTab] = usePt('detalhes');

  return (
    <Section id="pattern-empresa"
             title="Tela Empresa · template completo"
             slug="features/company/pages/CompanyEdit.tsx"
             desc="Aplicação dos componentes do design-system sobre a tela mais densa do sistema: cabeçalho da entidade com 3 assessores, navegação superior por módulo, KPIs e charts no topo da tela de Imóveis, sub-tabs (Detalhes / Documentos / Garantias) e padrão de listagem expansível.">

      <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', overflow: 'hidden', background: 'var(--surface-sunk)' }}>
        <TopNav
          brand="ME EMPRESA"
          value={tab}
          onChange={setTab}
          items={[
            { value: 'empresa',    label: 'Empresa' },
            { value: 'socios',     label: 'Sócios' },
            { value: 'bancos',     label: 'Bancos' },
            { value: 'imoveis',    label: 'Imóveis' },
            { value: 'producao',   label: 'Produção' },
            { value: 'cadastro',   label: 'Cadastro' },
            { value: 'planejamento', label: 'Planejamento' },
            { value: 'contratos',  label: 'Contratos' },
          ]}
          right={<>
            <Tooltip label="Janelas abertas"><Button variant="ghost" icon style={{ color: 'rgba(255,255,255,0.85)' }}><I.layers size={14}/></Button></Tooltip>
            <Avatar size="sm" name="Você"/>
          </>}
        />

        <EntityHeader
          name="Agrícola Lavapés"
          identifier="CPF/CNPJ"
          type="PESSOA FÍSICA / PESSOA JURÍDICA"
          status="ativa"
          assessores={[
            { label: 'Assessor Comercial',   name: 'Rafael Oliveira' },
            { label: 'Assessor Operacional', name: 'Leonardo Fernandes' },
            { label: 'Assistente',           name: 'Jennifer Mendes' },
          ]}
        />

        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {tab === 'empresa'  && <EmpresaTabContent/>}
          {tab === 'socios'   && <SociosTabContent/>}
          {tab === 'bancos'   && <BancosTabContent/>}
          {tab === 'imoveis'  && <ImoveisTabContent subTab={subTab} setSubTab={setSubTab}/>}
          {tab === 'producao'  && <ProducaoTabContent/>}
          {(tab !== 'empresa' && tab !== 'socios' && tab !== 'bancos' && tab !== 'imoveis' && tab !== 'producao') && (
            <Alert variant="info" title={`Tab "${tab}" — implementado nas features correspondentes`}>
              Para esta demonstração mockamos as 4 telas mais densas. As demais tabs (Produção, Cadastro, Planejamento, Contratos) seguem a mesma anatomia.
            </Alert>
          )}
        </div>
      </div>
    </Section>
  );
}

// ── Tab: Empresa (dados cadastrais + responsáveis + grupo econômico)
function EmpresaTabContent() {
  return (
    <>
      {/* Dados Cadastrais — esse continua como card (form fields agrupados) */}
      <div className="card">
        <div className="card__hd">
          <span className="card__hd-title">Dados Cadastrais</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" size="sm" leftIcon={<I.chevLeft size={13}/>}>Voltar</Button>
            <Button variant="primary" size="sm" leftIcon={<I.check size={13}/>}>Salvar</Button>
          </div>
        </div>
        <div className="card__body" style={{ background: 'var(--surface)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '14px 20px' }}>
            <FloatingField variant="underline" label="Nome" required defaultValue="Agrícola Lavapés"/>
            <FloatingField variant="underline" label="Nome empresarial" defaultValue="Elaine Maria Alves Nunes e Outros"/>
            <FloatingField variant="underline" label="Categoria" required defaultValue="Pessoa Física"/>
            <FloatingField variant="underline" label="CPF" required defaultValue="042.455.276-09"/>
            <FloatingField variant="underline" label="Telefone" defaultValue="(34) 99999-9999"/>
            <FloatingField variant="underline" label="E-mail" placeholder="—"/>
            <FloatingField variant="underline" label="Inscrição Estadual" placeholder="—"/>
            <FloatingField variant="underline" label="CEP" placeholder="—"/>
            <FloatingField variant="underline" label="Cidade" placeholder="—"/>
            <FloatingField variant="underline" label="Estado (UF)" placeholder="—"/>
            <FloatingField variant="underline" label="Logradouro" placeholder="—"/>
            <FloatingField variant="underline" label="Número" placeholder="—"/>
            <FloatingField variant="underline" label="Bairro" placeholder="—"/>
            <FloatingField variant="underline" label="Complemento" placeholder="—"/>
            <FloatingField variant="underline" label="Observação" placeholder="—"/>
          </div>
        </div>
      </div>

      {/* Responsáveis — sem card, título FORA, tabela bare */}
      <div className="sect-block">
        <div className="sect-block__hd">
          <span className="sect-block__title">Responsáveis <span className="sect-block__count">1</span></span>
          <div className="sect-block__actions">
            <Button variant="primary" size="sm" leftIcon={<I.plus size={13}/>}>Responsável</Button>
          </div>
        </div>
        <table className="tbl-bare">
          <thead>
            <tr><th>Nome</th><th>CPF</th><th>Telefone</th><th>E-mail</th><th>Setor</th><th style={{ width: 80 }}>Ações</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Avatar size="sm" name="Marcelo Souza Guerra"/><span className="cell-primary">Marcelo de Souza Guerra</span></div></td>
              <td className="mono">220.310.668-97</td>
              <td className="mono">(34) 99926-3906</td>
              <td>adm.agricolalavapes@outlook.com</td>
              <td><Badge>Administrativo</Badge></td>
              <td className="t-actions">
                <Button variant="ghost" icon size="sm"><I.edit size={13}/></Button>
                <Button variant="ghost" icon size="sm"><I.trash size={13}/></Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Grupo Econômico — sem card, expand-list com gap entre linhas */}
      <div className="sect-block">
        <div className="sect-block__hd">
          <span className="sect-block__title">Grupo Econômico — Lavapés <span className="sect-block__count">2</span></span>
          <div className="sect-block__actions">
            <Button variant="ghost" icon size="sm"><I.edit size={13}/></Button>
            <Button variant="ghost" icon size="sm"><I.trash size={13}/></Button>
            <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 4px' }}/>
            <Button variant="secondary" size="sm" leftIcon={<I.plus size={13}/>}>Grupo</Button>
            <Button variant="primary" size="sm" leftIcon={<I.plus size={13}/>}>Empresa</Button>
          </div>
        </div>
        {/* header row alinhado com o expand-list__hd abaixo */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          gap: 12,
          padding: '10px 16px',
          background: 'oklch(0.55 0.005 245)',
          color: 'rgba(255,255,255,0.92)',
          fontSize: 11,
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
          borderRadius: 'var(--r-md)',
        }}>
          <span style={{ width: 14 }}/>
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 220px', gap: 12 }}>
            <span>Nome Empresarial</span>
            <span>CPF/CNPJ</span>
            <span>E-mail</span>
            <span>Status Kit</span>
          </div>
          <span style={{ width: 96, textAlign: 'right' }}>Ações</span>
        </div>
        <div className="expand-list">
          <GrupoRow nome="Elaine Maria Alves Nunes e Outros" cnpj="042.455.276-09" status={50}/>
          <GrupoRow nome="Agrícola Lavapés Ltda" cnpj="01.257.357/0001-30" email="agricolalavapes@hotmail.com" status={100} open/>
        </div>
      </div>
    </>
  );
}

function GrupoRow({ nome, cnpj, email, status, open: openInit }) {
  const [open, setOpen] = usePt(!!openInit);
  return (
    <div className={cn('expand-list__row', open && 'is-open')}>
      <div className="expand-list__hd" onClick={() => setOpen(o => !o)}>
        <I.chevDown size={14} className="expand-list__chev"/>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 220px', gap: 12, alignItems: 'center' }}>
          <span className="cell-primary">{nome}</span>
          <span className="mono">{cnpj}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 12.5 }}>{email || '—'}</span>
          <ProgressBar value={status}/>
        </div>
        <div style={{ display: 'flex', gap: 4, color: 'var(--text-subtle)' }}>
          <Button variant="ghost" icon size="sm"><I.building size={13}/></Button>
          <Button variant="ghost" icon size="sm"><I.doc size={13}/></Button>
          <Button variant="ghost" icon size="sm"><I.layers size={13}/></Button>
        </div>
      </div>
      {open && (
        <div className="expand-list__body">
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--text-subtle)', marginBottom: 8 }}>
            Documentos
          </div>
          <table className="tbl-bare">
            <thead>
              <tr><th>Documento</th><th>Emissão / Exercício</th><th>Validade</th><th>Status</th><th style={{ width: 80 }}>Ações</th></tr>
            </thead>
            <tbody>
              <tr><td>Contrato de Parceria Agropecuária</td><td className="mono">08/01/2023</td><td className="mono">—</td><td><Badge variant="success" dot>2 arquivos</Badge></td><td className="t-actions"><Button variant="ghost" icon size="sm"><I.eye size={13}/></Button><Button variant="ghost" icon size="sm"><I.download size={13}/></Button></td></tr>
              <tr><td>Inscrição Estadual de Produtor Rural</td><td className="mono">01/10/2025</td><td className="mono">—</td><td><Badge variant="success" dot>Enviado</Badge></td><td className="t-actions"><Button variant="ghost" icon size="sm"><I.eye size={13}/></Button><Button variant="ghost" icon size="sm"><I.download size={13}/></Button></td></tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ── Tab: Sócios (3 KPIs + lista expansível)
function SociosTabContent() {
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: 10 }}>
        <KPICard label="Contrato de Parceria Agropecuária" value="3ª" unit="Alteração contratual · 8/1/2023"/>
        <KPICard label="Sócios ativos" value="75" unit="sócios"/>
        <div className="card" style={{ padding: 14 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
            <FloatingField label="Sócio" placeholder="Pesquisar nome" style={{ flex: 1 }}/>
            <FloatingField label="CPF" placeholder="Pesquisar CPF" style={{ flex: 1 }}/>
            <div style={{ display: 'flex', gap: 6 }}>
              <Button variant="secondary" size="sm">Limpar</Button>
              <Button variant="primary" size="sm">Pesquisar</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card__hd">
          <span className="card__hd-title">Quadro Societário</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" size="sm" leftIcon={<I.calendar size={13}/>}>Histórico</Button>
            <Button variant="secondary" size="sm" leftIcon={<I.download size={13}/>}>Arquivos</Button>
            <Button variant="secondary" size="sm" leftIcon={<I.doc size={13}/>}>Relatório</Button>
            <Button variant="primary" size="sm" leftIcon={<I.plus size={13}/>}>Quadro Societário</Button>
          </div>
        </div>
        <div className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <SocioRow nome="Marcelo de Souza Guerra" cpf="220.310.668-97" tel="(34) 99926-3906" pct="2,5" status={66}/>
          <SocioRow nome="Rafael Antunes Lima"     cpf="389.221.155-04" pct="3,4" status={33}/>
          <SocioRow nome="Rachel Mendes Sotero"    cpf="447.512.998-23" pct="17,4" status={100}/>
          <SocioRow nome="Tiago Pereira Cruz"      cpf="158.776.330-19" pct="18,2" status={0}/>
        </div>
      </div>
    </>
  );
}

function SocioRow({ nome, cpf, tel, pct, status }) {
  const [open, setOpen] = usePt(false);
  return (
    <>
      <div className={cn('expand-row', open && 'is-open')} onClick={() => setOpen(o => !o)}>
        <I.chevDown size={14} className="expand-row__chev"/>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 80px 200px', gap: 12, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Avatar size="sm" name={nome}/><span className="cell-primary">{nome}</span></div>
          <span className="mono">{cpf}</span>
          <span className="mono" style={{ color: 'var(--text-muted)' }}>{tel || '—'}</span>
          <span style={{ fontFamily: 'var(--font-mono)', textAlign: 'right' }}>{pct}%</span>
          <ProgressBar value={status}/>
        </div>
        <I.moreV size={14} style={{ color: 'var(--text-subtle)' }}/>
      </div>
      {open && (
        <div className="expand-body">
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--text-subtle)', marginBottom: 8 }}>
            Status Kit · Documentação
          </div>
          <table className="tbl" style={{ border: '1px solid var(--border)', borderRadius: 4 }}>
            <thead><tr><th>Documento</th><th>Emissão</th><th>Validade</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>Comprovante de Endereço</td><td className="mono">08/01/2023</td><td className="mono">—</td><td><StatusBadge value="ativa"/></td></tr>
              <tr><td>Documento de Identificação</td><td className="mono">01/10/2025</td><td className="mono">—</td><td><Badge variant="success" dot>Enviado</Badge></td></tr>
              <tr><td>Imposto de Renda</td><td>—</td><td>—</td><td><Badge>Nenhum</Badge></td></tr>
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

// ── Tab: Bancos
function BancosTabContent() {
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: 10 }}>
        <KPICard label="Relacionamento Bancário" value="3" unit="bancos"/>
        <KPICard label="Contas Cadastradas" value="18" unit="contas"/>
        <div className="card" style={{ padding: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            <FloatingField label="Banco" placeholder="Selecione o Banco"/>
            <FloatingField label="Agência" placeholder="Selecione a Agência"/>
            <FloatingField label="Conta bancária" placeholder="Selecione a Conta"/>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, marginTop: 10 }}>
            <Button variant="secondary" size="sm">Limpar</Button>
            <Button variant="primary" size="sm">Pesquisar</Button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card__hd">
          <span className="card__hd-title">Bancos</span>
          <Button variant="primary" size="sm" leftIcon={<I.plus size={13}/>}>Novo Banco</Button>
        </div>
        <table className="tbl">
          <thead>
            <tr><th>Banco (Sede/Singular)</th><th>Agência</th><th>Segmento</th><th>Gerente</th><th>Telefone</th><th>E-mail</th><th style={{ width: 80 }}>Ações</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Avatar size="sm" name="Sicoob Credisg"/><span className="cell-primary">Sicoob Credisg</span></div></td>
              <td className="mono">0057</td><td><Badge variant="primary">Grande Produtor</Badge></td>
              <td>Thais</td><td className="mono">(34) 99999-9999</td>
              <td><a style={{ color: 'var(--primary-600)' }}>thais@sicoob.com</a></td>
              <td className="t-actions">
                <Button variant="ghost" icon size="sm"><I.plus size={13}/></Button>
                <Button variant="ghost" icon size="sm"><I.edit size={13}/></Button>
                <Button variant="ghost" icon size="sm"><I.trash size={13}/></Button>
              </td>
            </tr>
            <tr>
              <td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Avatar size="sm" name="Banco do Brasil"/><span className="cell-primary">Banco do Brasil</span></div></td>
              <td className="mono">3389-9</td><td><Badge>Varejo</Badge></td>
              <td>Jaquicele</td><td className="mono">—</td><td>—</td>
              <td className="t-actions"><Button variant="ghost" icon size="sm"><I.moreV size={13}/></Button></td>
            </tr>
            <tr>
              <td></td>
              <td className="mono">3306</td><td><Badge variant="info">Private</Badge></td>
              <td>Márcio</td><td className="mono">—</td><td>—</td>
              <td className="t-actions"><Button variant="ghost" icon size="sm"><I.moreV size={13}/></Button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

// ── Tab: Imóveis (KPIs + donut + bar chart + subtabs)
function ImoveisTabContent({ subTab, setSubTab }) {
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        <KPICard label="Total de Fazendas" value="16" unit="imóveis cadastrados"
                 split={[
                   { label: 'Próprios', value: '7', tone: 'a' },
                   { label: 'Arrendados', value: '9', tone: 'b' },
                 ]}/>
        <KPICard label="Área Total" value="3.179" unit="hectares disponíveis"
                 split={[
                   { label: 'Próprios', value: '846 ha', tone: 'a' },
                   { label: 'Arrendados', value: '2.333 ha', tone: 'b' },
                 ]}/>
        <div className="card" style={{ padding: 14 }}>
          <div className="kpi__label" style={{ marginBottom: 8 }}>Aptidão dos Imóveis</div>
          <BarStat items={[
            { label: 'Misto (Agr.+Pec.)', value: 7, color: 'oklch(0.55 0.14 150)' },
            { label: 'Agrícola',          value: 4, color: 'oklch(0.6 0.14 150)' },
            { label: 'Pecuária',          value: 2, color: 'oklch(0.65 0.14 150)' },
            { label: 'Sede',              value: 1, color: 'oklch(0.7 0.13 150)' },
          ]}/>
        </div>
        <div className="card" style={{ padding: 14 }}>
          <div className="kpi__label" style={{ marginBottom: 8 }}>Área Irrigada</div>
          <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.1 }}>7</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>imóveis com irrigação</div>
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
            <div className="kpi__label">Matrículas</div>
            <div style={{ fontSize: 20, fontWeight: 600, marginTop: 2 }}>21</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>registros cartoriais</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="card" style={{ padding: 16, display: 'flex', gap: 16, alignItems: 'center' }}>
          <DonutStat
            size={120} thickness={20}
            centerLabel={<><div>16</div><div style={{ fontSize: 10, color: 'var(--text-subtle)', letterSpacing: 0.5 }}>FAZENDAS</div></>}
            segments={[
              { label: 'Próprios: 7',   value: 7, color: 'oklch(0.5 0.13 235)' },
              { label: 'Arrendados: 9', value: 9, color: 'oklch(0.6 0.14 50)' },
            ]}
          />
          <div style={{ flex: 1 }}>
            <div className="kpi__label">Distribuição por modalidade</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.5 }}>
              44% das fazendas são <b style={{ color: 'oklch(0.5 0.13 235)' }}>próprias</b><br/>
              56% são <b style={{ color: 'oklch(0.6 0.14 50)' }}>arrendadas</b>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: 16, display: 'flex', gap: 16, alignItems: 'center' }}>
          <DonutStat
            size={120} thickness={20}
            centerLabel={<><div>3.179</div><div style={{ fontSize: 9, color: 'var(--text-subtle)', letterSpacing: 0.5 }}>HECTARES</div></>}
            segments={[
              { label: 'Próprios: 846',     value: 846,  color: 'oklch(0.5 0.13 235)' },
              { label: 'Arrendados: 2.333', value: 2333, color: 'oklch(0.6 0.14 50)' },
            ]}
          />
          <div style={{ flex: 1 }}>
            <div className="kpi__label">Distribuição por área</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.5 }}>
              27% da área é <b style={{ color: 'oklch(0.5 0.13 235)' }}>própria</b><br/>
              73% é <b style={{ color: 'oklch(0.6 0.14 50)' }}>arrendada</b>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card__hd">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <SubTabs value={subTab} onChange={setSubTab} items={[
              { value: 'detalhes',   icon: <I.home size={13}/>,  label: 'Detalhes' },
              { value: 'documentos', icon: <I.doc size={13}/>,   label: 'Documentos' },
              { value: 'garantias',  icon: <I.layers size={13}/>,label: 'Gestão de Garantias' },
            ]}/>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" size="sm" leftIcon={<I.doc size={13}/>}>Relatório</Button>
            <Button variant="secondary" size="sm" leftIcon={<I.plus size={13}/>}>Imóvel</Button>
            <Button variant="primary" size="sm" leftIcon={<I.plus size={13}/>}>Imóvel Arrendado</Button>
          </div>
        </div>
        <div className="card__body">
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            Imóveis Próprios <span className="card__hd-count">7</span>
          </div>
          {subTab === 'documentos' ? <ImoveisDocsTable/> : <ImoveisDetalhesList/>}
        </div>
      </div>
    </>
  );
}

function ImoveisDetalhesList() {
  const items = [
    { nome: 'Fazenda Boi Gordo',     municipio: 'Anamã',       prop: 'Empresa3', irrig: '120 ha', area: '420 ha', matriculas: 3, disp: '380 ha', status: 'em-dia' },
    { nome: 'Fazenda Morro Vermelho',municipio: 'Acrelândia',  prop: 'Empresa3', irrig: '—',      area: '180 ha', matriculas: 2, disp: '180 ha', status: 'em-analise' },
    { nome: 'Fazenda Furnas',        municipio: 'Arapuá',      prop: 'Empresa3', irrig: '45 ha',  area: '95 ha',  matriculas: 1, disp: '50 ha',  status: 'em-dia' },
  ];
  return (
    <table className="tbl">
      <thead>
        <tr>
          <th>Nome</th><th>Município</th><th>Proprietário</th>
          <th style={{ textAlign: 'right' }}>Área Irrigada</th>
          <th style={{ textAlign: 'right' }}>Área Fazenda</th>
          <th style={{ textAlign: 'center' }}>Matrículas</th>
          <th style={{ textAlign: 'right' }}>Disponível</th>
          <th>Status</th>
          <th style={{ width: 60 }}>Ações</th>
        </tr>
      </thead>
      <tbody>
        {items.map((r, i) => (
          <tr key={i}>
            <td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><I.pin size={13} style={{ color: 'var(--text-subtle)' }}/><span className="cell-primary">{r.nome}</span></div></td>
            <td>{r.municipio}</td>
            <td>{r.prop}</td>
            <td className="mono" style={{ textAlign: 'right' }}>{r.irrig}</td>
            <td className="mono" style={{ textAlign: 'right' }}>{r.area}</td>
            <td className="mono" style={{ textAlign: 'center' }}>{r.matriculas}</td>
            <td className="mono" style={{ textAlign: 'right' }}>{r.disp}</td>
            <td><StatusBadge value={r.status}/></td>
            <td className="t-actions"><Button variant="ghost" icon size="sm"><I.moreV size={13}/></Button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ImoveisDocsTable() {
  return (
    <table className="tbl">
      <thead>
        <tr><th>Tipo de Documento</th><th>Emissão / Exercício</th><th>Validade</th><th>Status</th><th style={{ width: 80 }}>Ações</th></tr>
      </thead>
      <tbody>
        <tr><td>CAR</td><td className="mono">—</td><td className="mono">—</td><td><Badge>Pendente</Badge></td><td className="t-actions"><Button variant="ghost" icon size="sm"><I.eye size={13}/></Button><Button variant="ghost" icon size="sm"><I.download size={13}/></Button></td></tr>
        <tr><td>CCIR</td><td className="mono">—</td><td className="mono">—</td><td><Badge>Pendente</Badge></td><td className="t-actions"><Button variant="ghost" icon size="sm"><I.eye size={13}/></Button><Button variant="ghost" icon size="sm"><I.download size={13}/></Button></td></tr>
        <tr><td>Certidão</td><td className="mono">01/01/2002</td><td className="mono">—</td><td><Badge variant="success" dot>Enviado</Badge></td><td className="t-actions"><Button variant="ghost" icon size="sm"><I.eye size={13}/></Button><Button variant="ghost" icon size="sm"><I.download size={13}/></Button></td></tr>
        <tr><td>ITR</td><td className="mono">02/02/2002</td><td className="mono">—</td><td><Badge variant="success" dot>Enviado</Badge></td><td className="t-actions"><Button variant="ghost" icon size="sm"><I.eye size={13}/></Button><Button variant="ghost" icon size="sm"><I.download size={13}/></Button></td></tr>
        <tr><td>Licença Ambiental</td><td className="mono">—</td><td className="mono">—</td><td><Badge variant="warning" dot>Incompleto</Badge></td><td className="t-actions"><Button variant="ghost" icon size="sm"><I.eye size={13}/></Button><Button variant="ghost" icon size="sm"><I.download size={13}/></Button></td></tr>
      </tbody>
    </table>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Section: Padrões compostos novos — KPI, ProgressBar, Donut, Bar, FloatingField
// ─────────────────────────────────────────────────────────────────────
function NewPrimitivesSection() {
  return (
    <Section id="patterns" title="Componentes de dashboard"
             slug="design-system/components/{KPICard,ProgressBar,DonutStat,BarStat,FloatingField}"
             desc="Padrões introduzidos no novo design: KPIs no topo de tela, barras de progresso para Status Kit, donuts para distribuições, lista de barras para aptidão e o estilo de formulário floating label.">

      <Sub title="KPI Cards" code="<KPICard label='...' value='...' unit='...' split={[...]}/>">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, width: '100%' }}>
          <KPICard label="Sócios ativos" value="75" unit="sócios"/>
          <KPICard label="Relacionamento Bancário" value="3" unit="bancos"/>
          <KPICard label="Contratos em vigor" value="142" unit="R$ 12,8 MM em aberto"/>
          <KPICard label="Total de Fazendas" value="16"
                   split={[
                     { label: 'Próprios', value: '7', tone: 'a' },
                     { label: 'Arrendados', value: '9', tone: 'b' },
                   ]}/>
        </div>
      </Sub>

      <Sub title="Status Kit · Progress bar" code="<ProgressBar value={0..100}/> · limiar 0–20%=verm, 20–99%=amar, 100%=verde">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '60%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 200, fontSize: 13 }}>Matrícula 7777 — vazia</span><ProgressBar value={0}/></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 200, fontSize: 13 }}>Matrícula 100 — crítica</span><ProgressBar value={15}/></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 200, fontSize: 13 }}>Matrícula 145 — incompleta</span><ProgressBar value={40}/></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 200, fontSize: 13 }}>Matrícula 888 — quase lá</span><ProgressBar value={80}/></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 200, fontSize: 13 }}>Matrícula 333 — completa</span><ProgressBar value={100}/></div>
        </div>
      </Sub>

      <Sub title="Donut + Bar chart" code="<DonutStat/> · <BarStat/>">
        <div style={{ display: 'flex', gap: 32, alignItems: 'center', width: '100%' }}>
          <DonutStat size={140} thickness={22}
                     centerLabel={<><div>16</div><div style={{ fontSize: 10, color: 'var(--text-subtle)', letterSpacing: 0.5 }}>FAZENDAS</div></>}
                     segments={[
                       { label: 'Próprios: 7',   value: 7, color: 'oklch(0.5 0.13 235)' },
                       { label: 'Arrendados: 9', value: 9, color: 'oklch(0.6 0.14 50)' },
                     ]}/>
          <div style={{ flex: 1, maxWidth: 320 }}>
            <BarStat items={[
              { label: 'Misto', value: 7 },
              { label: 'Agrícola', value: 4 },
              { label: 'Pecuária', value: 2 },
              { label: 'Sede', value: 1 },
            ]}/>
          </div>
        </div>
      </Sub>

      <Sub title="Floating Label Field — 4 variantes" code="variant: card | underline | clean | ghost">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, width: '100%' }}>
          <div style={{ padding: 14, borderRight: '1px solid var(--border)' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, color: 'var(--text-subtle)', marginBottom: 10 }}>card (default)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <FloatingField label="Nome" required defaultValue="Agrícola Lavapés"/>
              <FloatingField label="CNPJ" defaultValue="01.257.357/0001-30"/>
              <FloatingField label="E-mail" placeholder="—"/>
            </div>
          </div>
          <div style={{ padding: 14, borderRight: '1px solid var(--border)', background: 'var(--surface)' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, color: 'var(--text-subtle)', marginBottom: 10 }}>underline <span style={{ background: 'var(--primary-100)', color: 'var(--primary-700)', padding: '1px 6px', borderRadius: 3, marginLeft: 4 }}>novo padrão</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <FloatingField variant="underline" label="Nome" required defaultValue="Agrícola Lavapés"/>
              <FloatingField variant="underline" label="CNPJ" defaultValue="01.257.357/0001-30"/>
              <FloatingField variant="underline" label="E-mail" placeholder="—"/>
            </div>
          </div>
          <div style={{ padding: 14, borderRight: '1px solid var(--border)', background: 'var(--surface)' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, color: 'var(--text-subtle)', marginBottom: 10 }}>clean</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <FloatingField variant="clean" label="Nome" required defaultValue="Agrícola Lavapés"/>
              <FloatingField variant="clean" label="CNPJ" defaultValue="01.257.357/0001-30"/>
              <FloatingField variant="clean" label="E-mail" placeholder="—"/>
            </div>
          </div>
          <div style={{ padding: 14 }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, color: 'var(--text-subtle)', marginBottom: 10 }}>ghost</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <FloatingField variant="ghost" label="Nome" required defaultValue="Agrícola Lavapés"/>
              <FloatingField variant="ghost" label="CNPJ" defaultValue="01.257.357/0001-30"/>
              <FloatingField variant="ghost" label="E-mail" placeholder="—"/>
            </div>
          </div>
        </div>
      </Sub>

      <Sub title="SubTabs (segmented)" code='<SubTabs items={[...]} value=... onChange=...">'>
        <SubTabsDemo/>
      </Sub>
    </Section>
  );
}

function SubTabsDemo() {
  const [v, setV] = usePt('detalhes');
  return (
    <SubTabs value={v} onChange={setV} items={[
      { value: 'detalhes',   icon: <I.home size={13}/>,  label: 'Detalhes' },
      { value: 'documentos', icon: <I.doc size={13}/>,   label: 'Documentos' },
      { value: 'garantias',  icon: <I.layers size={13}/>,label: 'Gestão de Garantias' },
    ]}/>
  );
}

Object.assign(window, {
  KPICard, ProgressBar, DonutStat, BarStat, FloatingField, SubTabs, TopNav, EntityHeader,
  EmpresaPatternSection, NewPrimitivesSection,
});
