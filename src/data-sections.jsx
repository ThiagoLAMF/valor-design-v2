// src/data-sections.jsx — sections that use the DataTable + list cards.
// In production these would live inside features/{company,person,contracts}/pages/.

const { useState: useSd, useMemo: useMd } = React;

// ─────────────────────────────────────────────────────────────────────
// Empresas — DataTable rica
// ─────────────────────────────────────────────────────────────────────
function EmpresasSection() {
  const [search, setSearch] = useSd('');
  const [tab, setTab] = useSd('todas');
  const [segFilter, setSegFilter] = useSd(null);

  const rows = useMd(() => {
    return MOCK.empresas.filter(e => {
      if (tab !== 'todas' && e.status !== tab) return false;
      if (segFilter && e.segment !== segFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return e.name.toLowerCase().includes(q) || e.cnpj.includes(q) || e.city.toLowerCase().includes(q);
      }
      return true;
    });
  }, [search, tab, segFilter]);

  const columns = [
    {
      key: 'name', label: 'Empresa', sortable: true, width: '32%',
      render: (r) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="avatar avatar--sm" style={{ background: 'var(--surface-sunk)', color: 'var(--text-muted)' }}>
            <I.building size={12}/>
          </span>
          <div style={{ minWidth: 0 }}>
            <div className="cell-primary" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.name}</div>
            <div className="cell-secondary mono">{r.cnpj}</div>
          </div>
        </div>
      )
    },
    {
      key: 'segment', label: 'Segmento', sortable: true, width: 120,
      render: (r) => <Badge>{r.segment}</Badge>
    },
    {
      key: 'city', label: 'Localização', sortable: true,
      render: (r) => <span><span className="cell-primary">{r.city}</span><span className="cell-secondary" style={{ marginLeft: 6 }}>· {r.uf}</span></span>
    },
    {
      key: 'contracts', label: 'Contratos', sortable: true, align: 'right', width: 100,
      render: (r) => <span className="mono tnum">{String(r.contracts).padStart(2, '0')}</span>
    },
    {
      key: 'ar', label: 'A receber', sortable: true, align: 'right', width: 140,
      render: (r) => <span className="mono tnum">{r.ar > 0 ? fmtBRL(r.ar) : '—'}</span>
    },
    {
      key: 'status', label: 'Status', sortable: true, width: 120,
      render: (r) => <StatusBadge value={r.status}/>
    },
    {
      key: 'actions', label: '', width: 36, align: 'right',
      render: (r) => (
        <Dropdown align="end" trigger={<button className="btn btn--ghost btn--icon btn--sm"><I.moreV size={14}/></button>}>
          <MenuItem icon={<I.eye size={14}/>}>Ver detalhes</MenuItem>
          <MenuItem icon={<I.edit size={14}/>}>Editar</MenuItem>
          <MenuItem icon={<I.contract size={14}/>}>Ver contratos</MenuItem>
          <MenuSeparator/>
          <MenuItem icon={<I.trash size={14}/>} danger>Excluir</MenuItem>
        </Dropdown>
      )
    },
  ];

  const filters = [
    segFilter && { key: 'seg', label: 'Segmento', value: segFilter, onClear: () => setSegFilter(null) },
    tab !== 'todas' && { key: 'st', label: 'Status', value: tab, onClear: () => setTab('todas') },
  ].filter(Boolean);

  return (
    <Section id="empresas" title="Listagem de empresas" slug="features/company/pages/CompanyList.tsx"
             desc="Padrão de listagem do sistema: barra de pesquisa, tabs de status, filtros stack-áveis, seleção em massa, sort por coluna, paginação. A mesma anatomia se replica para Pessoas, Contratos, Imóveis.">

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 20 }}>
        <Crumbs items={[
          { label: 'Início', href: '/' },
          { label: 'Cadastros', href: '/cadastros' },
          { label: 'Empresas' },
        ]}/>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" leftIcon={<I.download size={14}/>}>Exportar</Button>
          <Button variant="secondary" leftIcon={<I.upload size={14}/>}>Importar</Button>
          <Button variant="primary" leftIcon={<I.plus size={14}/>}>Nova empresa</Button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div style={{ flex: 1, maxWidth: 420 }}>
          <InputGroup leftIcon={<I.search size={14}/>}>
            <Input placeholder="Pesquisar por razão social, CNPJ, cidade…"
                   value={search} onChange={e => setSearch(e.target.value)}/>
          </InputGroup>
        </div>
        <div style={{ flex: 1 }}>
          <Tabs value={tab} onChange={setTab} items={[
            { value: 'todas', label: 'Todas', count: MOCK.empresas.length },
            { value: 'ativa', label: 'Ativas', count: MOCK.empresas.filter(e => e.status==='ativa').length },
            { value: 'pendente', label: 'Pendentes', count: MOCK.empresas.filter(e => e.status==='pendente').length },
            { value: 'inativa', label: 'Inativas', count: MOCK.empresas.filter(e => e.status==='inativa').length },
          ]}/>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        rowKey="id"
        pageSize={6}
        filters={filters}
        onAddFilter={() => setSegFilter(segFilter ? null : 'Pecuária')}
      />
    </Section>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Pessoas — Lista em cards (variação visual de listagem)
