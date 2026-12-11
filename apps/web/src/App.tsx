import { useState } from "react";
import InvitationExperience from "./InvitationExperience";
import { ArrowRight, Check, ChevronDown, Gem, Mail, Menu, MessageCircle, Sparkles } from "lucide-react";

const categories = [
  { title: "Casamentos", detail: "Histórias de amor com uma apresentação inesquecível.", tag: "Elegância" },
  { title: "Aniversários", detail: "Celebrações cheias de personalidade e movimento.", tag: "Celebração" },
  { title: "Formaturas", detail: "Um novo capítulo merece uma entrada memorável.", tag: "Conquista" },
  { title: "Eventos empresariais", detail: "Experiências profissionais com identidade própria.", tag: "Prestígio" }
];

const services = [
  "Convites digitais personalizados",
  "Gestão de convidados e confirmações",
  "QR Code e controlo de entradas",
  "Galerias e recordações digitais"
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Eventos Studio Mário - início">
          <span className="brand-mark"><Gem size={20} /></span>
          <span>EVENTOS <b>STUDIO MÁRIO</b></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          <Menu size={22} />
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
          <a href="#categorias" onClick={() => setMenuOpen(false)}>Categorias</a>
          <a href="#processo" onClick={() => setMenuOpen(false)}>Como funciona</a>
          <a href="#demo-convite" onClick={() => setMenuOpen(false)}>Ver demonstração</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a className="nav-cta" href="#contactos" onClick={() => setMenuOpen(false)}>Solicitar convite <ArrowRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-glow" />
        <div className="hero-content">
          <p className="eyebrow"><span /> EXPERIÊNCIAS DIGITAIS COM IDENTIDADE</p>
          <h1>Momentos únicos.<br /><em>Convites memoráveis.</em></h1>
          <p className="hero-copy">Transformamos a celebração dos seus momentos especiais numa experiência digital elegante, personalizada e inesquecível.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#contactos">Criar o meu convite <ArrowRight size={17} /></a>
            <a className="button button-quiet" href="#demo-convite">Ver convite demonstrativo</a>
          </div>
          <div className="hero-note"><Sparkles size={15} /> Concebido para celebrar em grande estilo</div>
        </div>
        <div className="hero-art" aria-label="Composição decorativa dourada">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-card">
            <div className="art-card-top">A CELEBRAÇÃO COMEÇA AQUI</div>
            <div className="art-flower">✳</div>
            <div className="art-script">A moment<br />to remember</div>
            <div className="art-rule" />
            <div className="art-card-bottom">PERSONALIZADO PARA SI</div>
          </div>
          <div className="art-stamp">EST. <b>2026</b></div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span>LUANDA · ANGOLA</span><span>DESLIZE PARA DESCOBRIR ↓</span></div>
      </section>

      <section className="intro section-wrap" id="servicos">
        <div className="section-kicker">A NOSSA ASSINATURA</div>
        <div className="intro-grid">
          <h2>Mais do que um convite.<br /><em>Uma primeira impressão.</em></h2>
          <div>
            <p>Criamos experiências digitais que antecipam a emoção do seu evento. Cada detalhe é pensado para reflectir a ocasião, a sua história e a forma como deseja receber os seus convidados.</p>
            <a className="text-link" href="#contactos">Conheça os nossos serviços <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="service-strip">
          {services.map((service, i) => <div className="service-item" key={service}><span>0{i + 1}</span><p>{service}</p><Check size={16} /></div>)}
        </div>
      </section>

      <section className="categories-section" id="categorias">
        <div className="section-wrap">
          <div className="section-heading">
            <div><div className="section-kicker">FEITO À MEDIDA</div><h2>Cada ocasião tem<br /><em>a sua linguagem.</em></h2></div>
            <p>Uma direcção criativa própria para cada tipo de celebração. Descubra possibilidades e imagine a sua.</p>
          </div>
          <div className="category-grid">
            {categories.map((cat, i) => (
              <article className={`category-card card-${i + 1}`} key={cat.title}>
                <div className="category-index">0{i + 1}</div>
                <div className="category-content"><span>{cat.tag}</span><h3>{cat.title}</h3><p>{cat.detail}</p><a href="#contactos" aria-label={`Solicitar convite para ${cat.title}`}><ArrowRight size={19} /></a></div>
              </article>
            ))}
          </div>
          <p className="category-footnote">Também criamos convites para baptizados, alembamentos, conferências, concertos, festas e outras ocasiões especiais.</p>
        </div>
      </section>

      <InvitationExperience />

      <section className="process-section section-wrap" id="processo">
        <div className="section-kicker">SIMPLES E PERSONALIZADO</div>
        <h2>Da ideia à celebração,<br /><em>com cuidado em cada etapa.</em></h2>
        <div className="process-grid">
          <div><span>01</span><h3>Partilhe a sua ideia</h3><p>Conte-nos que evento está a preparar e o estilo que imagina.</p></div>
          <div><span>02</span><h3>Personalizamos</h3><p>Desenvolvemos uma proposta visual alinhada com a sua ocasião.</p></div>
          <div><span>03</span><h3>Revise e aprove</h3><p>Receba uma prévia protegida e valide os detalhes do convite.</p></div>
          <div><span>04</span><h3>Partilhe o momento</h3><p>Depois de aprovado, recebe o link final para enviar aos convidados.</p></div>
        </div>
      </section>

      <section className="quote-section">
        <div className="quote-inner"><span className="quote-mark">“</span><p>Os grandes momentos merecem uma entrada à altura.</p><span className="quote-line" /></div>
      </section>

      <section className="faq-section section-wrap" id="faq">
        <div><div className="section-kicker">DÚVIDAS FREQUENTES</div><h2>Antes de começar,<br /><em>esclarecemos.</em></h2></div>
        <div className="faq-list">
          {[
            ["Como posso solicitar um convite?", "Entre em contacto através do formulário ou WhatsApp. Vamos recolher os detalhes do evento e preparar uma proposta."],
            ["Posso personalizar o design?", "Sim. A identidade visual será adaptada à categoria, ao tema e às informações do seu evento."],
            ["Os convidados podem confirmar presença?", "A plataforma está a ser preparada para disponibilizar RSVP individual, com controlo de acompanhantes."],
            ["Quando recebo o link final?", "O link é disponibilizado depois da personalização, revisão e aprovação do convite."]
          ].map(([q, a], i) => <div className="faq-item" key={q}>
            <button onClick={() => setFaqOpen(faqOpen === i ? null : i)}><span>{q}</span><ChevronDown className={faqOpen === i ? "chevron rotate" : "chevron"} size={18} /></button>
            {faqOpen === i && <p>{a}</p>}
          </div>)}
        </div>
      </section>

      <section className="contact-section" id="contactos">
        <div className="contact-wrap">
          <div><div className="section-kicker">VAMOS CRIAR ALGO ESPECIAL</div><h2>O seu próximo<br /><em>momento começa aqui.</em></h2><p>Fale connosco e conte-nos o que está a preparar.</p></div>
          <div className="contact-actions">
            <a className="button button-gold" href="https://wa.me/244000000000" target="_blank" rel="noreferrer"><MessageCircle size={17} /> Contactar pelo WhatsApp</a>
            <p className="contact-note">O número oficial de atendimento será configurado antes da publicação.</p>
            <a className="text-link" href="mailto:contacto@eventosstudiomario.example"><Mail size={16} /> Email de contacto provisório</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#inicio"><span className="brand-mark"><Gem size={18} /></span><span>EVENTOS <b>STUDIO MÁRIO</b></span></a>
        <span>© 2026 EVENTOS STUDIO MÁRIO · ANGOLA</span>
        <a href="#inicio">Voltar ao topo ↑</a>
      </footer>
    </main>
  );
}
