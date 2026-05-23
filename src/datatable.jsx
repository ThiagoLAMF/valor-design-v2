// src/datatable.jsx — Tabela complexa (sort, seleção, filtros, paginação, ações)
// Em produção: design-system/components/DataTable/

const { useState: useStateD, useMemo: useMemoD } = React;

function DataTable({
  title,
  subtitle,
  columns,
  rows,
  rowKey = 'id',
  toolbar,           // node — right side of bar
  filters,           // [{key, label, value, onClear, options}]
  onAddFilter,
  pageSize = 8,
  emptyText = 'Nenhum registro encontrado',
}) {
  const [sort, setSort] = useStateD(null);     // {key, dir}
  const [selected, setSelected] = useStateD(new Set());
  const [page, setPage] = useStateD(1);

  // sort
  const sorted = useMemoD(() => {
    if (!sort) return rows;
    const col = columns.find(c => c.key === sort.key);
    if (!col) return rows;
    const get = col.accessor || (r => r[sort.key]);
    return [...rows].sort((a, b) => {
      const av = get(a); const bv = get(b);
      if (av == null) return 1; if (bv == null) return -1;
      if (typeof av === 'number') return sort.dir === 'asc' ? av - bv : bv - av;
      return sort.dir === 'asc' ? String(av).localeCompare(String(bv), 'pt-BR') : String(bv).localeCompare(String(av), 'pt-BR');
    });
  }, [rows, sort, columns]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const pageRows = useMemoD(() => sorted.slice((page - 1) * pageSize, page * pageSize), [sorted, page, pageSize]);

  const handleSort = (key) => {
    setSort(s => !s || s.key !== key
      ? { key, dir: 'asc' }
      : s.dir === 'asc' ? { key, dir: 'desc' } : null);
  };

  const allChecked = pageRows.length > 0 && pageRows.every(r => selected.has(r[rowKey]));
  const someChecked = pageRows.some(r => selected.has(r[rowKey])) && !allChecked;

  const toggleAll = () => {
    const next = new Set(selected);
    if (allChecked) pageRows.forEach(r => next.delete(r[rowKey]));
    else pageRows.forEach(r => next.add(r[rowKey]));
    setSelected(next);
  };

  const toggleRow = (id) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  return (
    <div className="tbl-wrap">
      {/* Bar */}
      <div className="tbl-bar">
        <div className="tbl-bar__left">
          {title && <span className="tbl-bar__title">{title}</span>}
          {subtitle && <span className="tbl-bar__sub">{subtitle}</span>}
        </div>
        <div className="tbl-bar__right">{toolbar}</div>
      </div>

      {/* Filters */}
      {(filters?.length > 0 || onAddFilter) && (
        <div className="tbl-filters">
          {filters?.map(f => (
            <button key={f.key} className={cn('filter-chip', f.value != null && 'is-active')}
                    onClick={f.onClear ? () => f.onClear() : undefined}>
              <I.plus size={11} stroke={2}/>
              {f.label}
              {f.value != null && <span className="filter-chip__val">{String(f.value)}</span>}
              {f.value != null && <I.x size={11} stroke={2}/>}
            </button>
          ))}
          {onAddFilter && (
            <button className="filter-chip" onClick={onAddFilter}>
              <I.plus size={11} stroke={2}/>
              Adicionar filtro
            </button>
          )}
        </div>
      )}

      {/* Selection bar */}
      {selected.size > 0 && (
        <div className="filter-sel-bar">
          <I.check size={14}/>
          <strong style={{ fontWeight: 600 }}>{selected.size}</strong>
          <span>{selected.size === 1 ? 'registro selecionado' : 'registros selecionados'}</span>
          <div style={{ flex: 1 }}/>
          <Button size="sm" variant="ghost" leftIcon={<I.download size={13}/>}>Exportar</Button>
          <Button size="sm" variant="ghost" leftIcon={<I.trash size={13}/>}>Remover</Button>
          <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>Limpar</Button>
        </div>
      )}

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: 36, paddingRight: 0 }}>
                <Checkbox checked={allChecked} indeterminate={someChecked} onChange={toggleAll}/>
              </th>
              {columns.map(c => {
                const sorted = sort?.key === c.key;
                return (
                  <th key={c.key}
                      className={cn(c.sortable && 'is-sortable', sorted && 'is-sorted')}
                      style={{ width: c.width, textAlign: c.align || 'left' }}
                      onClick={c.sortable ? () => handleSort(c.key) : undefined}>
                    {c.label}
                    {c.sortable && (
                      <span className="sort-arrow">
                        {sorted && sort.dir === 'desc' ? <I.arrowDown size={11} stroke={2.5}/> : <I.arrowUp size={11} stroke={2.5}/>}
                      </span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 && (
              <tr><td colSpan={columns.length + 1} style={{ textAlign: 'center', padding: 40, color: 'var(--text-subtle)' }}>{emptyText}</td></tr>
            )}
            {pageRows.map(row => {
              const id = row[rowKey];
              const sel = selected.has(id);
              return (
                <tr key={id} className={cn(sel && 'is-selected')}>
                  <td style={{ paddingRight: 0 }}>
                    <Checkbox checked={sel} onChange={() => toggleRow(id)}/>
                  </td>
                  {columns.map(c => {
                    const v = c.render ? c.render(row) : (c.accessor ? c.accessor(row) : row[c.key]);
                    return (
                      <td key={c.key} style={{ textAlign: c.align || 'left' }} className={c.cellClassName}>
                        {v}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="tbl-foot">
        <div>
          Exibindo <span className="mono">{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, sorted.length)}</span> de <span className="mono">{sorted.length}</span>
        </div>
        <Pagination page={page} total={totalPages} onChange={setPage}/>
      </div>
    </div>
  );
}

window.DataTable = DataTable;
