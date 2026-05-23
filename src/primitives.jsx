// src/primitives.jsx
// Componentes base do design-system. Em produção cada um vive em:
// design-system/components/<Name>/<Name>.tsx
//
// Os componentes interativos (Modal, Dropdown, Select etc.) seriam construídos
// sobre Radix UI; aqui imitamos a API + comportamento básico sem trazer a lib
// para o protótipo HTML.

const { useState, useEffect, useRef, useCallback, useMemo, createContext, useContext } = React;

// ─────────────────────────────────────────────────────────────────────────
// cn — utilitário compartilhado (em prod fica em utils/cn.ts)
// ─────────────────────────────────────────────────────────────────────────
const cn = (...args) => args.filter(Boolean).join(' ');
window.cn = cn;

// ─────────────────────────────────────────────────────────────────────────
// Button
// ─────────────────────────────────────────────────────────────────────────
// NOTE: the in-browser babel transform in this sandbox preserves parent props
// after `_objectWithoutProperties`, so we manually delete the component-only
// keys before spreading onto the DOM <button>.
const __BTN_OWN = ['variant', 'size', 'icon', 'leftIcon', 'rightIcon', 'loading'];

function Button(allProps) {
  const {
    variant = 'secondary',
    size = 'md',
    icon = false,
    leftIcon,
    rightIcon,
    loading = false,
    disabled,
    className,
    children,
    ...rest
  } = allProps;
  const domProps = { ...rest };
  __BTN_OWN.forEach(k => { delete domProps[k]; });
  return (
    <button
      className={cn(
        'btn',
        `btn--${variant}`,
        size !== 'md' && `btn--${size}`,
        icon && 'btn--icon',
        className
      )}
      disabled={disabled || loading}
      {...domProps}
    >
      {loading && <Spinner size={size === 'sm' ? 12 : 14}/>}
      {!loading && leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Spinner
// ─────────────────────────────────────────────────────────────────────────
function Spinner({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ animation: 'spin 0.7s linear infinite' }}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.2"/>
      <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}
// inject spinner keyframes once
if (!document.getElementById('spin-kf')) {
  const s = document.createElement('style');
  s.id = 'spin-kf';
  s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
  document.head.appendChild(s);
}

// ─────────────────────────────────────────────────────────────────────────
// Input + Field wrapper (label, hint, error)
// ─────────────────────────────────────────────────────────────────────────
function Field({ label, hint, error, required, children }) {
  return (
    <label className="input-wrap">
      {label && (
        <span className="input-label">
          {label}{required && <span style={{ color: 'var(--danger)', marginLeft: 3 }}>*</span>}
        </span>
      )}
      {children}
      {(error || hint) && (
        <span className={cn('input-hint', error && 'input-hint--error')}>{error || hint}</span>
      )}
    </label>
  );
}

function Input({ error, className, ...props }) {
  return <input className={cn('input', error && 'input--error', className)} {...props} />;
}

function InputGroup({ leftIcon, rightIcon, leftAddon, rightAddon, error, children, ...rest }) {
  return (
    <div className={cn('input-group', error && 'input--error')} {...rest}>
      {leftIcon && <span className="input-group__icon">{leftIcon}</span>}
      {leftAddon && <span className="input-group__addon" style={{ borderLeft: 'none', borderRight: '1px solid var(--border)' }}>{leftAddon}</span>}
      {children}
      {rightAddon && <span className="input-group__addon">{rightAddon}</span>}
      {rightIcon && <span className="input-group__icon input-group__icon--r">{rightIcon}</span>}
    </div>
  );
}

function Textarea({ error, className, ...props }) {
  return <textarea className={cn('input', error && 'input--error', className)} {...props} />;
}

// ─────────────────────────────────────────────────────────────────────────
// Select (custom, sem <select> nativo — em prod usa Radix Select)
// ─────────────────────────────────────────────────────────────────────────
function Select({ value, onChange, options = [], placeholder = 'Selecione…', error, disabled }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));
  const selected = options.find(o => o.value === value);
  return (
    <div ref={ref} style={{ position: 'relative', width: '100%' }}>
      <button
        type="button"
        className={cn('input', error && 'input--error')}
        disabled={disabled}
        onClick={() => setOpen(o => !o)}
        style={{ justifyContent: 'space-between', cursor: disabled ? 'not-allowed' : 'pointer', textAlign: 'left' }}
      >
        <span style={{ color: selected ? 'var(--text)' : 'var(--text-subtle)' }}>
          {selected ? selected.label : placeholder}
        </span>
        <I.chevDown size={14} style={{ color: 'var(--text-subtle)' }}/>
      </button>
      {open && (
        <div className="menu" style={{ position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, zIndex: 50 }}>
          {options.map(opt => (
            <button
              type="button"
              key={opt.value}
              className="menu__item"
              onClick={() => { onChange?.(opt.value); setOpen(false); }}
              style={opt.value === value ? { background: 'var(--primary-50)', color: 'var(--primary-700)' } : {}}
            >
              {opt.label}
              {opt.value === value && <I.check size={14} style={{ marginLeft: 'auto' }}/>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Checkbox / Radio / Switch
// ─────────────────────────────────────────────────────────────────────────
function Checkbox({ checked, indeterminate = false, onChange, children, disabled }) {
  return (
    <label className={cn('checkbox', checked && 'is-checked', indeterminate && 'is-indeterminate', disabled && 'is-disabled')} style={disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}>
      <span className="checkbox__box">
        {indeterminate ? <I.minus size={11} stroke={3}/> : checked && <I.check size={11} stroke={3}/>}
      </span>
      <input type="checkbox" checked={checked} onChange={e => onChange?.(e.target.checked)} disabled={disabled} style={{ display: 'none' }}/>
      {children && <span>{children}</span>}
    </label>
  );
}

function Radio({ checked, onChange, children, name, value, disabled }) {
  return (
    <label className={cn('radio', checked && 'is-checked', disabled && 'is-disabled')} style={disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}>
      <span className="radio__dot"/>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} disabled={disabled} style={{ display: 'none' }}/>
      {children && <span>{children}</span>}
    </label>
  );
}

function Switch({ checked, onChange, children, disabled }) {
  return (
    <label className={cn('switch', checked && 'is-on')} style={disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}>
      <span className="switch__track"><span className="switch__thumb"/></span>
      <input type="checkbox" checked={checked} onChange={e => onChange?.(e.target.checked)} disabled={disabled} style={{ display: 'none' }}/>
      {children && <span>{children}</span>}
    </label>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Badge / Tag
// ─────────────────────────────────────────────────────────────────────────
function Badge({ variant = 'default', dot = false, children, className }) {
  return (
    <span className={cn('badge', variant !== 'default' && `badge--${variant}`, className)}>
      {dot && <span className="badge__dot"/>}
      {children}
    </span>
  );
}

// status helpers
const STATUS = {
  ativa:        { variant: 'success', label: 'Ativa' },
  pendente:     { variant: 'warning', label: 'Pendente' },
  inativa:      { variant: 'default', label: 'Inativa' },
  'em-dia':     { variant: 'success', label: 'Em dia' },
  atraso:       { variant: 'danger',  label: 'Em atraso' },
  liquidado:    { variant: 'default', label: 'Liquidado' },
  'em-analise': { variant: 'info',    label: 'Em análise' },
};
function StatusBadge({ value }) {
  const cfg = STATUS[value] || { variant: 'default', label: value };
  return <Badge variant={cfg.variant} dot>{cfg.label}</Badge>;
}

// ─────────────────────────────────────────────────────────────────────────
// Avatar
// ─────────────────────────────────────────────────────────────────────────
const AVATAR_COLORS = [
  ['oklch(0.93 0.04 250)', 'oklch(0.34 0.08 250)'],
  ['oklch(0.93 0.04 160)', 'oklch(0.34 0.08 160)'],
  ['oklch(0.93 0.04 75)',  'oklch(0.4 0.1 75)'],
  ['oklch(0.93 0.04 25)',  'oklch(0.4 0.1 25)'],
  ['oklch(0.93 0.04 305)', 'oklch(0.34 0.08 305)'],
];
function hashIdx(s, n) { let h = 0; for (const c of s||'') h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) % n; }

function Avatar({ name = '', size = 'md', src }) {
  const [bg, fg] = AVATAR_COLORS[hashIdx(name, AVATAR_COLORS.length)];
  return (
    <span className={cn('avatar', size !== 'md' && `avatar--${size}`)} style={src ? {} : { background: bg, color: fg }}>
      {src ? <img src={src} alt={name} style={{ width: '100%', height: '100%', borderRadius: '50%' }}/> : initials(name)}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Tooltip
// ─────────────────────────────────────────────────────────────────────────
function Tooltip({ label, children }) {
  return (
    <span className="tt-wrap">
      {children}
      <span className="tt">{label}</span>
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Alert
// ─────────────────────────────────────────────────────────────────────────
function Alert({ variant = 'info', title, children, onClose }) {
  const icons = { info: I.info, success: I.ok, warning: I.alert, danger: I.err };
  const Ico = icons[variant];
  return (
    <div className={cn('alert', `alert--${variant}`)}>
      <span className="alert__icon"><Ico size={16}/></span>
      <div className="alert__body">
        {title && <div className="alert__title">{title}</div>}
        <div className="alert__msg">{children}</div>
      </div>
      {onClose && <button className="btn btn--ghost btn--icon btn--sm" onClick={onClose}><I.x size={14}/></button>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Hook: useClickOutside
// ─────────────────────────────────────────────────────────────────────────
function useClickOutside(ref, handler) {
  useEffect(() => {
    const fn = (e) => {
      if (ref.current && !ref.current.contains(e.target)) handler();
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, [ref, handler]);
}

// ─────────────────────────────────────────────────────────────────────────
// Modal
// ─────────────────────────────────────────────────────────────────────────
function Modal({ open, onClose, title, description, children, footer, size = 'md' }) {
  useEffect(() => {
    if (!open) return;
    const fn = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [open, onClose]);
  if (!open) return null;
  const maxW = { sm: 360, md: 480, lg: 640, xl: 800 }[size];
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: maxW }} onClick={e => e.stopPropagation()}>
        {(title || description) && (
          <div className="modal__head">
            {title && <h3 className="modal__title">{title}</h3>}
            {description && <p className="modal__sub">{description}</p>}
          </div>
        )}
        <div className="modal__body">{children}</div>
        {footer && <div className="modal__foot">{footer}</div>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Dropdown (menu)
// ─────────────────────────────────────────────────────────────────────────
function Dropdown({ trigger, children, align = 'start' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));
  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <span onClick={() => setOpen(o => !o)}>{trigger}</span>
      {open && (
        <div className="menu" style={{
          position: 'absolute',
          top: 'calc(100% + 4px)',
          [align === 'end' ? 'right' : 'left']: 0,
          zIndex: 50
        }}>
          <DropdownCtx.Provider value={{ close: () => setOpen(false) }}>
            {children}
          </DropdownCtx.Provider>
        </div>
      )}
    </div>
  );
}
const DropdownCtx = createContext({ close: () => {} });

function MenuItem({ icon, shortcut, onSelect, danger, children }) {
  const { close } = useContext(DropdownCtx);
  return (
    <button type="button" className={cn('menu__item', danger && 'menu__item--danger')}
            onClick={() => { onSelect?.(); close(); }}>
      {icon}
      <span>{children}</span>
      {shortcut && <span className="menu__shortcut">{shortcut}</span>}
    </button>
  );
}
function MenuLabel({ children }) { return <div className="menu__label">{children}</div>; }
function MenuSeparator() { return <div className="menu__sep"/>; }

// ─────────────────────────────────────────────────────────────────────────
// Tabs
// ─────────────────────────────────────────────────────────────────────────
function Tabs({ value, onChange, items }) {
  return (
    <div className="tabs">
      {items.map(it => (
        <button
          key={it.value}
          className={cn('tab', value === it.value && 'is-active')}
          onClick={() => onChange?.(it.value)}
        >
          {it.label}
          {it.count != null && <span className="tab__count">{it.count}</span>}
        </button>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Breadcrumbs
// ─────────────────────────────────────────────────────────────────────────
function Crumbs({ items }) {
  return (
    <nav className="crumbs">
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="crumbs__sep"><I.chevRight size={12}/></span>}
          {it.href ? <a>{it.label}</a> : <span>{it.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Pagination
// ─────────────────────────────────────────────────────────────────────────
function Pagination({ page, total, onChange }) {
  const pages = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= page - 1 && i <= page + 1)) pages.push(i);
    else if (i === page - 2 || i === page + 2) pages.push('…');
  }
  // dedupe consecutive '…'
  const clean = pages.filter((p, i) => !(p === '…' && pages[i - 1] === '…'));
  return (
    <div className="pager">
      <button className="pager__btn" disabled={page <= 1} onClick={() => onChange(1)}><I.chevsLeft size={14}/></button>
      <button className="pager__btn" disabled={page <= 1} onClick={() => onChange(page - 1)}><I.chevLeft size={14}/></button>
      {clean.map((p, i) => p === '…'
        ? <span className="pager__sep" key={`s${i}`}>…</span>
        : <button key={p} className={cn('pager__btn', p === page && 'is-active')} onClick={() => onChange(p)}>{p}</button>)}
      <button className="pager__btn" disabled={page >= total} onClick={() => onChange(page + 1)}><I.chevRight size={14}/></button>
      <button className="pager__btn" disabled={page >= total} onClick={() => onChange(total)}><I.chevsRight size={14}/></button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Toast
// ─────────────────────────────────────────────────────────────────────────
function Toast({ variant = 'success', title, message }) {
  const icons = { success: I.ok, info: I.info, warning: I.alert, danger: I.err };
  const colors = { success: 'var(--success)', info: 'var(--info)', warning: 'var(--warning)', danger: 'var(--danger)' };
  const Ico = icons[variant];
  return (
    <div className="toast">
      <span className="toast__icon" style={{ color: colors[variant] }}><Ico size={18}/></span>
      <div style={{ flex: 1 }}>
        <div className="toast__title">{title}</div>
        {message && <div className="toast__msg">{message}</div>}
      </div>
    </div>
  );
}

// Export
Object.assign(window, {
  Button, Spinner,
  Field, Input, InputGroup, Textarea, Select,
  Checkbox, Radio, Switch,
  Badge, StatusBadge, Avatar,
  Tooltip, Alert,
  Modal,
  Dropdown, MenuItem, MenuLabel, MenuSeparator,
  Tabs, Crumbs, Pagination,
  Toast,
  useClickOutside,
});
