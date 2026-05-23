// src/producao.jsx — Tab "Produção" da tela Empresa (novo design)
// features/company/pages/tabs/CompanyProducao.tsx
//
// Anatomia:
//  1. Barra de filtros: Safras (chip) + Atividades (multi-select)
//  2. Gráfico de barras empilhadas por atividade/safra
//  3. DataTable com 9 colunas

const { useState: useProd, useMemo: useProdM } = React;

// ─────────────────────────────────────────────────────────────────────
// Mock data
// ─────────────────────────────────────────────────────────────────────
const PROD_DATA = [
  { safra: 2026, atividade: 'Abacate',  area: 55,  demanda: 0,  estrut: 0,  conc: 0,  disponivel: 55  },
  { safra: 2026, atividade: 'Alho',     area: 100, demanda: 0,  estrut: 0,  conc: 0,  disponivel: 100 },
  { safra: 2026, atividade: 'Café',     area: 1,   demanda: 1,  estrut: 0,  conc: 0,  disponivel: 1   },
  { safra: 2026, atividade: 'Café',     area: 200, demanda: 0,  estrut: 0,  conc: 0,  disponivel: 200 },
  { safra: 2026, atividade: 'Corte',    area: 120, demanda: 0,  estrut: 23, conc: 0,  disponivel: 97  },
];

const ATIVIDADE_COLORS = {
  'Café':     'oklch(0.8 0.07 355)',
  'Abacate':  'oklch(0.7 0.07 160)',
  'Alho':     'oklch(0.82 0.1 88)',
  'Corte':    'oklch(0.72 0.15 300)',
};
const ATIVIDADE_COLORS_DARK = {
  'Corte': 'oklch(0.48 0.2 295)',
};

