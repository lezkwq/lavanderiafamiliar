import business from "./data/business.json";
import { whatsappLink } from "./data/contact";
const descriptions = [
  "Limpeza profissional para cuidar das fibras que fazem parte da sua casa.",
  "Peças limpas e macias para deixar o descanso ainda mais confortável.",
  "Cuidado com os tecidos que trazem luz e frescor aos seus ambientes.",
  "Lavagem profissional com atenção às características de cada tecido.",
];
export function CredibilityStrip() {
  return (
    <div className="credibility">
      <div className="container credibility-inner">
        <p>
          <strong>{business.experienceYears} anos</strong>
          <span>de experiência</span>
        </p>
        <p>
          <strong>5,0 no Google</strong>
          <span>{business.reviewCount} avaliações</span>
        </p>
        <p>
          <strong>Coleta e entrega</strong>
          <span>Mais praticidade na sua rotina</span>
        </p>
      </div>
    </div>
  );
}
export function ServicesSection() {
  return (
    <section
      id="servicos"
      className="services-section section"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DA SUA CASA PARA O NOSSO CUIDADO</p>
            <h2 id="services-title">
              Cuidado especial para
              <br />
              cada tipo de peça.
            </h2>
          </div>
          <p className="intro">
            Da roupa do dia a dia aos tecidos que exigem atenção especial, cada
            peça recebe o cuidado que precisa.
          </p>
        </div>
        <div className="services-layout">
          <figure className="service-photo">
            <img
              src="/images/tecidos.webp"
              width="1200"
              height="800"
              alt="Edredom branco, manta azul e tapete de fibras claras em uma composição ilustrativa"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Conforto que começa no cuidado.</figcaption>
          </figure>
          <div className="services-list">
            {business.services.map((title, index) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{descriptions[index]}</p>
                <a
                  className="text-link"
                  href={whatsappLink(
                    "Olá! Gostaria de solicitar um orçamento para lavagem de " +
                      title.toLocaleLowerCase("pt-BR") +
                      ".",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    "Pedir orçamento para " + title.toLocaleLowerCase("pt-BR")
                  }
                >
                  Pedir orçamento
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
