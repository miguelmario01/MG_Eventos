import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { CalendarPlus, MapPin, Music2, Pause, Play, ArrowLeft } from 'lucide-react';

type PublicEvent = {
  id: number; title: string; slug: string; category: string; host_names?: string;
  event_date?: string; time?: string; venue_name?: string; venue_address?: string;
  venue_city?: string; venue_maps_url?: string; description?: string; subtitle?: string;
  cover_image?: string; schedule?: string; accent?: string; accent_soft?: string;
  design?: { template?: string; font?: string; animation?: string; dresscodeText?: string;
    musicUrl?: string; envelopeEnabled?:boolean; storyText?:string; godparentsText?:string; faqText?:string; thankYouText?:string; sections?: Array<{id:string;label:string;enabled:boolean}> };
};

function safeUrl(value?: string) {
  if (!value) return '';
  try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) ? u.toString() : ''; } catch { return ''; }
}
function calendarDate(date?: string, time?: string) {
  if (!date) return null;
  const d = new Date(`${date}T${time || '12:00'}:00+01:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}
function icsDate(d: Date) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
function downloadCalendar(ev: PublicEvent) {
  const start = calendarDate(ev.event_date, ev.time);
  if (!start) return;
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const clean = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const location = [ev.venue_name, ev.venue_address, ev.venue_city].filter(Boolean).join(', ');
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//EVENTOS STUDIO MARIO//Convite//PT','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:${ev.slug}@eventos-studio-mario`,`DTSTAMP:${icsDate(new Date())}`,`DTSTART:${icsDate(start)}`,`DTEND:${icsDate(end)}`,`SUMMARY:${clean(ev.title)}`,`DESCRIPTION:${clean(ev.description || ev.subtitle || 'Evento')}`,`LOCATION:${clean(location)}`,'END:VEVENT','END:VCALENDAR'];
  const blob = new Blob([lines.join('\r\n')], {type:'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `${ev.slug || 'evento'}.ics`; a.click(); URL.revokeObjectURL(url);
}

export default function EventPublic({slug}:{slug:string}) {
  const [event,setEvent] = useState<PublicEvent|null>(null);
  const [error,setError] = useState('');
  const [playing,setPlaying] = useState(false);
  const [envelopeOpen,setEnvelopeOpen]=useState(false);
  const [countdown,setCountdown]=useState({days:0,hours:0,minutes:0,seconds:0});
  const [guestbook,setGuestbook]=useState<any[]>([]);const [guestName,setGuestName]=useState('');const [guestMessage,setGuestMessage]=useState('');const [guestbookStatus,setGuestbookStatus]=useState('');
  useEffect(()=>{let live=true;fetch(`/api/public/events/${encodeURIComponent(slug)}`).then(async r=>{const data=await r.json();if(!r.ok)throw new Error(data.error||'Evento não encontrado.');return data.event as PublicEvent;}).then(e=>{if(live){setEvent(e);fetch(`/api/public/guestbook/${encodeURIComponent(slug)}`).then(r=>r.json()).then(d=>{if(live)setGuestbook(d.items||[])}).catch(()=>{})}}).catch(e=>{if(live)setError(e.message||'Não foi possível carregar o convite.')});return()=>{live=false}},[slug]);
  useEffect(()=>{if(!event?.event_date)return;const update=()=>{const target=new Date(`${event.event_date}T${event.time||'12:00'}:00+01:00`).getTime();const left=Math.max(0,target-Date.now());setCountdown({days:Math.floor(left/86400000),hours:Math.floor(left%86400000/3600000),minutes:Math.floor(left%3600000/60000),seconds:Math.floor(left%60000/1000)})};update();const timer=window.setInterval(update,1000);return()=>window.clearInterval(timer)},[event?.event_date,event?.time]);
  const schedule = useMemo(()=>{try{const x=JSON.parse(event?.schedule||'[]');return Array.isArray(x)?x:[]}catch{return[]}},[event?.schedule]);
  const sections = event?.design?.sections?.filter(s=>s.enabled) || [{id:'intro',label:'Apresentação',enabled:true},{id:'details',label:'Data e local',enabled:true},{id:'schedule',label:'Programação',enabled:true},{id:'dresscode',label:'Dress code',enabled:true}];
  const mapUrl = safeUrl(event?.venue_maps_url) || (event ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([event.venue_name,event.venue_address,event.venue_city].filter(Boolean).join(', '))}` : '');
  const musicUrl = safeUrl(event?.design?.musicUrl);
  if(error)return <main className="public-event-state"><h1>Convite indisponível</h1><p>{error}</p><a href="/">Voltar ao início</a></main>;
  if(!event)return <main className="public-event-state" aria-live="polite">A preparar o seu convite…</main>;
  const font = event.design?.font==='sans'?'Arial, sans-serif':event.design?.font==='script'?'cursive':'Georgia, serif';
  return <main className={`public-event template-${event.design?.template||'classic'}`} style={{'--event-accent':event.accent||'#b9965b','--event-bg':event.accent_soft||'#f3eadb','fontFamily':font} as CSSProperties}>
    {event.design?.envelopeEnabled&&!envelopeOpen?<div className="public-envelope"><p>EVENTOS STUDIO MÁRIO</p><div aria-hidden="true">✉</div><h1>Tem um convite especial</h1><p>Toque para abrir o envelope e descobrir os detalhes.</p><button onClick={()=>setEnvelopeOpen(true)}>Abrir convite</button></div>:<>
    <header className="public-event-top"><a href="/" aria-label="Voltar ao início"><ArrowLeft size={16}/> EVENTOS STUDIO MÁRIO</a><span>{event.category}</span></header>
    <article className="public-event-card">
      {event.cover_image && <img className="public-event-cover" src={event.cover_image} alt={`Imagem de capa: ${event.title}`} />}
      <div className="public-event-inner"><p className="public-event-kicker">CONVITE ESPECIAL</p><h1>{event.title}</h1>{event.host_names&&<h2>{event.host_names}</h2>}{event.subtitle&&<p className="public-event-subtitle">{event.subtitle}</p>}
        {sections.map(section=> <section className="public-event-section" key={section.id}>
          {section.id==='intro'&&<><h3>{section.label}</h3><p>{event.description||event.subtitle||'Será uma alegria contar com a sua presença.'}</p></>}
          {section.id==='story'&&<><h3>{section.label}</h3><p>{event.design?.storyText||'A nossa história será partilhada em breve.'}</p></>}
          {section.id==='details'&&<><h3>{section.label}</h3><p className="public-event-date">{event.event_date||'Data a anunciar'} {event.time&&`· ${event.time}`}</p><p>{[event.venue_name,event.venue_address,event.venue_city].filter(Boolean).join(' · ')||'Local a anunciar'}</p><div className="public-event-actions"><button onClick={()=>downloadCalendar(event)} disabled={!event.event_date}><CalendarPlus size={17}/> Adicionar ao calendário</button>{mapUrl&&<a href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={17}/> Ver localização</a>}</div></>}
          {section.id==='schedule'&&<><h3>{section.label}</h3>{schedule.length?schedule.map((item:any,i:number)=><p className="public-event-agenda" key={`${item.time}-${i}`}><b>{item.time}</b><span>{item.title||item.label}</span></p>):<p>A programação será anunciada em breve.</p>}</>}
          {section.id==='dresscode'&&<><h3>{section.label}</h3><p>{event.design?.dresscodeText||'Traje a definir.'}</p></>}
          {section.id==='godparents'&&<><h3>{section.label}</h3><p>{event.design?.godparentsText||'Os nomes dos padrinhos serão anunciados em breve.'}</p></>}
          {section.id==='faq'&&<><h3>{section.label}</h3>{(event.design?.faqText||'').split('\n').filter(Boolean).map((line,i)=>{const [q,...a]=line.split('|');return <p key={i}><b>{q.trim()}</b><br/>{a.join('|').trim()}</p>})}</>}
          {section.id==='guestbook'&&<><h3>{section.label}</h3><form onSubmit={async e=>{e.preventDefault();try{const r=await fetch(`/api/public/guestbook/${encodeURIComponent(slug)}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({author_name:guestName,message:guestMessage})});const d=await r.json();if(!r.ok)throw new Error(d.error||'Não foi possível enviar.');setGuestbookStatus(d.message||'Mensagem enviada para aprovação.');setGuestName('');setGuestMessage('')}catch(x:any){setGuestbookStatus(x.message)}}}><input required maxLength={120} placeholder='O seu nome' value={guestName} onChange={e=>setGuestName(e.target.value)}/><textarea required maxLength={1000} placeholder='Deixe uma mensagem' value={guestMessage} onChange={e=>setGuestMessage(e.target.value)}/><button type='submit'>Enviar mensagem</button>{guestbookStatus&&<p role='status'>{guestbookStatus}</p>}</form>{guestbook.map((g:any,i:number)=><blockquote key={i}><p>{g.message}</p><small>— {g.author_name}</small></blockquote>)}</>}
          {section.id==='thanks'&&<><h3>{section.label}</h3><p>{event.design?.thankYouText||'Obrigado por fazer parte deste momento especial.'}</p></>}
          {section.id==='gifts'&&<><h3>{section.label}</h3><p>A sua presença é o melhor presente.</p></>}
          {section.id==='countdown'&&<><h3>{section.label}</h3><div className="public-countdown"><span><b>{countdown.days}</b><small>Dias</small></span><span><b>{String(countdown.hours).padStart(2,'0')}</b><small>Horas</small></span><span><b>{String(countdown.minutes).padStart(2,'0')}</b><small>Minutos</small></span><span><b>{String(countdown.seconds).padStart(2,'0')}</b><small>Segundos</small></span></div></>}
          {section.id==='rsvp'&&<><h3>{section.label}</h3><p>A confirmação de presença é feita através do link individual enviado pelo anfitrião.</p></>}
        </section>)}
        {musicUrl&&<div className="public-event-music"><audio id="event-background-music" src={musicUrl} loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} /><button onClick={()=>{const audio=document.getElementById('event-background-music') as HTMLAudioElement|null;if(!audio)return;if(audio.paused)void audio.play();else audio.pause()}}>{playing?<Pause size={17}/>:<Play size={17}/>} {playing?'Pausar música':'Ouvir música'}</button><span><Music2 size={15}/> Música opcional</span></div>}
        <footer>COM CARINHO · EVENTOS STUDIO MÁRIO</footer>
      </div>
    </article>
    </>}
  </main>;
}