// ─────────────────────────────────────────────────────────────────────
// Gráfico de barras SVG
// ─────────────────────────────────────────────────────────────────────
function ProducaoChart({ data }) {
  const W = 680, H = 280, PL = 48, PR = 16, PT = 40, PB = 36;
  const chartW = W - PL - PR;
  const chartH = H - PT - PB;

  // Agrupar por safra
  const safras = [...new Set(data.map(d => d.safra))];
  const atividades = [...new Set(data.map(d => d.atividade))];

  // Para cada safra, calcular stacks por atividade (agrupando múltiplos registros)
  const stacks = safras.map(safra => {
    const rows = data.filter(d => d.safra === safra);
    const byAtiv = {};
    atividades.forEach(a => {
      byAtiv[a] = rows.filter(r => r.atividade === a).reduce((s, r) => s + r.area, 0);
    });
    const total = Object.values(byAtiv).reduce((s, v) => s + v, 0);
    return { safra, byAtiv, total };
  });

  const maxVal = Math.max(...stacks.map(s => s.total), 20);
  const yLines = [0, 20, 40, 60, 80, 100, 120].filter(v => v <= maxVal + 10);

  const barW = Math.min(60, (chartW / safras.length) * 0.55);
  const gap = (chartW / safras.length);

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible', fontFamily: 'var(--font-mono)' }}>
      {/* title */}
      <text x={W/2} y={16} textAnchor="middle" fontSize={12} fontWeight={600} fill="var(--text)" fontFamily="var(--font-sans)">
        Produção por Safra
      </text>

      {/* legend */}
      {atividades.map((a, i) => {
        const lx = (W - atividades.length * 110) / 2 + i * 110;
        return (
          <g key={a} transform={`translate(${lx},26)`}>
            <rect width={12} height={10} rx={2} fill={ATIVIDADE_COLORS[a] || '#888'} y={2}/>
            <text x={16} y={11} fontSize={10.5} fill="var(--text-muted)">{a}</text>
          </g>
        );
      })}

      {/* Y grid lines + labels */}
      {yLines.map(v => {
        const y = PT + chartH - (v / maxVal) * chartH;
        return (
          <g key={v}>
            <line x1={PL} x2={PL + chartW} y1={y} y2={y}
                  stroke={v === 0 ? 'var(--border-strong)' : 'var(--border)'}
                  strokeWidth={v === 0 ? 1.5 : 1}/>
            <text x={PL - 6} y={y + 4} textAnchor="end" fontSize={10} fill="var(--text-subtle)">{v}</text>
          </g>
        );
      })}

      {/* Y axis label */}
      <text x={10} y={PT + chartH/2} textAnchor="middle" fontSize={10} fill="var(--text-subtle)"
            transform={`rotate(-90,10,${PT + chartH/2})`}>Área (ha)</text>

      {/* Bars */}
      {stacks.map((s, si) => {
        const cx = PL + gap * si + gap / 2;
        const bx = cx - barW / 2;
        let stackY = PT + chartH;

        return (
          <g key={s.safra}>
            {atividades.map(a => {
              const val = s.byAtiv[a] || 0;
              if (val === 0) return null;
              const bh = (val / maxVal) * chartH;
              stackY -= bh;
              const color = ATIVIDADE_COLORS_DARK[a] || ATIVIDADE_COLORS[a] || '#888';
              return (
                <rect key={a} x={bx} y={stackY} width={barW} height={bh}
                      fill={color} rx={1}
                      style={{ cursor: 'pointer' }}>
                  <title>{a}: {val} ha</title>
                </rect>
              );
            })}

            {/* demanda solicitada — linha vermelha */}
            {(() => {
              const demTotal = data.filter(d => d.safra === s.safra).reduce((sum, d) => sum + d.demanda, 0);
              if (demTotal === 0) return null;
              const dy = PT + chartH - (demTotal / maxVal) * chartH;
              return <line x1={bx - 4} x2={bx + barW + 4} y1={dy} y2={dy} stroke="var(--danger)" strokeWidth={2.5}/>;
            })()}

            {/* X axis label */}
            <text x={cx} y={PT + chartH + 16} textAnchor="middle" fontSize={11} fill="var(--text-muted)">{s.safra}</text>
          </g>
        );
      })}

      {/* Demanda legend */}
      <g transform={`translate(${PL},${H - 10})`}>
        <rect width={20} height={4} y={-2} fill="var(--danger)" rx={2}/>
        <text x={25} y={2} fontSize={10.5} fill="var(--text-muted)">Demanda Solicitada</text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Tab Produção
// ─────────────────────────────────────────────────────────────────────
function ProducaoTabContent() {
  const [safra, setSafra] = useProd(2026);
  const filtered = useProdM(() => PROD_DATA.filter(d => d.safra === safra), [safra]);

  return (
    <>
      {/* Filtros */}
      <div className="card" style={{ padding: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--text-subtle)' }}>Safras</span>
          <div style={{ display: 'flex', gap: 6 }}>
            {[2024, 2025, 2026].map(y => (
              <button key={y}
                      onClick={() => setSafra(y)}
                      style={{
                        height: 28,
                        padding: '0 12px',
                        borderRadius: 999,
                        border: y === safra ? '1.5px solid var(--primary-500)' : '1px solid var(--border)',
                        background: y === safra ? 'var(--primary-50)' : 'var(--surface)',
                        color: y === safra ? 'var(--primary-700)' : 'var(--text-muted)',
                        fontSize: 12.5,
                        fontWeight: y === safra ? 600 : 400,
                        cursor: 'pointer',
                        fontFamily: 'var(--font-mono)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}>
                {y}
                {y === safra && (
                  <span style={{ fontSize: 9, color: 'var(--primary-600)', lineHeight: 1 }}
                        onClick={(e) => { e.stopPropagation(); }}>
                    <I.x size={10}/>
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--text-subtle)' }}>Atividades</span>
          <Select placeholder="Selecione atividades" options={[
            { value: 'abacate', label: 'Abacate' },
            { value: 'alho',    label: 'Alho' },
            { value: 'cafe',    label: 'Café' },
            { value: 'corte',   label: 'Corte' },
          ]}/>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="primary" size="sm" leftIcon={<I.plus size={13}/>}>Atividade</Button>
      </div>

      {/* Chart */}
      <div className="card" style={{ padding: '16px 16px 12px', overflow: 'hidden' }}>
        <ProducaoChart data={filtered}/>
      </div>

      {/* Tabela */}
      <div className="sect-block">
        <div className="sect-block__hd">
          <span className="sect-block__title">Produção por Atividade <span className="sect-block__count">{filtered.length}</span></span>
          <Button variant="secondary" size="sm" leftIcon={<I.download size={13}/>}>Exportar</Button>
        </div>
        <table className="tbl-bare">
          <thead>
            <tr>
              <th>Safra</th>
              <th>Atividade Agrícola</th>
              <th style={{ textAlign: 'right' }}>Área Produção (ha)</th>
              <th style={{ textAlign: 'right' }}>
                Demanda Solicitada (ha) <span style={{ cursor: 'help', marginLeft: 4 }}><I.info size={11}/></span>
              </th>
              <th style={{ textAlign: 'right' }}>
                Em estruturação A (ha) <span style={{ cursor: 'help', marginLeft: 4 }}><I.info size={11}/></span>
              </th>
              <th style={{ textAlign: 'right' }}>
                Concluídos B (ha) <span style={{ cursor: 'help', marginLeft: 4 }}><I.info size={11}/></span>
              </th>
              <th style={{ textAlign: 'right' }}>Total A+B (ha)</th>
              <th style={{ textAlign: 'right' }}>% Produção Financiada</th>
              <th style={{ textAlign: 'right' }}>Área Disponível (ha)</th>
              <th style={{ width: 64, textAlign: 'right' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => {
              const totalAB = r.estrut + r.conc;
              const pct = r.area > 0 ? (totalAB / r.area * 100) : 0;
              return (
                <tr key={i}>
                  <td className="mono">{r.safra}</td>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 10, height: 10, borderRadius: 2, background: ATIVIDADE_COLORS[r.atividade], flexShrink: 0 }}/>
                      {r.atividade}
                    </span>
                  </td>
                  <td className="mono" style={{ textAlign: 'right' }}>{r.area}</td>
                  <td className="mono" style={{ textAlign: 'right', color: r.demanda > 0 ? 'var(--primary-700)' : 'var(--text-muted)' }}>{r.demanda}</td>
                  <td className="mono" style={{ textAlign: 'right', color: r.estrut > 0 ? 'var(--primary-700)' : 'var(--text-muted)' }}>{r.estrut}</td>
                  <td className="mono" style={{ textAlign: 'right', color: r.conc > 0 ? 'var(--primary-700)' : 'var(--text-muted)' }}>{r.conc}</td>
                  <td className="mono" style={{ textAlign: 'right' }}>{totalAB}</td>
                  <td style={{ textAlign: 'right' }}>
                    {pct > 0 ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'flex-end' }}>
                        <ProgressBar value={pct}/>
                        <span className="mono" style={{ fontSize: 11, minWidth: 40, textAlign: 'right' }}>{pct.toFixed(2)}%</span>
                      </div>
                    ) : (
                      <span className="mono" style={{ color: 'var(--text-subtle)' }}>0.00%</span>
                    )}
                  </td>
                  <td className="mono" style={{ textAlign: 'right' }}>{r.disponivel}</td>
                  <td className="t-actions">
                    <Button variant="ghost" icon size="sm"><I.edit size={13}/></Button>
                    <Button variant="ghost" icon size="sm"><I.trash size={13}/></Button>
                  </td>
                </tr>
              );
            })}
            {/* Totais */}
            <tr style={{ background: 'var(--surface-sunk)', fontWeight: 600 }}>
              <td colSpan={2} style={{ padding: '0 12px', height: 'var(--row-h)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text-subtle)' }}>
                Total {safra}
              </td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>{filtered.reduce((s,r) => s+r.area, 0)}</td>
              <td className="mono" style={{ textAlign: 'right' }}>{filtered.reduce((s,r) => s+r.demanda, 0)}</td>
              <td className="mono" style={{ textAlign: 'right' }}>{filtered.reduce((s,r) => s+r.estrut, 0)}</td>
              <td className="mono" style={{ textAlign: 'right' }}>{filtered.reduce((s,r) => s+r.conc, 0)}</td>
              <td className="mono" style={{ textAlign: 'right' }}>{filtered.reduce((s,r) => s+r.estrut+r.conc, 0)}</td>
              <td colSpan={3}/>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

window.ProducaoTabContent = ProducaoTabContent;