// ─────────────────────────────────────────────────────────────────────
function PessoasSection() {
  const [view, setView] = useSd('cards');  // cards | table
  return (
    <Section id="pessoas" title="Listagem de pessoas" slug="features/person/pages/PersonList.tsx"
             desc="Mesma anatomia das empresas com troca de visualização: tabela para análise e cards para uma leitura mais humana.">

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 16 }}>
        <div style={{ flex: 1, maxWidth: 360 }}>
          <InputGroup leftIcon={<I.search size={14}/>}>
            <Input placeholder="Pesquisar pessoa…"/>
          </InputGroup>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ display: 'flex', background: 'var(--surface)', border: '1px solid var(--border-strong)', borderRadius: 6, padding: 2 }}>
            <button onClick={() => setView('cards')}
                    className="btn btn--sm" style={{
                      background: view === 'cards' ? 'var(--surface-sunk)' : 'transparent',
                      color: view === 'cards' ? 'var(--text)' : 'var(--text-subtle)',
                      height: 26, padding: '0 10px'
                    }}>
              <I.bars size={13}/> Cards
            </button>
            <button onClick={() => setView('table')}
                    className="btn btn--sm" style={{
                      background: view === 'table' ? 'var(--surface-sunk)' : 'transparent',
                      color: view === 'table' ? 'var(--text)' : 'var(--text-subtle)',
                      height: 26, padding: '0 10px'
                    }}>
              <I.layers size={13}/> Tabela
            </button>
          </div>
          <Button variant="primary" leftIcon={<I.plus size={14}/>}>Nova pessoa</Button>
        </div>
      </div>

      {view === 'cards' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {MOCK.pessoas.map(p => (
            <div key={p.id} className="entity-card">
              <Avatar name={p.name} size="lg"/>
              <div className="entity-card__body">
                <div className="entity-card__name">{p.name}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{p.role} · <span style={{ color: 'var(--text-subtle)' }}>{p.empresa}</span></div>
                <div className="entity-card__meta">
                  <span>{p.id}</span>
                  <span>{p.city}/{p.uf}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                <StatusBadge value={p.status}/>
                <Dropdown align="end" trigger={<button className="btn btn--ghost btn--icon btn--sm"><I.moreV size={14}/></button>}>
                  <MenuItem icon={<I.eye size={14}/>}>Ver perfil</MenuItem>
                  <MenuItem icon={<I.edit size={14}/>}>Editar</MenuItem>
                  <MenuItem icon={<I.contract size={14}/>}>Contratos</MenuItem>
                  <MenuSeparator/>
                  <MenuItem icon={<I.trash size={14}/>} danger>Excluir</MenuItem>
                </Dropdown>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <DataTable
          rows={MOCK.pessoas}
          rowKey="id"
          pageSize={8}
          columns={[
            { key: 'name', label: 'Pessoa', sortable: true, render: (r) => (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar name={r.name} size="sm"/>
                <div>
                  <div className="cell-primary">{r.name}</div>
                  <div className="cell-secondary">{r.role}</div>
                </div>
              </div>
            )},
            { key: 'empresa', label: 'Empresa', sortable: true },
            { key: 'email', label: 'Contato', render: (r) => (
              <div>
                <div style={{ fontSize: 12.5 }}>{r.email}</div>
                <div className="mono cell-secondary">{r.phone}</div>
              </div>
            )},
            { key: 'city', label: 'Cidade', render: (r) => `${r.city}/${r.uf}` },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge value={r.status}/> },
          ]}
        />
      )}
    </Section>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Contratos — DataTable financeira (números, valores)
// ─────────────────────────────────────────────────────────────────────
function ContratosSection() {
  const columns = [
    { key: 'id', label: 'Contrato', sortable: true, width: 110, render: (r) => <span className="mono">{r.id}</span> },
    { key: 'empresa', label: 'Empresa', sortable: true, render: (r) => <span className="cell-primary">{r.empresa}</span> },
    { key: 'type', label: 'Tipo', sortable: true, width: 200 },
    {
      key: 'value', label: 'Valor', sortable: true, align: 'right', width: 140,
      render: (r) => <span className="mono tnum">{fmtBRL(r.value)}</span>
    },
    {
      key: 'parcelas', label: 'Parcelas', align: 'center', width: 90,
      render: (r) => {
        const [a, b] = r.parcelas.split('/').map(Number);
        const pct = (a / b) * 100;
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
            <span className="mono tnum" style={{ fontSize: 11.5 }}>{r.parcelas}</span>
            <div style={{ width: 60, height: 3, background: 'var(--surface-sunk)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: 'var(--primary-500)' }}/>
            </div>
          </div>
        );
      }
    },
    { key: 'end', label: 'Vencimento', sortable: true, width: 110, render: (r) => <span className="mono tnum">{fmtDate(r.end)}</span> },
    {
      key: 'respo', label: 'Responsável', width: 180,
      render: (r) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar name={r.respo} size="xs"/>
          <span style={{ fontSize: 12.5 }}>{r.respo}</span>
        </div>
      )
    },
    { key: 'status', label: 'Status', sortable: true, width: 120, render: (r) => <StatusBadge value={r.status}/> },
    {
      key: 'a', label: '', width: 36, align: 'right',
      render: () => (
        <Dropdown align="end" trigger={<button className="btn btn--ghost btn--icon btn--sm"><I.moreV size={14}/></button>}>
          <MenuItem icon={<I.eye size={14}/>}>Ver detalhes</MenuItem>
          <MenuItem icon={<I.edit size={14}/>}>Editar</MenuItem>
          <MenuItem icon={<I.download size={14}/>}>Baixar PDF</MenuItem>
          <MenuSeparator/>
          <MenuItem icon={<I.trash size={14}/>} danger>Cancelar contrato</MenuItem>
        </Dropdown>
      )
    },
  ];

  return (
    <Section id="contratos" title="Tabela financeira de contratos" slug="features/contracts/pages/ContractList.tsx"
             desc="Tabela densa com tipografia tabular monoespaçada, indicador de progresso por linha e ações contextuais. Exemplo de DataTable aplicada a dados financeiros.">

      <DataTable
        title="Contratos em vigor"
        subtitle="·  R$ 12,8 MM · Carteira ativa"
        toolbar={<>
          <Button variant="secondary" size="sm" leftIcon={<I.filter size={13}/>}>Filtros</Button>
          <Button variant="secondary" size="sm" leftIcon={<I.download size={13}/>}>Exportar</Button>
          <Button variant="primary" size="sm" leftIcon={<I.plus size={13}/>}>Novo contrato</Button>
        </>}
        columns={columns}
        rows={MOCK.contratos}
        rowKey="id"
        pageSize={8}
        filters={[
          { key: 'p', label: 'Período', value: '2025', onClear: ()=>{} },
          { key: 't', label: 'Tipo', value: '3 tipos', onClear: ()=>{} },
        ]}
        onAddFilter={() => {}}
      />
    </Section>
  );
}

Object.assign(window, { EmpresasSection, PessoasSection, ContratosSection });
