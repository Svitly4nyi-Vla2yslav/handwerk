import { DeveloperCredit } from '../DeveloperCredit';
import { company, mainServices, navigation } from '../data/siteContent';
import { BrandMark, BrandText } from '../styles/primitives';
import {
  FooterBottom,
  FooterBrand,
  FooterCopy,
  FooterGrid,
  FooterListWrap,
  FooterShell,
  FooterTitle
} from '../styles/shell.styles';

/**
 * Збирає нижню навігацію з даних компанії, переліку послуг і основного меню.
 * Компонент повертає контактні та якірні посилання без локального стану чи побічних ефектів.
 */
export function Footer() {
  return (
    <FooterShell>
      <FooterGrid>
        <div>
          <FooterBrand href="#start">
            <BrandMark>NW</BrandMark>
            <BrandText>
              <strong>{company.name}</strong>
              <span>{company.claim}</span>
            </BrandText>
          </FooterBrand>
          <FooterCopy>
            Moderner SHK-Auftritt für Heizung, Sanitär, Wärmepumpen, Wartung und Reparatur im Raum
            Hildesheim.
          </FooterCopy>
        </div>

        <div>
          <FooterTitle>Kontakt</FooterTitle>
          <FooterListWrap>
            <ul>
              <li>
                <a href={company.phoneHref}>{company.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>{company.addressLine1}</li>
              <li>{company.addressLine2}</li>
              <li>{company.openingHours}</li>
            </ul>
          </FooterListWrap>
        </div>

        <div>
          <FooterTitle>Leistungen</FooterTitle>
          <FooterListWrap>
            <ul>
              {/* Перелік послуг походить зі спільної конфігурації; service.id одночасно є якірною адресою та стабільним ключем. */}
              {mainServices.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`}>{service.eyebrow}</a>
                </li>
              ))}
            </ul>
          </FooterListWrap>
        </div>

        <div>
          <FooterTitle>Navigation</FooterTitle>
          <FooterListWrap>
            <ul>
              {/* Основне меню повторно використовує ті самі href, що й header, тому ключ не залежить від перекладеного підпису. */}
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href="#kontaktformular">Angebot anfragen</a>
              </li>
              <li>
                <a href="#rechtliches">Impressum / Datenschutz</a>
              </li>
            </ul>
          </FooterListWrap>
        </div>
      </FooterGrid>

      <FooterBottom id="rechtliches">
        <span>Demo-Adresse und Demo-Kontaktdaten können im nächsten Schritt ersetzt werden.</span>
        <span>Lokaler Fokus: Hildesheim und umliegende Orte.</span>
      </FooterBottom>
      <DeveloperCredit />
    </FooterShell>
  );
}
