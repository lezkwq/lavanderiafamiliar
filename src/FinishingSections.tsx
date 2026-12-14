import business from "./data/business.json";
import { navigation, whatsappLink } from "./data/contact";
import { FooterSocialLinks } from "./SocialLinks";
function Stars() {
  return (
    <span className="stars" aria-label="5 de 5 estrelas">
      ★★★★★
    </span>
  );
}
export function FinishingSections() {
  return (
    <>
      <section className="about-section section" aria-labelledby="about-title">
        <div className="container about-layout">
          <div className="experience">
            <strong>{business.experienceYears}</strong>
            <span>
              anos de experiência.
              <br />O cuidado é Familiar.
            </span>
          </div>
          <div>
            <p className="eyebrow">PERTO DE VOCÊ, EM JARAGUÁ DO SUL</p>
            <h2 id="about-title">
              Cuidado de família,
              <br />
              experiência de verdade.
            </h2>
            <p>
              Há 17 anos, a Lavanderia Familiar faz parte da rotina de quem
              busca mais praticidade e cuidado com suas peças.
            </p>
            <p>
              Das roupas do dia a dia aos tapetes, cortinas, edredons e
              cobertores: cuidamos daquilo que faz parte da sua casa, com
              atendimento próximo e coleta e entrega.
            </p>
            <a
              className="text-link"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Converse com a nossa equipe
            </a>
          </div>
        </div>
      </section>
      <section
        id="avaliacoes"
        className="reviews-section section"
        aria-labelledby="reviews-title"
      >
        <div className="container reviews-layout">
          <div className="reviews-heading">
            <p className="eyebrow">HISTÓRIAS DE QUEM CONFIA</p>
            <h2 id="reviews-title">
              O cuidado que nossos
              <br />
              clientes percebem.
            </h2>
          </div>
          <div className="google-rating">
            <strong>{business.rating.toFixed(1).replace(".", ",")}</strong>
            <div>
              <Stars />
              <p>
                <b>{business.reviewCount} avaliações</b>
                <br />
                no Google
              </p>
            </div>
          </div>
          <figure className="featured-review">
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote>“{business.reviews[0].text}”</blockquote>
            <figcaption>
              <Stars />
              <strong>{business.reviews[0].name}</strong>
              <span>Avaliação no Google</span>
            </figcaption>
          </figure>
          <figure className="review-photo">
            <img
              src="/images/cortinas.webp"
              width="900"
              height="1125"
              alt="Camisa branca e cortinas ao sol, composição ilustrativa de tecidos"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Mais frescor. Mais conforto em casa.</figcaption>
          </figure>
          <div className="secondary-reviews">
            {business.reviews.slice(1).map((review) => (
              <figure key={review.name}>
                <Stars />
                <blockquote>“{review.text}”</blockquote>
                <figcaption>
                  <strong>{review.name}</strong>
                  <span>Avaliação no Google</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <a
            className="text-link google-link"
            href={business.maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver avaliações no Google
          </a>
        </div>
      </section>
      <section className="closing-section" aria-labelledby="closing-title">
        <div className="container closing-layout">
          <div>
            <p className="eyebrow">SUA ROTINA PODE SER MAIS LEVE</p>
            <h2 id="closing-title">
              Deixe o cuidado com
              <br />
              as suas peças
              <br />
              por nossa conta.
            </h2>
            <p>
              Fale com nossa equipe, solicite um orçamento e consulte a
              disponibilidade de coleta para o seu endereço.
            </p>
            <a
              className="button button-light"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar orçamento
            </a>
          </div>
          <div className="closing-photo">
            <img
              src="/images/cesto.webp"
              width="1000"
              height="1000"
              alt="Toalhas claras e azuis dobradas em um cesto, imagem ilustrativa"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
      <section
        id="contato"
        className="contact-section section"
        aria-labelledby="contact-title"
      >
        <div className="container contact-layout">
          <div className="contact-intro">
            <p className="eyebrow">LOCALIZAÇÃO E CONTATO</p>
            <h2 id="contact-title">
              A Familiar
              <br />
              pertinho de você.
            </h2>
            <p>
              Estamos no Jaraguá Esquerdo.
              <br />
              Venha nos visitar ou fale com a gente.
            </p>
            <a
              className="text-link"
              href={business.directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              Como chegar
            </a>
          </div>
          <div className="contact-details">
            <div>
              <h3>Venha nos conhecer</h3>
              <address>
                {business.address.streetAddress}
                <br />
                {business.address.neighborhood}
                <br />
                {business.address.addressLocality},{" "}
                {business.address.addressRegion}
                <br />
                CEP {business.address.postalCode}
              </address>
            </div>
            <div>
              <h3>Vamos conversar</h3>
              <a
                className="contact-phone"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {business.telephoneDisplay}
              </a>
              <a className="text-link" href={"tel:" + business.telephone}>
                Ligar para a lavanderia
              </a>
              <a
                className="instagram-link"
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                {business.instagramHandle}
              </a>
            </div>
            <div className="hours">
              <h3>Horários de atendimento</h3>
              <dl>
                {business.openingHours.map((day) => (
                  <div key={day.days}>
                    <dt>{day.days}</dt>
                    <dd>{day.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <a
              className="footer-signature"
              href="#inicio"
              aria-label="Lavanderia Familiar início"
            >
              <img
                src="/brand/familiar-footer.png"
                width="448"
                height="370"
                alt="Lavanderia Familiar"
              />
            </a>
            <p>
              Cuidado com suas peças.
              <br />
              Leveza para sua rotina.
            </p>
            <nav aria-label="Navegação do rodapé">
              {navigation.slice(1).map(([label, href]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
            <FooterSocialLinks />
          </div>
          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} {business.name}.
            </p>
            <p>Jaraguá do Sul · Santa Catarina</p>
            <span className="image-note">Imagens de tecidos ilustrativas.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
