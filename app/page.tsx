const CHECKOUT_BASIC = "https://pay.kiwify.com.br/xxYdiFl";
const CHECKOUT_PREMIUM = "https://pay.kiwify.com.br/fSlzdMA";

const featuredFiles = [
  "bHF6yzd.png",
  "A4E92gx.png",
  "OZCOxFS.png",
  "WFOjXH8.png",
  "ZSSGBRP.png",
  "Y5BZZw6.png",
  "azaB4X7.png",
  "d4GY0aE.png",
  "kgSnviN.png",
  "7lWCXjj.png",
];

const catalogFiles = `
Eacmieo.png eLVjBLE.png rQ9Q4nM.png H3UBALh.png 2cc50Tx.png Vsyn5qV.png VzaT5Nc.png YCHBuyA.png vX5jz16.png tV1orY0.png
N66iL5z.png COVZNpQ.png VtbQa2g.png qaLMzbw.png h8d7G2Z.png L5NyB2l.png kJwq37D.png 9GcpuIb.png jDZlnF1.png C75nvSQ.png
RpMDX3K.png TgHCWvA.png IMKIhnH.png pI8DzUR.png DMEAQuK.png EPFfylZ.jpeg Dwuk52Y.png ieLLWPN.png Hk2QuJA.png m8QjS1M.png
EvMQBXe.png IWIxQUx.png kSuzwdm.png BfVRRA5.png mDEmG7y.png hzVnA77.jpeg uWyNqF5.png i8EY5Jr.jpeg MUEaMLQ.png llGAOUQ.png
3gYdIG6.png OB3RnMf.jpeg utpIpFT.png 9A6AQE9.png abnK1wP.jpeg Izf0XrQ.jpeg 5P0BKDu.png S8pHRLt.png tyu982k.png neb0HR2.png
Sn1W2ly.png G3orDSF.png 74nr3zR.png ATO0DgA.png TaekB3E.png DlFB6hP.png Ys2RpCO.png RIyycr2.png 6KfvfBy.png ihwIc3b.png
QejizHl.png 7t8c9J7.png FzL0EEH.jpeg XDSxqE0.jpeg 7KH9dRt.png PcImiLV.png hDif1j5.png GHlK9j1.png uRhwLlA.png E555V3b.png
XLXJqod.png uEmri7u.jpeg K5z3Iz6.png fcUwvbB.jpeg ZaRBC61.png QvXfcS9.png KgOeAvd.jpeg CmVvHSo.jpeg 8fD6hhs.jpeg N4ypWm9.jpeg
F3eth5O.jpeg gaMfMLy.jpeg fcUwvbB.jpeg
`
  .trim()
  .split(/\s+/);

const allFiles = [...featuredFiles, ...catalogFiles];

function posterUrl(file: string) {
  const dot = file.lastIndexOf(".");
  return `/posters/${file.slice(0, dot)}m${file.slice(dot)}`;
}

function Brand() {
  return (
    <span className="brand" aria-label="Doramax HD">
      <span className="brand-mark">D</span>
      <span className="brand-dora">Dora</span>
      <span className="brand-max">maxhd</span>
    </span>
  );
}

