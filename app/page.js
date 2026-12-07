const TIKTOK = 'https://www.tiktok.com/@misticadaleti'
const INSTAGRAM = 'https://www.instagram.com/misticadaleti'
const WHATSAPP =
  'https://wa.me/5538998827477?text=' +
  encodeURIComponent('Olá, Letícia! Quero fazer uma consulta 💜')

// TROCAR: coloque aqui o número de pessoas que você já atendeu
const TOTAL_ATENDIMENTOS = '50'

const preco = (n) => 'R$ ' + n.toFixed(2).replace('.', ',')

const SERVICOS = [
  { grupo: 'Tiragens gerais', itens: [['Tiragem Objetiva', 8], ['Tiragem Detalhada', 18]] },
  {
    grupo: 'Tiragens amorosas',
    itens: [
      ['Templo de Afrodite', 22], ['Templo do Diabo', 22], ['O Admirador Secreto', 15],
      ['Leitura do EX', 15], ['A Taça do Amor', 18], ['Parceiro(a) A ou B?', 20],
      ['A Mandala do Amor', 30],
    ],
  },
  {
    grupo: 'Tiragens sobre energia',
    itens: [
      ['Esclarecimento', 15], ['Energia da Semana', 12], ['Alinhamento Espiritual', 22],
      ['Caminho da Intuição', 18], ['Portais da Prosperidade', 20], ['Destino Divino', 22],
      ['Mediunidade', 25],
    ],
  },
  {
    grupo: 'Beleza e desenvolvimento pessoal',
    itens: [
      ['Autoestima', 15], ['Autoconfiança', 15], ['Autoconhecimento', 18],
      ['Renascendo em Mim', 22], ['Círculo Social', 18],
    ],
  },
  {
    grupo: 'Tiragens financeiras',
    itens: [['Desbloqueio Financeiro', 20], ['Cruz do Dinheiro', 18], ['Ferradura', 22]],
  },
  { grupo: 'Outros serviços', itens: [['Carta Canalizada', 30]] },
]

const PASSOS = [
  ['Solicite seu atendimento', 'Chame por uma das redes e diga que deseja uma consulta. Você recebe as orientações para começar.'],
  ['Escolha sua tiragem', 'Veja o catálogo e escolha a que combina com o que você quer compreender. Na dúvida, peça ajuda.'],
  ['Faça o pagamento', 'Você recebe os dados para pagar via Pix. O atendimento é confirmado após a identificação do pagamento.'],
  ['Envie as informações', 'Nome, tiragem escolhida, sua pergunta e o contexto, quando necessário. Compartilhe só o que se sentir confortável em contar.'],
  ['Receba sua leitura', 'A consulta é feita e entregue pelo canal combinado, dentro do prazo informado na contratação.'],
]

const POLITICAS = [
  ['Política de reembolso', 'TROCAR: escreva aqui as suas regras de reembolso.'Se você pagou e a tiragem ainda não foi iniciada, pode cancelar e receber o valor integral. Depois que a tiragem é entregue, não há reembolso por simples insatisfação com a interpretação, sem prejuízo dos seus direitos previstos em lei. Veja as regras completas na página de políticas.],
  ['Política de uso', 'As leituras de Baralho Cigano são uma ferramenta de autoconhecimento, reflexão e orientação. Elas apontam tendências e possibilidades de acordo com as energias do momento, e não são verdades absolutas nem previsões infalíveis. Não substituem acompanhamento médico, psicológico, jurídico ou financeiro.'],
  ['Política de privacidade', 'As informações enviadas para a consulta são usadas apenas para realizar a sua leitura. Você escolhe o que compartilhar. Não é preciso contar nada que não se sinta confortável em dividir.'],
]

