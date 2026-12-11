import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Check, ChevronDown, Clock3, Gift, Heart, MapPin, Send, Sparkles } from "lucide-react";

type Attendance = "yes" | "no";

const eventDate = new Date("2027-09-18T15:00:00+01:00");

export function getCountdown(referenceTime = Date.now()) {
  const distance = Math.max(0, eventDate.getTime() - referenceTime);
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance % 86_400_000) / 3_600_000),
    minutes: Math.floor((distance % 3_600_000) / 60_000),
    seconds: Math.floor((distance % 60_000) / 1_000),
  };
}

export default function InvitationExperience() {
  const [opened, setOpened] = useState(false);
  const [attendance, setAttendance] = useState<Attendance>("yes");
  const [guestName, setGuestName] = useState("");
  const [companions, setCompanions] = useState("0");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function submitRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!guestName.trim()) return;
    setSubmitted(true);
  }

  return (
    <section className="invitation-demo" id="demo-convite">
      <div className="invitation-heading">
        <span className="section-kicker">EXPERIÊNCIA INTERACTIVA · DEMONSTRAÇÃO</span>
        <h2>Um convite que<br /><em>abre uma história.</em></h2>
        <p>Explore uma demonstração de convite digital. Toque no selo para revelar todos os detalhes da celebração.</p>
      </div>

      <div className={`invite-shell ${opened ? "invite-is-open" : ""}`}>
        <div className="invite-cover">
          <div className="invite-cover-frame">
            <span className="invite-overline">COM A BÊNÇÃO DAS NOSSAS FAMÍLIAS</span>
            <span className="invite-monogram">A <i>&</i> M</span>
            <span className="invite-cover-names">AMÉLIA <small> E </small> MIGUEL</span>
            <span className="invite-cover-date">18 · 09 · 2027</span>
            <button className="wax-seal" onClick={() => setOpened(!opened)} aria-expanded={opened} aria-label={opened ? "Fechar convite" : "Abrir convite"}>
              <Heart size={24} fill="currentColor" />
            </button>
            <span className="invite-tap-hint">{opened ? "TOQUE PARA FECHAR" : "TOQUE NO SELO PARA ABRIR"}</span>
          </div>
        </div>

        <div className="invite-inside" aria-hidden={!opened}>
          <div className="invite-inner-content">
            <span className="invite-overline">UM DIA · UMA PROMESSA · UMA VIDA</span>
            <div className="invite-flourish">✳</div>
            <p className="invite-dear">Com alegria no coração,</p>
            <h3>Amélia <i>&</i><br />Miguel</h3>
            <p className="invite-message">convidam-no para celebrar o início de uma nova história, num dia que desejam partilhar com as pessoas mais especiais das suas vidas.</p>
            <div className="invite-date-block"><span>SÁBADO</span><strong>18</strong><span>SETEMBRO · 2027</span></div>
            <div className="countdown-label">A CONTAGEM DECRESCENTE COMEÇOU</div>
            <div className="countdown-grid">
              {Object.entries(countdown).map(([unit, value]) => <div key={unit}><strong>{String(value).padStart(2, "0")}</strong><span>{unit === "days" ? "DIAS" : unit === "hours" ? "HORAS" : unit === "minutes" ? "MIN" : "SEG"}</span></div>)}
            </div>

            <div className="invite-divider"><span>✧</span></div>
            <div className="invite-details-grid">
              <div><Clock3 size={17} /><span>RECEPÇÃO</span><strong>15h00</strong><small>Chegada dos convidados</small></div>
              <div><MapPin size={17} /><span>LOCAL</span><strong>Quinta das Acácias</strong><small>Talatona · Luanda</small></div>
            </div>
            <div className="invite-schedule">
              <h4>O PROGRAMA</h4>
              <p><b>15h00</b> · Boas-vindas</p><p><b>16h00</b> · Cerimónia</p><p><b>18h00</b> · Jantar e celebração</p>
            </div>
            <div className="invite-dress"><Sparkles size={18} /><div><span>DRESS CODE</span><strong>Elegância em tons neutros</strong><small>Deixe o branco reservado aos noivos.</small></div></div>
            <div className="invite-gift"><Gift size={19} /><p>A vossa presença é o nosso maior presente. Se desejar oferecer algo, teremos uma sugestão especial no evento.</p></div>

            <form className="rsvp-form" onSubmit={submitRsvp}>
              <span className="section-kicker">CONFIRMAÇÃO DE PRESENÇA</span>
              <h4>Podemos contar consigo?</h4>
              {submitted ? (
                <div className="rsvp-success"><Check size={22} /><strong>Obrigado, {guestName}!</strong><p>Esta é uma demonstração: a resposta ainda não foi enviada para uma base de dados.</p><button type="button" onClick={() => setSubmitted(false)}>Editar resposta</button></div>
              ) : <>
                <label>O seu nome<input value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Nome completo" required /></label>
                <div className="rsvp-choice"><button type="button" className={attendance === "yes" ? "selected" : ""} onClick={() => setAttendance("yes")}>Sim, estarei presente</button><button type="button" className={attendance === "no" ? "selected" : ""} onClick={() => setAttendance("no")}>Não poderei estar</button></div>
                {attendance === "yes" && <label>Acompanhantes<select value={companions} onChange={(e) => setCompanions(e.target.value)}><option value="0">Apenas eu</option><option value="1">+ 1 acompanhante</option><option value="2">+ 2 acompanhantes</option><option value="3">+ 3 acompanhantes</option></select></label>}
                <label>Mensagem (opcional)<textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Deixe uma mensagem aos noivos…" rows={3} /></label>
                <button className="invite-submit" type="submit"><Send size={15} /> Enviar confirmação</button>
              </>}
            </form>
            <div className="invite-footer"><Heart size={15} /> COM AMOR, AMÉLIA & MIGUEL</div>
          </div>
        </div>
      </div>
      <p className="invite-demo-note"><ChevronDown size={14} /> Dados, nomes, data e local são fictícios e servem apenas para demonstrar o modelo.</p>
    </section>
  );
}
