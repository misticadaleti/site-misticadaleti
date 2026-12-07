export const metadata = { title: 'Políticas e termos | Mística da Leti' }

const SECOES = [
  { t: 'Boas-vindas', b: [
    'Seja bem-vindo(a) à Mística da Leti!',
    'Este documento reúne as diretrizes que orientam nossos atendimentos, estabelecendo condições de contratação, cancelamento, reembolso, comunicação, privacidade e utilização dos serviços de cartomancia.',
    'Nosso objetivo é proporcionar uma experiência transparente, respeitosa e acolhedora, garantindo que cada cliente conheça seus direitos, responsabilidades e as condições dos serviços contratados.',
  ] },
  { t: '1. Sobre os serviços', b: [
    'A Mística da Leti oferece consultas e interpretações por meio do Baralho Cigano, com diferentes modalidades de tiragens voltadas à reflexão, ao autoconhecimento e à compreensão de situações pessoais.',
    'Cada modalidade possui uma proposta específica, com descrição e valores apresentados no catálogo de serviços.',
    'Os atendimentos são realizados mediante solicitação e confirmação do pagamento, respeitando a disponibilidade da cartomante.',
  ] },
  { t: '2. Sobre o Baralho Cigano', b: [
    'É importante compreender que o Baralho Cigano não é uma ferramenta de adivinhação infalível e não determina acontecimentos inevitáveis.',
    'O trabalho realizado consiste na interpretação simbólica das cartas, considerando as energias, circunstâncias e possibilidades relacionadas ao momento atual da situação consultada.',
    'As respostas são construídas a partir dessa interpretação, oferecendo perspectivas, esclarecimentos e possibilidades de reflexão.',
    'O futuro não é uma sentença imutável. Cada pessoa permanece livre para tomar suas próprias decisões e conduzir sua trajetória.',
    'As interpretações não representam garantias de acontecimentos e não devem ser utilizadas como única base para decisões importantes.',
  ] },
  { t: '3. Assuntos não atendidos', b: [
    'Por responsabilidade e respeito aos limites da cartomancia, a Mística da Leti não realiza consultas sobre os seguintes assuntos:',
    ['Morte ou previsão de falecimento', 'Doenças, diagnósticos ou questões relacionadas à saúde', 'Gravidez, fertilidade ou previsão de gestação', 'Loterias, apostas e jogos de azar', 'Dinheiro fácil ou promessas de enriquecimento'],
    'Os demais assuntos poderão ser consultados, desde que estejam dentro da proposta dos serviços oferecidos.',
    'A cartomancia não substitui acompanhamento médico, psicológico, jurídico, financeiro ou qualquer outro atendimento profissional especializado.',
  ] },
  { t: '4. Pagamento e contratação', b: [
    'A contratação de uma tiragem será confirmada mediante o pagamento do valor correspondente ao serviço escolhido.',
    'Antes de efetuar o pagamento, o cliente deverá conhecer a modalidade contratada, sua descrição e seu respectivo valor.',
    'A realização do atendimento será organizada conforme a disponibilidade da cartomante e as condições previamente combinadas.',
    'Qualquer dúvida sobre o serviço poderá ser esclarecida antes da contratação.',
  ] },
  { t: '5. Política de reembolso e cancelamento', b: [
    'A Mística da Leti estabelece as seguintes condições para solicitações de cancelamento e devolução de valores.',
    { h: '5.1. Cancelamento antes da realização da tiragem' },
    'Caso o cliente tenha realizado o pagamento, mas a tiragem ainda não tenha sido iniciada, poderá solicitar o cancelamento do atendimento e a devolução integral do valor pago.',
    'A solicitação deverá ser realizada diretamente pelos canais oficiais de atendimento.',
    { h: '5.2. Tiragens já realizadas' },
    'Após a realização e a entrega da tiragem, não será concedido reembolso por simples insatisfação com a interpretação, com a resposta apresentada ou por o resultado não corresponder às expectativas pessoais do cliente.',
    'Isso acontece porque o serviço contratado já foi executado, envolvendo tempo, dedicação e trabalho interpretativo da cartomante.',
    'Essa condição não afasta os direitos previstos na legislação brasileira, inclusive em situações de falha na prestação do serviço ou exercício válido do direito de arrependimento.',
    { h: '5.3. Atrasos e impossibilidade de atendimento' },
    'Caso a Mística da Leti não consiga realizar o atendimento conforme o combinado, o cliente será informado e poderá receber uma nova previsão de entrega, optar por uma solução alternativa ou solicitar a devolução do valor, conforme as circunstâncias e a legislação aplicável.',
    { h: '5.4. Solicitações de cancelamento' },
    'Para solicitar o cancelamento, o cliente deverá entrar em contato pelos canais oficiais, informando o pedido e os dados necessários para localizar a contratação.',
    'Todas as solicitações serão tratadas com transparência e respeito aos direitos do consumidor.',
  ] },
  { t: '6. Entrega dos atendimentos', b: [
    'As tiragens serão entregues pelo canal de comunicação previamente combinado entre a cartomante e o cliente.',
    'O prazo de entrega deverá ser informado no momento da contratação ou do agendamento.',
    'Caso ocorra algum imprevisto que comprometa o prazo estabelecido, o cliente será comunicado.',
  ] },
  { t: '7. Política de comunicação e acolhimento', b: [
    'Na Mística da Leti, acreditamos que cada pessoa possui sua própria história, seus sentimentos e suas experiências.',
    'Por isso, buscamos construir um ambiente de atendimento acolhedor, respeitoso e livre de julgamentos.',
    { h: '7.1. Liberdade para se expressar' },
    'O cliente é livre para conversar, compartilhar suas dúvidas, explicar suas situações e expressar seus sentimentos durante o atendimento.',
    'Não é necessário ter vergonha de falar sobre assuntos pessoais ou situações delicadas. Cada pessoa será recebida com respeito, independentemente de sua história, escolhas ou experiências.',
    'Queremos que você se sinta confortável para conversar e apresentar suas questões da maneira que considerar melhor.',
    { h: '7.2. Respeito e ausência de julgamentos' },
    'Nenhum cliente deverá ser constrangido, ridicularizado ou julgado por suas dúvidas, sentimentos ou experiências pessoais.',
    'A comunicação será conduzida com educação, empatia e respeito mútuo.',
    'Da mesma forma, esperamos que os clientes mantenham uma postura respeitosa durante os atendimentos.',
    { h: '7.3. Transparência nas interpretações' },
    'A Mística da Leti valoriza a sinceridade nas interpretações.',
    'As respostas não serão modificadas propositalmente para agradar o cliente, alimentar expectativas ou apresentar situações de maneira diferente daquela compreendida na leitura.',
    'Nosso compromisso é oferecer interpretações honestas, respeitando os limites da prática.',
    { h: '7.4. Limites de comunicação' },
    'O acolhimento não significa disponibilidade ilimitada. As mensagens serão respondidas conforme os horários e a disponibilidade de atendimento da cartomante.',
    'Não serão tolerados comportamentos ofensivos, ameaças, perseguições, assédio ou desrespeito.',
  ] },
  { t: '8. Privacidade e proteção de dados', b: [
    'A Mística da Leti valoriza a privacidade e a confidencialidade das informações compartilhadas pelos clientes.',
    'Os dados pessoais fornecidos durante a contratação e os atendimentos deverão ser utilizados somente para finalidades legítimas relacionadas à prestação dos serviços, à comunicação e ao cumprimento de obrigações legais.',
    { h: '8.1. Informações pessoais' },
    'Poderão ser solicitadas informações necessárias para identificar o cliente, organizar o atendimento e realizar a consulta.',
    'A coleta deverá se limitar ao que for necessário para essas finalidades.',
    { h: '8.2. Utilização das informações' },
    'As informações compartilhadas não deverão ser utilizadas para finalidades diferentes daquelas informadas ao cliente, sem uma base legal adequada.',
    { h: '8.3. Confidencialidade' },
    'Relatos pessoais, conversas, informações e conteúdos compartilhados durante os atendimentos serão tratados com discrição.',
    'Feedbacks, depoimentos, capturas de tela ou mensagens de clientes somente poderão ser divulgados mediante autorização.',
    { h: '8.4. Direitos dos clientes' },
    'Os clientes poderão solicitar informações sobre o tratamento de seus dados, bem como exercer os direitos previstos na Lei Geral de Proteção de Dados (LGPD), incluindo acesso, correção e, quando aplicável, exclusão de informações pessoais.',
    'As solicitações poderão ser realizadas pelos canais oficiais de contato.',
    'A Mística da Leti deverá adotar cuidados adequados para proteger as informações pessoais sob sua responsabilidade.',
  ] },
  { t: '9. Responsabilidades e limites profissionais', b: [
    'A Mística da Leti compromete-se a realizar os atendimentos com seriedade, respeito, discrição e dedicação.',
    'Não serão prometidos resultados garantidos, acontecimentos inevitáveis ou controle sobre decisões e sentimentos de outras pessoas.',
    'O cliente é responsável pelas informações fornecidas durante a consulta e pelas decisões tomadas a partir das interpretações recebidas.',
    'As consultas não substituem orientações de profissionais especializados, especialmente em questões médicas, psicológicas, jurídicas e financeiras.',
  ] },
  { t: '10. Considerações finais', b: [
    'A Mística da Leti acredita que um atendimento de qualidade começa com respeito, transparência e responsabilidade.',
    'Nosso propósito é oferecer um espaço no qual cada pessoa possa buscar esclarecimentos, compartilhar suas questões e conhecer diferentes perspectivas sobre as situações que vivencia.',
    'Ao contratar nossos serviços, recomendamos a leitura integral destas políticas para que todas as condições sejam compreendidas.',
    'Estas diretrizes não eliminam, restringem ou substituem os direitos garantidos pela legislação brasileira, especialmente pelo Código de Defesa do Consumidor e pela Lei Geral de Proteção de Dados.',
    'Mística da Leti: acolhimento, transparência e respeito em cada consulta.',
  ] },
]

export default function Politicas() {
  return (
    <main className="section">
      <div className="wrap texto">
        <h2>Políticas, termos de uso e prestação de serviços</h2>
        <p><a className="btn" href="/">Voltar ao site</a></p>
        {SECOES.map((s) => (
          <section key={s.t}>
            <h3>{s.t}</h3>
            {s.b.map((x, i) =>
              typeof x === 'string' ? <p key={i}>{x}</p>
              : Array.isArray(x) ? (
                <ul key={i} style={{ marginBottom: '1rem' }}>
                  {x.map((li) => <li key={li}>{li}</li>)}
                </ul>
              ) : (
                <p key={i}><strong style={{ color: 'var(--ouro-suave)' }}>{x.h}</strong></p>
              )
            )}
          </section>
        ))}
      </div>
    </main>
  )
}
