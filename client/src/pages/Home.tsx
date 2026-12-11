import { useState } from "react";
import { ArrowDown, ArrowRight, CircleCheck, LockKeyhole, Menu, Minus, Plus, ShieldCheck, X } from "lucide-react";

const checkoutUrl = "https://pay.hotmart.com/C108901457R";

const benefits = [
  ["01", "Menos ruído mental", "Aprenda a tirar informação da cabeça e colocá-la em sistemas que você consegue consultar."],
  ["02", "Mais clareza para decidir", "Organize contexto, prioridades e alternativas antes de escolher — sem depender só da memória."],
  ["03", "Foco no que importa", "Reduza a disputa entre notificações, tarefas e ideias para proteger sua atenção."],
  ["04", "Tempo recuperado", "Crie estruturas simples para não recomeçar do zero toda vez que a vida fica complexa."],
  ["05", "Uma rotina mais leve", "Aplique princípios de organização em casa, no trabalho, nas relações e no seu calendário."],
];

const topics = [
  ["01", "Informação em excesso", "Por que a mente trava quando tudo parece urgente — e como começar a reduzir o volume."],
  ["02", "Casa e mundo social", "Como ambientes, relações e compromissos podem apoiar — em vez de consumir — sua energia."],
  ["03", "Tempo e decisões", "Ferramentas mentais para planejar melhor, comparar opções e agir com mais intenção."],
  ["04", "Negócios e futuro", "O que muda quando sistemas externos passam a trabalhar a favor da sua memória."],
];

const faqs = [
  ["Para quem é este ebook?", "Para quem sente que recebe, guarda e decide coisas demais todos os dias — profissionais, estudantes, empreendedores, pais e qualquer pessoa buscando mais clareza."],
  ["Preciso ser uma pessoa desorganizada?", "Não. O ebook também é útil para quem já tem métodos, mas sente que eles não acompanham o volume de informação e responsabilidades da vida atual."],
  ["Em qual formato vou receber?", "Confira os detalhes do formato e da entrega diretamente na página oficial de pagamento antes de concluir a compra."],
  ["O conteúdo é prático ou teórico?", "A proposta combina ideias sobre memória, atenção e tomada de decisão com aplicações para casa, tempo, trabalho e vida social."],
  ["Como funciona a garantia?", "Antes de concluir a compra, confira na página oficial as condições e o prazo de garantia informados para esta oferta."],
];

