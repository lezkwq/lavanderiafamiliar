const steps = [
  [
    "Entre em contato",
    "Fale com a nossa equipe pelo WhatsApp e conte quais peças precisa lavar.",
  ],
  [
    "Combine a coleta",
    "Organize a coleta ou leve suas peças até a nossa lavanderia.",
  ],
  [
    "Deixe o cuidado com a gente",
    "Cuidamos da lavagem de acordo com as características das suas peças.",
  ],
  [
    "Receba suas peças",
    "Combine a entrega ou retirada e aproveite suas peças limpas novamente.",
  ],
];
export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="how-section section"
      aria-labelledby="how-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SIMPLES, DO COMEÇO AO FIM</p>
            <h2 id="how-title">
              Mais praticidade
              <br />
              para a sua rotina.
            </h2>
          </div>
          <p className="intro">
            Uma conversa, os detalhes combinados e mais tempo para o que faz bem
            a você.
          </p>
        </div>
        <ol className="steps">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <span className="step-number" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