function TrustItem({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <span className="trust-item">
      <span aria-hidden="true">{icon}</span>
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#inicio" className="logo-link" aria-label="Doramax HD — início">
          <Brand />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#catalogo">Catálogo</a>
          <a href="#vantagens">Vantagens</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#planos">Planos</a>
          <a href="#faq">Dúvidas</a>
        </nav>
        <a className="header-cta" href={CHECKOUT_PREMIUM} target="_blank" rel="noreferrer">
          Quero assistir
        </a>
      </header>
      <a className="mobile-cta" href={CHECKOUT_PREMIUM} target="_blank" rel="noreferrer">
        Quero acesso completo <span>R$ 19,90</span>
      </a>

      <section className="hero" id="inicio">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-content">
          <p className="eyebrow"><span /> Acesso imediato e vitalício</p>
          <h1>
            O universo dos doramas em Full HD, sem limites e sem <em>mensalidade.</em>
          </h1>
          <p className="hero-copy">
            Mais de 1.500 séries, lançamentos e clássicos para maratonar quando quiser — sem anúncios e com atualizações constantes.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={CHECKOUT_PREMIUM} target="_blank" rel="noreferrer">
              Começar minha maratona <span>→</span>
            </a>
            <a className="button button-ghost" href="#catalogo">Ver catálogo</a>
          </div>
          <div className="mini-proof">
            <span className="avatars" aria-hidden="true"><b>J</b><b>M</b><b>A</b></span>
            <span><strong>+10 mil dorameiros</strong><small>já escolheram a DoramaxHD</small></span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Prévia da plataforma DoramaxHD">
          <div className="device-glow" />
          <div className="device">
            <div className="device-top">
              <Brand />
              <span className="device-search">⌕ Buscar</span>
              <span className="device-avatar">R</span>
            </div>
            <div className="device-feature" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,6,12,.95), rgba(8,6,12,.2)), url(${posterUrl(featuredFiles[0])})` }}>
              <span className="tag">EM ALTA</span>
              <strong>Uma história para<br />não esquecer</strong>
              <small>Romance • Drama • 16 episódios</small>
              <span className="device-play">▶ Assistir agora</span>
            </div>
            <div className="device-row">
              {featuredFiles.slice(1, 7).map((file, index) => (
                <img key={file} src={posterUrl(file)} alt={`Dorama em destaque ${index + 1}`} />
              ))}
            </div>
          </div>
          <div className="floating-card floating-card-one"><span>♥</span><b>Sem anúncios</b></div>
          <div className="floating-card floating-card-two"><span>4K</span><b>Full HD</b></div>
        </div>
      </section>

      <div className="trust-bar" aria-label="Benefícios do acesso">
        <TrustItem icon="⚡">Acesso imediato</TrustItem>
        <TrustItem icon="◆">Pagamento seguro</TrustItem>
        <TrustItem icon="∞">Sem mensalidade</TrustItem>
        <TrustItem icon="✦">Atualizações constantes</TrustItem>
      </div>

      <section className="catalog-section section" id="catalogo">
        <div className="section-heading">
          <p className="section-kicker">Catálogo que não para de crescer</p>
          <h2>Um universo de histórias<br />para você <span>maratonar</span></h2>
          <p>Romances, dramas, comédias e lançamentos reunidos em um só lugar.</p>
        </div>
        <div className="filter-chips" aria-label="Categorias do catálogo">
          <span className="active">Todos</span><span>Romance</span><span>Comédia</span><span>Drama</span><span>Ação</span><span>Fantasia</span>
        </div>
        <div className="featured-grid">
          {featuredFiles.map((file, index) => (
            <article className="poster-card" key={file}>
              <img src={posterUrl(file)} alt={`Capa de dorama disponível ${index + 1}`} loading={index > 4 ? "lazy" : "eager"} />
              <span className={index < 3 ? "poster-badge pink" : "poster-badge"}>{index < 3 ? "NOVO" : "FULL HD"}</span>
              <span className="poster-overlay"><b>Disponível agora</b><small>Romance • Drama</small></span>
            </article>
          ))}
        </div>
        <details className="full-catalog">
          <summary>Ver todas as {allFiles.length} capas disponíveis <span>↓</span></summary>
          <div className="full-grid">
            {allFiles.map((file, index) => (
              <img key={`${file}-${index}`} src={posterUrl(file)} alt={`Capa do catálogo DoramaxHD ${index + 1}`} loading="lazy" />
            ))}
          </div>
        </details>
        <a className="button button-primary catalog-cta" href={CHECKOUT_PREMIUM} target="_blank" rel="noreferrer">
          Quero acesso ao catálogo completo <span>→</span>
        </a>
      </section>

      <section className="benefits-section section" id="vantagens">
        <div className="section-heading">
          <p className="section-kicker">Tudo do seu jeito</p>
          <h2>Feito para quem quer<br />assistir <span>sem interrupções</span></h2>
          <p>Uma experiência simples, rápida e completa do primeiro play até o último episódio.</p>
        </div>
        <div className="benefit-grid">
          {[
            ["4K", "Full HD de verdade", "Imagem nítida e reprodução fluida para aproveitar cada detalhe."],
            ["▰", "Zero anúncios", "Nada de propagandas no meio da cena que você estava esperando."],
            ["↗", "Acesso vitalício", "Pagamento único para assistir sempre, sem renovação automática."],
            ["⚡", "Acesso imediato", "Seus dados de acesso chegam assim que o pagamento é aprovado."],
            ["♡", "Favoritos e histórico", "Continue exatamente de onde parou e salve suas próximas maratonas."],
            ["CC", "Legendas revisadas", "Conteúdo legendado em português para uma experiência confortável."],
            ["✦", "Novidades frequentes", "Novos títulos e lançamentos adicionados continuamente ao catálogo."],
            ["◌", "Assista onde quiser", "Compatível com celular, tablet, computador e Smart TV."],
          ].map(([icon, title, copy]) => (
            <article className="benefit-card" key={title}>
              <span className="benefit-icon">{icon}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="steps-section section" id="como-funciona">
        <div className="section-heading compact">
          <p className="section-kicker">Fácil do começo ao play</p>
          <h2>Comece a assistir<br />em <span>3 passos simples</span></h2>
        </div>
        <div className="steps-grid">
          {[
            ["01", "Escolha seu plano", "Selecione o acesso que combina com o tamanho da sua maratona."],
            ["02", "Faça o pagamento", "Finalize com segurança via Pix ou cartão em poucos instantes."],
            ["03", "Dê o primeiro play", "Receba seu acesso e comece a assistir imediatamente."],
          ].map(([number, title, copy], index) => (
            <article className="step-card" key={number}>
              <span className="step-number">{number}</span>
              <span className="step-icon" aria-hidden="true">{index === 0 ? "♕" : index === 1 ? "▣" : "▶"}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              {index < 2 && <span className="step-line" aria-hidden="true" />}
            </article>
          ))}
        </div>
      </section>

      <section className="compare-section section">
        <div className="section-heading">
          <p className="section-kicker">Compare e decida</p>
          <h2>Por que a <span>DoramaxHD</span><br />ganha de qualquer streaming tradicional</h2>
          <p>Mais liberdade para assistir e menos cobranças para você se preocupar.</p>
        </div>
        <div className="compare-table" role="table" aria-label="Comparação de serviços">
          <div className="compare-row compare-head" role="row">
            <span>Benefício</span><span>Streaming comum</span><span>DoramaxHD <b>melhor escolha</b></span>
          </div>
          {[
            ["Pagamento", "Mensal e recorrente", "Único e vitalício"],
            ["Anúncios", "Presentes em vários planos", "Sem anúncios"],
            ["Catálogo", "Conteúdo generalista", "Focado em doramas"],
            ["Lançamentos", "Disponibilidade limitada", "Atualizações frequentes"],
            ["Cancelamento", "Precisa cancelar assinatura", "Nunca será necessário"],
            ["Acesso", "Enquanto estiver pagando", "Para sempre"],
          ].map(([label, common, ours]) => (
            <div className="compare-row" role="row" key={label}>
              <span role="cell">{label}</span><span role="cell"><i>×</i>{common}</span><span role="cell"><i>✓</i>{ours}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pricing-section section" id="planos">
        <div className="section-heading">
          <p className="section-kicker">Pagamento único. Diversão sem fim.</p>
          <h2>Escolha e nunca mais<br />pague <span>mensalidade</span></h2>
          <p>Dois acessos vitalícios, sem renovação e sem cobranças escondidas.</p>
        </div>
        <div className="pricing-grid">
          <article className="price-card basic">
            <p className="plan-label">Para começar</p>
            <h3>Plano Básico</h3>
            <p className="plan-copy">Uma seleção especial para sua primeira maratona.</p>
            <div className="price"><small>R$</small><strong>10</strong><sup>,00</sup></div>
            <span className="price-note">pagamento único</span>
            <ul>
              <li>✓ Catálogo com 300 doramas</li>
              <li>✓ Qualidade Full HD</li>
              <li>✓ Sem anúncios</li>
              <li>✓ Acesso vitalício</li>
              <li>✓ Atualizações constantes</li>
            </ul>
            <a className="button plan-button dark" href={CHECKOUT_BASIC} target="_blank" rel="noreferrer">Quero o plano básico</a>
          </article>

          <article className="price-card premium">
            <span className="most-popular">Mais escolhido</span>
            <p className="plan-label">Experiência completa</p>
            <h3>Plano Premium</h3>
            <p className="plan-copy">Todos os doramas, lançamentos e vantagens liberados.</p>
            <div className="old-price">de R$ 29,90 por</div>
            <div className="price"><small>R$</small><strong>19</strong><sup>,90</sup></div>
            <span className="price-note">pagamento único</span>
            <ul>
              <li>✓ Catálogo completo com +1.500 doramas</li>
              <li>✓ Todos os lançamentos</li>
              <li>✓ Qualidade Full HD</li>
              <li>✓ Sem anúncios</li>
              <li>✓ Acesso vitalício</li>
              <li>✓ Suporte prioritário</li>
            </ul>
            <a className="button plan-button pink" href={CHECKOUT_PREMIUM} target="_blank" rel="noreferrer">Quero acesso completo <span>→</span></a>
            <p className="secure-note">◆ Compra processada em ambiente seguro</p>
          </article>
        </div>
        <div className="payment-strip"><span>PIX</span><span>VISA</span><span>Mastercard</span><span>Compra segura</span></div>
      </section>

      <section className="social-section section">
        <div className="section-heading">
          <p className="section-kicker">Quem assiste, recomenda</p>
          <h2>+10 mil pessoas já<br />maratonam <span>com a gente</span></h2>
          <p>A comunidade DoramaxHD cresce todos os dias — episódio por episódio.</p>
        </div>
        <div className="stats-grid">
          <div><strong>4.369</strong><span>avaliações verificadas</span></div>
          <div><strong>639+</strong><span>novas maratonas no mês</span></div>
          <div><strong>2,1 mi</strong><span>episódios assistidos</span></div>
          <div><strong>42,5%</strong><span>assistem todos os dias</span></div>
        </div>
        <div className="testimonials-grid">
          {[
            ["M", "Mariana S.", "Finalmente encontrei um catálogo só com o que eu gosto. O acesso chegou rápido e já comecei no mesmo dia."],
            ["L", "Letícia A.", "A qualidade me surpreendeu e não ter anúncio no meio dos episódios faz muita diferença."],
            ["C", "Camila R.", "Paguei uma vez e pronto. Uso no celular e na TV, sem ficar lembrando de assinatura todo mês."],
            ["T", "Thais M.", "Já achei doramas que eu procurava há meses. A lista de novidades está sempre crescendo."],
            ["J", "Juliana P.", "O plano completo vale muito a pena. Minha mãe e eu já montamos uma lista enorme para assistir."],
            ["A", "Amanda C.", "Simples de entrar, fácil de usar e o suporte respondeu rapidinho quando precisei."],
          ].map(([initial, name, quote], index) => (
            <blockquote key={name}>
              <div className="stars">★★★★★ <span>verificado</span></div>
              <p>“{quote}”</p>
              <footer><span className={index % 2 ? "avatar gold" : "avatar"}>{initial}</span><b>{name}</b><small>Cliente DoramaxHD</small></footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="guarantee-section section">
        <div className="guarantee-card">
          <div className="guarantee-seal"><span>7</span><small>DIAS</small></div>
          <div>
            <p className="section-kicker">Você compra sem risco</p>
            <h2>Garantia incondicional de 7 dias</h2>
            <p>Entre, explore o catálogo e teste a experiência. Se não fizer sentido para você, basta solicitar o reembolso dentro do prazo.</p>
            <div className="guarantee-tags"><span>Sem burocracia</span><span>Compra protegida</span><span>Suporte disponível</span></div>
          </div>
        </div>
      </section>

      <section className="faq-section section" id="faq">
        <div className="section-heading">
          <p className="section-kicker">Tire suas dúvidas</p>
          <h2>Perguntas que<br />todo mundo <span>faz</span></h2>
          <p>As respostas mais importantes antes de começar sua próxima maratona.</p>
        </div>
        <div className="faq-list">
          {[
            ["Como vou receber meus dados de acesso?", "Assim que o pagamento for aprovado, as instruções de acesso serão enviadas para o e-mail informado na compra."],
            ["O acesso é realmente vitalício?", "Sim. Você paga uma única vez e não precisa renovar ou manter qualquer assinatura mensal."],
            ["Consigo assistir no celular e na Smart TV?", "Sim. A plataforma funciona no navegador do celular, tablet, computador e dispositivos compatíveis com Smart TV."],
            ["Existem anúncios durante os episódios?", "Não. A experiência foi pensada para você assistir sem interrupções publicitárias."],
            ["Os doramas são legendados em português?", "Sim. O catálogo é disponibilizado com legendas em português sempre que indicado na plataforma."],
            ["Novos títulos são adicionados?", "Sim. O catálogo recebe atualizações e novos lançamentos com frequência."],
            ["Quais são as formas de pagamento?", "O checkout aceita Pix e cartão, conforme as opções exibidas no momento da compra."],
            ["E se eu me arrepender da compra?", "Você conta com 7 dias de garantia para solicitar o reembolso dentro das condições informadas."],
          ].map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<span>+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final-section section">
        <div className="final-card">
          <p className="section-kicker">Sua próxima história favorita está aqui</p>
          <h2>Sua próxima maratona<br />começa <span>agora mesmo.</span></h2>
          <p>Acesse o catálogo completo, escolha seu primeiro dorama e dê o play.</p>
          <div className="final-badges"><span>⚡ Acesso imediato</span><span>∞ Sem mensalidade</span><span>◆ Compra segura</span></div>
          <div className="final-actions">
            <a className="button final-primary" href={CHECKOUT_PREMIUM} target="_blank" rel="noreferrer">Quero o catálogo completo <span>→</span></a>
            <a className="final-basic" href={CHECKOUT_BASIC} target="_blank" rel="noreferrer">ou começar por R$ 10,00</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand"><Brand /><p>Seu universo de doramas, sem limites e sem mensalidade.</p></div>
        <div><b>Navegue</b><a href="#catalogo">Catálogo</a><a href="#vantagens">Vantagens</a><a href="#planos">Planos</a></div>
        <div><b>Ajuda</b><a href="#faq">Perguntas frequentes</a><a href="#como-funciona">Como funciona</a></div>
        <div><b>Compra</b><a href={CHECKOUT_BASIC} target="_blank" rel="noreferrer">Plano Básico</a><a href={CHECKOUT_PREMIUM} target="_blank" rel="noreferrer">Plano Premium</a></div>
        <p className="copyright">© 2026 DoramaxHD. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