function scrollToCheckout() {
  const target = document.getElementById("checkout");
  if (target) {
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
  }
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Mente Organizada, início"><span className="wordmark-mark">MO</span><span>Mente<br />Organizada</span></a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Navegação principal">
          <a href="#beneficios" onClick={() => setMenuOpen(false)}>Benefícios</a>
          <a href="#conteudo" onClick={() => setMenuOpen(false)}>O conteúdo</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>Dúvidas</a>
          <a className="nav-cta" href={checkoutUrl} onClick={(e) => { e.preventDefault(); scrollToCheckout(); setMenuOpen(false); }}>Quero começar <ArrowRight size={15} /></a>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <main id="top">
        <section className="hero section-dark">
          <div className="hero-noise" />
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> UM GUIA PARA A VIDA COM MAIS CLAREZA</p>
            <h1>Quando tudo<br /><em>pede atenção,</em><br />escolha o essencial.</h1>
            <p className="hero-lead">Uma leitura para organizar informação, proteger sua atenção e tomar decisões melhores em uma era de sobrecarga.</p>
            <div className="hero-actions"><a className="button button-bronze" href={checkoutUrl} onClick={(e) => { e.preventDefault(); scrollToCheckout(); }}>Quero pensar com clareza <ArrowRight size={17} /></a><a className="text-link light-link" href="#manifesto">Entenda a ideia <ArrowDown size={15} /></a></div>
            <div className="hero-proof"><span><CircleCheck size={16} /> Leitura prática</span><span><CircleCheck size={16} /> Confira a entrega no checkout</span></div>
          </div>
          <div className="hero-art" aria-label="Capa do ebook Mente Organizada">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="cover-shadow" /><img src="/mente-organizada-capa.png" alt="Capa do ebook Mente Organizada" />
            <div className="art-caption"><span>01</span><span>clareza é uma prática</span></div>
          </div>
        </section>

        <section className="manifesto section-cream" id="manifesto">
          <div className="section-label">A pergunta por trás de tudo</div>
          <div className="manifesto-grid"><h2>O problema não é você.<br /><em>É o excesso.</em></h2><div className="manifesto-copy"><p>Vivemos cercados por mensagens, escolhas, abas abertas, compromissos e informações que competem pelo mesmo espaço limitado: a nossa atenção.</p><p>Uma mente organizada não é uma mente que lembra de tudo. É uma mente que sabe <strong>onde colocar cada coisa</strong> — para voltar a pensar no que realmente importa.</p><a className="text-link dark-link" href="#mecanismo">Conheça o mecanismo <ArrowRight size={15} /></a></div></div>
        </section>

        <section className="benefits section-cream" id="beneficios"><div className="section-intro"><div className="section-label">O que muda na prática</div><h2>Clareza não é fazer mais.<br /><em>É carregar menos.</em></h2></div><div className="benefit-list">{benefits.map(([num, title, text]) => <article className="benefit-row" key={num}><span className="item-number">{num}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight /></article>)}</div></section>

        <section className="mechanism section-dark" id="mecanismo"><div className="mechanism-visual"><div className="signal signal-a">ideias</div><div className="signal signal-b">decisões</div><div className="signal signal-c">tarefas</div><div className="core"><span>mente</span><strong>livre</strong></div></div><div className="mechanism-copy"><div className="section-label gold-label">O mecanismo</div><h2>Não confie tudo<br />à sua memória.</h2><p>Ao longo da história, criamos calendários, listas, arquivos e bibliotecas para ampliar o que o cérebro consegue fazer. O próximo passo é usar esses sistemas com intenção.</p><p>O ebook mostra como externalizar informação e construir uma organização que reduza o ruído — sem transformar sua vida em uma planilha.</p><a className="button button-outline" href={checkoutUrl} onClick={(e) => { e.preventDefault(); scrollToCheckout(); }}>Quero conhecer o método <ArrowRight size={17} /></a></div></section>

        <section className="contents section-cream" id="conteudo"><div className="contents-head"><div><div className="section-label">Dentro do ebook</div><h2>Uma visão ampla<br /><em>da vida organizada.</em></h2></div><p>Dos objetos ao tempo. Da casa às decisões difíceis. Um mapa para entender como informação e organização se encontram no cotidiano.</p></div><div className="topic-grid">{topics.map(([num, title, text]) => <article className="topic-card" key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight /></article>)}</div></section>

        <section className="author section-stone"><div className="author-portrait"><div className="portrait-placeholder"><span>[ foto do autor ]</span></div><span className="portrait-caption">Imagem e credenciais<br />do autor — placeholder</span></div><div className="author-copy"><div className="section-label">Sobre o autor</div><h2>Conhecimento que<br /><em>vira espaço mental.</em></h2><p className="author-name">[ Nome do autor ]</p><p>[ Breve biografia, credenciais e contexto do autor. Substitua este texto pelos dados reais antes da publicação. ]</p><a className="text-link dark-link" href="#checkout">Quero ler o ebook <ArrowRight size={15} /></a></div></section>

        <section className="testimonials section-cream"><div className="section-intro"><div className="section-label">O que os leitores dizem</div><h2>Provas reais,<br /><em>quando chegarem.</em></h2><p className="muted-note">Os cards abaixo estão prontos para receber depoimentos reais, com nome e contexto de cada leitor.</p></div><div className="quote-grid">{["“[ Depoimento real do leitor sobre mais clareza no dia a dia. ]”", "“[ Depoimento real sobre foco, decisões ou redução da sobrecarga. ]”", "“[ Depoimento real sobre a aplicação prática do conteúdo. ]”"].map((quote, i) => <blockquote key={quote}><span className="quote-mark">“</span><p>{quote}</p><footer><span className="avatar-placeholder">{String.fromCharCode(65 + i)}</span><span><strong>[ Nome do leitor ]</strong><small>[ contexto / profissão ]</small></span></footer></blockquote>)}</div></section>

        <section className="faq section-stone" id="faq"><div className="faq-layout"><div className="faq-title"><div className="section-label">Perguntas frequentes</div><h2>Antes de<br /><em>começar.</em></h2><p>Ainda tem alguma dúvida? Encontre aqui as respostas essenciais sobre a experiência.</p></div><div className="faq-list">{faqs.map(([question, answer], i) => <div className={openFaq === i ? "faq-item faq-open" : "faq-item"} key={question}><button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}><span>{question}</span>{openFaq === i ? <Minus size={18} /> : <Plus size={18} />}</button>{openFaq === i && <p>{answer}</p>}</div>)}</div></div></section>

        <section className="offer section-dark" id="checkout"><div className="offer-inner"><div className="offer-book"><img src="/mente-organizada-capa.png" alt="Capa do ebook Mente Organizada" /></div><div className="offer-copy"><div className="section-label gold-label">Seu próximo passo</div><h2>Mais espaço para<br /><em>pensar o que importa.</em></h2><p>Comece uma relação mais intencional com sua atenção, suas informações e seu tempo.</p><div className="price-box"><span>Valor e condições da oferta</span><strong>Confira na Hotmart</strong><small>Preço, pagamento e entrega apresentados no checkout oficial.</small></div><a className="button button-bronze full-button" href={checkoutUrl}>Quero o meu ebook <ArrowRight size={17} /></a><div className="secure-line"><LockKeyhole size={15} /> Pagamento realizado na página oficial da Hotmart.</div></div></div></section>

        <section className="guarantee section-cream"><div className="guarantee-icon"><ShieldCheck size={38} strokeWidth={1.2} /></div><div><div className="section-label">Compra sem pressão</div><h2>Você pode conhecer<br /><em>sem correr riscos.</em></h2><p>Antes de concluir a compra, consulte na página oficial da Hotmart o prazo e as condições de garantia aplicáveis a esta oferta.</p></div></section>
      </main>
      <footer className="footer"><a className="wordmark footer-mark" href="#top"><span className="wordmark-mark">MO</span><span>Mente<br />Organizada</span></a><span>© 2026 · Conteúdo e oferta em construção</span><a href="#top" className="back-top">Voltar ao topo ↑</a></footer>
    </div>
  );
}

function ArrowUpRight() { return <ArrowRight className="row-arrow" size={18} />; }