function Gato() {
  return (
    <svg className="cat" viewBox="0 0 120 120" role="img" aria-label="Gato místico, mascote do site">
      <path d="M34 84 Q30 112 60 114 Q90 112 86 84" fill="#2b1356" stroke="#f6c945" strokeWidth="3" />
      <path d="M30 38 L36 12 L52 30 Q60 28 68 30 L84 12 L90 38 Q98 52 92 68 Q86 84 60 84 Q34 84 28 68 Q22 52 30 38Z" fill="#2b1356" stroke="#f6c945" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="46" cy="55" rx="6" ry="9" fill="#f6c945" />
      <ellipse cx="74" cy="55" rx="6" ry="9" fill="#f6c945" />
      <rect x="44.8" y="47" width="2.4" height="16" rx="1.2" fill="#170a33" />
      <rect x="72.8" y="47" width="2.4" height="16" rx="1.2" fill="#170a33" />
      <path d="M56 66 L64 66 L60 71Z" fill="#f6c945" />
      <path d="M22 62 L40 66 M22 72 L40 70 M98 62 L80 66 M98 72 L80 70" stroke="#d9c9ff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Contatos({ cheio }) {
  return (
    <div className="btns">
      <a className={cheio ? 'btn cheio' : 'btn'} href={WHATSAPP}>WhatsApp</a>
      <a className="btn" href={TIKTOK}>TikTok</a>
      <a className="btn" href={INSTAGRAM}>Instagram</a>
    </div>
  )
}

export default function Home() {
  return (
    <main>
      <header className="hero">
        <div className="wrap">
          <Gato />
          <h1>Mística da Leti</h1>
          <p>Baralho Cigano com acolhimento, explicações detalhadas e áudios. Um espaço para ser ouvida, sem julgamentos.</p>
          <div className="btns">
            <a className="btn cheio" href="#servicos">Escolher minha tiragem</a>
            <a className="btn" href={WHATSAPP}>Falar no WhatsApp</a>
          </div>
        </div>
      </header>

      <section className="section" id="servicos">
        <div className="wrap">
          <h2>Serviços</h2>
          {SERVICOS.map((s) => (
            <div key={s.grupo}>
              <h3>{s.grupo}</h3>
              <ul className="menu">
                {s.itens.map(([nome, valor]) => (
                  <li key={nome}><span>{nome}</span><span className="preco">{preco(valor)}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section alt" id="como-funciona">
        <div className="wrap">
          <h2>Como funciona o atendimento</h2>
          <ol className="passos">
            {PASSOS.map(([titulo, texto]) => (
              <li key={titulo}><strong>{titulo}</strong>{texto}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="sobre">
        <div className="wrap texto">
          <h2>Quem sou eu</h2>
          <p>Olá! Eu sou a Letícia, a pessoa por trás de todo o trabalho. Valorizo o amor ao próximo, a empatia e o cuidado. Gosto de ouvir, aconselhar e acolher, e de fazer as pessoas se sentirem confortáveis para ser quem realmente são.</p>
          <p>Mais do que trabalhar com cartomancia, quero ser um espaço de confiança para quem está cheia de dúvidas, precisa conversar ou só quer ser ouvida. Também me interesso por espiritualidade, bruxaria, práticas mágicas e pelo estudo das religiões.</p>
          <h3>Minha trajetória com o Baralho Cigano</h3>
          <p>Meu interesse pelos oráculos surgiu em 2022, e a afinidade com o Baralho Cigano se fortaleceu em 2025. Aprendi buscando livros, PDFs e videoaulas, principalmente por conta própria e, com o tempo, também com a ajuda da minha irmã.</p>
          <p>Meu primeiro contato com cartas foi ainda criança, usando fotocards de K-pop como se fossem um baralho, criando minhas próprias versões. O que era curiosidade virou um caminho de descobertas e uma forma de olhar para mim mesma.</p>
          <h3>Minha filosofia de trabalho</h3>
          <p>Para mim, o Baralho Cigano é uma ferramenta de autoconhecimento, reflexão e orientação. Não é previsão infalível: o futuro não é imutável, e as leituras mostram tendências e possibilidades do momento.</p>
          <p>Meu trabalho é feito de acolhimento, respeito e responsabilidade. Quero explicar as cartas, contextualizar as mensagens e cuidar de quem me procura, porque o cuidado não termina quando a tiragem acaba. Que cada pessoa saia com mais serenidade e mais carinho consigo mesma.</p>
        </div>
      </section>

      <section className="section alt centro" id="numeros">
        <div className="wrap">
          <div className="numero">+{TOTAL_ATENDIMENTOS}</div>
          <p>pessoas já atendidas</p>
        </div>
      </section>

      <section className="section" id="feedbacks">
        <div className="wrap">
          <h2>Feedbacks</h2>
          {FEEDBACKS.length === 0 ? (
            <p>Os feedbacks de quem já foi atendida em breve estarão aqui. 💜</p>
          ) : (
            FEEDBACKS.map((f) => (
              <blockquote key={f.autor}>
                <p>{f.texto}</p>
                <footer>{f.autor}</footer>
              </blockquote>
            ))
          )}
        </div>
      </section>

      <section className="section alt" id="politicas">
        <div className="wrap">
          <h2>Políticas</h2>
<p><a className="btn" href="/politicas">Ler as políticas completas</a></p>
          {POLITICAS.map(([titulo, texto]) => (
            <details key={titulo}>
              <summary>{titulo}</summary>
              <p>{texto}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="rodape">
        <div className="wrap">
          <Contatos cheio />
          <p>© Mística da Leti. As leituras têm caráter de orientação e autoconhecimento.</p>
        </div>
      </footer>
    </main>
  )
}
