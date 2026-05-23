// src/data.js — mock data para popular as demos
// Em produção: vem de entities/*/api/ e features/*/services/

window.MOCK = {
  empresas: [
    { id: 'EMP-1042', name: 'Agropecuária Vale Verde LTDA',     cnpj: '12.345.678/0001-90', city: 'Ribeirão Preto', uf: 'SP', segment: 'Pecuária',    status: 'ativa',     contracts: 12, ar: 1_840_500.00, since: '2018-03-12' },
    { id: 'EMP-1057', name: 'Fazendas Reunidas do Sul S.A.',     cnpj: '98.765.432/0001-21', city: 'Passo Fundo',    uf: 'RS', segment: 'Grãos',       status: 'ativa',     contracts: 8,  ar: 2_340_900.00, since: '2016-08-04' },
    { id: 'EMP-1063', name: 'Imobiliária Campos Gerais',         cnpj: '45.123.876/0001-55', city: 'Curitiba',       uf: 'PR', segment: 'Imobiliário', status: 'pendente',  contracts: 3,  ar:   180_220.50, since: '2022-01-20' },
    { id: 'EMP-1071', name: 'Cerrado Investimentos Rurais',      cnpj: '32.654.987/0001-12', city: 'Goiânia',        uf: 'GO', segment: 'Crédito',     status: 'ativa',     contracts: 21, ar: 5_678_120.75, since: '2014-11-30' },
    { id: 'EMP-1082', name: 'Sítio Boa Vista Empreendimentos',   cnpj: '11.222.333/0001-44', city: 'Uberaba',        uf: 'MG', segment: 'Pecuária',    status: 'inativa',   contracts: 0,  ar:         0.00, since: '2020-06-17' },
    { id: 'EMP-1095', name: 'Norte Agro Indústria e Comércio',   cnpj: '54.321.000/0001-77', city: 'Sinop',          uf: 'MT', segment: 'Grãos',       status: 'ativa',     contracts: 17, ar: 3_120_445.10, since: '2017-04-22' },
    { id: 'EMP-1102', name: 'Vinhedos Serra Gaúcha LTDA',        cnpj: '67.890.123/0001-33', city: 'Bento Gonçalves',uf: 'RS', segment: 'Frutas',      status: 'ativa',     contracts: 6,  ar:   780_650.00, since: '2019-09-08' },
    { id: 'EMP-1118', name: 'Pantanal Pecuária Sustentável',     cnpj: '24.681.357/0001-88', city: 'Cuiabá',         uf: 'MT', segment: 'Pecuária',    status: 'pendente',  contracts: 4,  ar:   420_300.00, since: '2021-02-14' },
    { id: 'EMP-1124', name: 'Café do Sul de Minas Cooperativa',  cnpj: '13.579.246/0001-66', city: 'Varginha',       uf: 'MG', segment: 'Café',        status: 'ativa',     contracts: 14, ar: 2_980_120.40, since: '2015-07-03' },
    { id: 'EMP-1131', name: 'Reserva Atlântica Imóveis Rurais',  cnpj: '86.420.975/0001-22', city: 'Joinville',      uf: 'SC', segment: 'Imobiliário', status: 'ativa',     contracts: 9,  ar: 1_240_800.00, since: '2018-12-01' },
  ],

  pessoas: [
    { id: 'P-2041', name: 'Helena Marques Carvalho',  role: 'Sócia administradora', email: 'helena@valeverde.com.br',    phone: '(16) 99812-3344', city: 'Ribeirão Preto', uf: 'SP', empresa: 'Agropecuária Vale Verde LTDA', status: 'ativa' },
    { id: 'P-2057', name: 'Ricardo Pessoa de Lima',   role: 'Diretor financeiro',   email: 'ricardo.lima@reunidas.com',  phone: '(54) 99654-7788', city: 'Passo Fundo',    uf: 'RS', empresa: 'Fazendas Reunidas do Sul S.A.', status: 'ativa' },
    { id: 'P-2063', name: 'Bianca Souza Andrade',      role: 'Corretora',            email: 'bianca@camposgerais.imb',     phone: '(41) 99211-4422', city: 'Curitiba',       uf: 'PR', empresa: 'Imobiliária Campos Gerais',     status: 'pendente' },
    { id: 'P-2071', name: 'Felipe Antunes Magalhães',  role: 'Gerente de crédito',   email: 'felipe@cerradoinv.com',      phone: '(62) 99378-9911', city: 'Goiânia',        uf: 'GO', empresa: 'Cerrado Investimentos Rurais',  status: 'ativa' },
    { id: 'P-2082', name: 'Tereza da Silva Monteiro',  role: 'Proprietária',         email: 'tereza.monteiro@sitio.bv',   phone: '(34) 99102-3355', city: 'Uberaba',        uf: 'MG', empresa: 'Sítio Boa Vista',               status: 'inativa' },
    { id: 'P-2095', name: 'Augusto Ribeiro Nunes',     role: 'CEO',                  email: 'augusto@norteagro.com.br',    phone: '(66) 99812-1100', city: 'Sinop',          uf: 'MT', empresa: 'Norte Agro Indústria',          status: 'ativa' },
    { id: 'P-2102', name: 'Carolina Fontoura Bertoldi',role: 'Diretora comercial',   email: 'carolina@vinhedos-sg.com',    phone: '(54) 99500-6677', city: 'Bento Gonçalves',uf: 'RS', empresa: 'Vinhedos Serra Gaúcha LTDA',    status: 'ativa' },
    { id: 'P-2118', name: 'Marcelo Cardoso de Paula',  role: 'Pecuarista',           email: 'marcelo@pantanal-pec.com',   phone: '(65) 99888-2233', city: 'Cuiabá',         uf: 'MT', empresa: 'Pantanal Pecuária Sustentável', status: 'pendente' },
  ],

  contratos: [
    { id: 'CT-90412', empresa: 'Agropecuária Vale Verde LTDA',     type: 'Financiamento rural',     value: 1_200_000, parcelas: '12/36', start: '2024-03-04', end: '2027-03-04', status: 'em-dia',     respo: 'Helena Marques' },
    { id: 'CT-90437', empresa: 'Fazendas Reunidas do Sul S.A.',    type: 'Capital de giro',         value:   850_000, parcelas: '08/24', start: '2024-06-12', end: '2026-06-12', status: 'em-dia',     respo: 'Ricardo Lima' },
    { id: 'CT-90455', empresa: 'Imobiliária Campos Gerais',        type: 'Empréstimo imobiliário',  value:   320_000, parcelas: '04/60', start: '2025-01-20', end: '2030-01-20', status: 'atraso',     respo: 'Bianca Souza' },
    { id: 'CT-90478', empresa: 'Cerrado Investimentos Rurais',     type: 'Pronaf - custeio',        value: 2_400_000, parcelas: '02/06', start: '2025-08-01', end: '2026-08-01', status: 'em-dia',     respo: 'Felipe Antunes' },
    { id: 'CT-90490', empresa: 'Norte Agro Indústria e Comércio',  type: 'CRA - safra',             value: 5_100_000, parcelas: '01/02', start: '2025-09-15', end: '2026-09-15', status: 'em-dia',     respo: 'Augusto Ribeiro' },
    { id: 'CT-90512', empresa: 'Vinhedos Serra Gaúcha LTDA',       type: 'Capital de giro',         value:   480_000, parcelas: '18/24', start: '2023-05-10', end: '2025-05-10', status: 'liquidado',  respo: 'Carolina Fontoura' },
    { id: 'CT-90534', empresa: 'Pantanal Pecuária Sustentável',    type: 'Financiamento rural',     value:   720_000, parcelas: '03/48', start: '2025-02-14', end: '2029-02-14', status: 'em-analise', respo: 'Marcelo Cardoso' },
    { id: 'CT-90557', empresa: 'Café do Sul de Minas Cooperativa', type: 'Pronaf - investimento',   value: 1_650_000, parcelas: '14/36', start: '2023-12-05', end: '2026-12-05', status: 'em-dia',     respo: 'Helena Marques' },
  ],
};

window.fmtBRL = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
window.fmtDate = (iso) => {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
};
window.initials = (name) => name.split(' ').filter(Boolean).slice(0, 2).map(s => s[0]).join('').toUpperCase();
