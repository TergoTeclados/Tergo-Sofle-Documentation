import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useColorMode} from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {FirmwareVersionsInline} from '@site/src/components/FirmwareReleases';

import styles from './index.module.css';

type QuickLinkCard = {
  icon: string;
  title: string;
  description: string;
  to: string;
  cta: string;
  extra?: ReactNode;
};

const QUICK_LINKS: QuickLinkCard[] = [
  {
    icon: '🔌',
    title: 'Manual (Com fio)',
    description:
      'Conexão dos cabos, layout de teclas, camadas, telas OLED e personalização pelo Vial.',
    to: '/docs/MANUAL_TERGO_SOFLE',
    cta: 'Abrir manual com fio',
  },
  {
    icon: '📡',
    title: 'Manual (Sem fio / Wireless)',
    description:
      'Receptor, recarga e bateria, múltiplos dispositivos Bluetooth, camadas e ZMK Studio.',
    to: '/docs/MANUAL_TERGO_SOFLE_WIRELESS',
    cta: 'Abrir manual sem fio',
  },
  {
    icon: '🔄',
    title: 'Firmware e Atualizações',
    description:
      'Versão mais recente, novidades de cada lançamento e passo a passo para atualizar seu teclado.',
    to: '/docs/FIRMWARE',
    cta: 'Ver versões e atualizar',
    extra: <FirmwareVersionsInline />,
  },
  {
    icon: '🎛️',
    title: 'Softwares de Customização',
    description:
      'Acesso direto ao Vial (com fio) e ao ZMK Studio (sem fio) para ver ou mudar suas teclas.',
    to: '/docs/LINKS_SOFTWARES',
    cta: 'Ir para os softwares',
  },
  {
    icon: '🖐️',
    title: 'Como digitar com ergonomia',
    description:
      'Postura, posicionamento das metades, uso dos inclinadores e dicas para praticar a digitação.',
    to: '/docs/ergonomia/COMO_DIGITAR_COM_ERGONOMIA',
    cta: 'Ver guia de ergonomia',
  },
  {
    icon: '🚀',
    title: 'Recursos Avançados e Ergonomia',
    description:
      'Guia com técnicas como combos, tap-hold e ajustes nas camadas para evoluir sua digitação.',
    to: '/docs/ergonomia/MODIFICACOES_E_FUNCIONALIDADES_QUE_CONTRIBUEM_PARA_ERGONOMIA',
    cta: 'Ver guia avançado',
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const {colorMode} = useColorMode();
  const lightLogo = useBaseUrl('/logo/logo_black.png');
  const darkLogo = useBaseUrl('/logo/logo_white.png');

  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroInner}>
        <img
          src={colorMode === 'light' ? lightLogo : darkLogo}
          alt="Tergo Teclados Logo"
          className={styles.logo}
        />
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className={styles.primaryBtn} to="/docs/intro">
            👋 Primeira vez? Comece aqui!
          </Link>
          <a
            href="https://tecladoergonomico.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}>
            Voltar ao site oficial ↗
          </a>
        </div>
      </div>
    </header>
  );
}

function QuickAccessSection() {
  return (
    <section className={styles.quickAccess}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Acesso rápido
          </Heading>
          <div className="search-hint-bar" style={{marginTop: '0.5rem', marginBottom: 0}}>
            <span aria-hidden="true">🔍</span>
            <span>
              Use a busca no topo (<strong>Ctrl + K</strong>) para achar qualquer assunto.
            </span>
          </div>
        </div>

        <div className={styles.cardGrid}>
          {QUICK_LINKS.map((item) => (
            <Link key={item.to} to={item.to} className={styles.card}>
              <div className={styles.cardIcon} aria-hidden="true">
                {item.icon}
              </div>
              <div className={styles.cardBody}>
                <Heading as="h3" className={styles.cardTitle}>
                  {item.title}
                </Heading>
                <p className={styles.cardDescription}>{item.description}</p>
                {item.extra}
                <span className={styles.cardCta}>{item.cta} →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.extraLinks}>
          <span className={styles.extraLabel}>Também muito útil:</span>
          <Link to="/docs/CUIDADOS_E_RESOLUCAO/">
            Cuidados, manutenção e suporte
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/docs/guias/extras/">Mini guias extras</Link>
          <span aria-hidden="true">·</span>
          <a
            href="https://tecladoergonomico.com.br/suporte"
            target="_blank"
            rel="noopener noreferrer">
            Página de suporte ↗
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="https://tecladoergonomico.com.br/pos-venda/"
            target="_blank"
            rel="noopener noreferrer">
            Blog de pós-venda ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Documentação Tergo Sofle"
      description="Documentação oficial do teclado ergonômico Tergo Sofle (versões com fio e sem fio).">
      <HomepageHeader />
      <main>
        <QuickAccessSection />
      </main>
    </Layout>
  );
}
