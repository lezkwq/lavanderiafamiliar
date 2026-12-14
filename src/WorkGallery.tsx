import business from "./data/business.json";
import { whatsappLink } from "./data/contact";
export function WorkGallery() {
  return (
    <section
      id="coleta"
      className="collection-section"
      aria-labelledby="collection-title"
    >
      <div className="container collection-layout">
        <div className="collection-visual">
          <span className="collection-shape" aria-hidden="true" />
          <img
            src="/images/cesto.webp"
            width="1000"
            height="1000"
            alt="Cesto com toalhas e tecidos dobrados, imagem ilustrativa"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="collection-copy">
          <p className="eyebrow">COLETA E ENTREGA</p>
          <h2 id="collection-title">
            A gente busca.
            <br />A gente cuida.
            <br />
            <span>Você ganha tempo.</span>
          </h2>
          <p>
            Combine a coleta pelo WhatsApp e tenha a praticidade de receber suas
            peças de volta, limpas e bem cuidadas.
          </p>
          <div className="collection-days">
            <strong>Coleta grátis</strong>
            <span>às {business.collectionDays}</span>
          </div>
          <a
            className="button"
            href={whatsappLink(business.messages.collection)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Agendar coleta
          </a>
          <p className="fine-print">
            Consulte a disponibilidade para o seu endereço.
          </p>
        </div>
      </div>
    </section>
  );
}
