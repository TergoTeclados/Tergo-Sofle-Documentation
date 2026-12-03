export const NO_INDEX_ROUTE_PREFIXES = [
  '/docs/CUIDADOS_E_RESOLUCAO/problemas_e_solucoes',
  '/docs/category/problemas-de-hardware',
  '/docs/category/problemas-de-software',
  '/docs/CUIDADOS_E_RESOLUCAO/manutencao/AJUSTAR_ENCAIXE_PLACA_CONTROLADORA',
  '/docs/CUIDADOS_E_RESOLUCAO/manutencao/IMA_DESCOLADO',
  '/docs/guias/extras/ONDE_OBTER_ACESSORIOS_DESCONTINUADOS',
] as const;

export const SITEMAP_IGNORE_PATTERNS = [
  '/docs/CUIDADOS_E_RESOLUCAO/problemas_e_solucoes',
  '/docs/CUIDADOS_E_RESOLUCAO/problemas_e_solucoes/**',
  '/docs/category/problemas-de-hardware',
  '/docs/category/problemas-de-software',
  '/docs/CUIDADOS_E_RESOLUCAO/manutencao/AJUSTAR_ENCAIXE_PLACA_CONTROLADORA',
  '/docs/CUIDADOS_E_RESOLUCAO/manutencao/IMA_DESCOLADO',
  '/docs/guias/extras/ONDE_OBTER_ACESSORIOS_DESCONTINUADOS',
];

export function shouldNoIndexPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return NO_INDEX_ROUTE_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`),
  );
}
