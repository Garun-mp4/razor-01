import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/components.css';
import '../styles/landing.css';
import { CONTACT_PHONE, CONTACT_PHONE_LINK, WHATSAPP_LINK, legalLinks } from '../shared/legal.js';
import { initAnimations } from './animations.js';
import { initLeadForms } from './form.js';
import { initNavigation } from './nav.js';

const whatsappIcon = `
  <svg class="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M20.5 3.45A11.74 11.74 0 0 0 12.12 0C5.6 0 .3 5.3.3 11.83c0 2.08.54 4.1 1.57 5.88L.2 24l6.43-1.63a11.84 11.84 0 0 0 5.49 1.39h.01c6.52 0 11.82-5.3 11.82-11.83a11.77 11.77 0 0 0-3.45-8.48Zm-8.38 18.2h-.01a9.83 9.83 0 0 1-5-1.37l-.36-.22-3.82.97 1.02-3.72-.24-.38a9.82 9.82 0 1 1 8.41 4.72Zm5.39-7.37c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.35.22-.65.07-.3-.15-1.28-.47-2.43-1.5-.9-.8-1.51-1.79-1.69-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.68-1.64-.93-2.25-.24-.59-.49-.51-.68-.52h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.52s1.08 2.92 1.23 3.12c.15.2 2.13 3.25 5.16 4.56.72.31 1.29.5 1.73.64.73.23 1.4.2 1.93.12.59-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
  </svg>`;

function renderFooter() {
  return `
    <footer class="footer landing-footer" aria-label="Подвал сайта">
      <div class="footer-brand">RAZOR / 01</div>
      <div class="footer-meta">HANDMADE OBJECT  ·  TRADITIONAL SHAVING</div>
      <div class="footer-docs">
        <div class="footer-docs-label">ДОКУМЕНТЫ</div>
        <a class="footer-doc-link" href="${legalLinks.privacy}">Политика конфиденциальности</a>
        <a class="footer-doc-link" href="${legalLinks.personalData}">Политика обработки персональных данных</a>
      </div>
    </footer>`;
}

function renderLanding() {
  const app = document.querySelector('#app');

  app.innerHTML = `
    <div class="landing-page">
      <section class="landing-section hero" id="top">
        <header class="site-nav" aria-label="Основная навигация">
          <a class="brand-lockup" href="#top" aria-label="RAZOR / 01 — наверх">
            <span class="brand-mark">RZ</span>
            <span class="brand-name">RAZOR / 01</span>
          </a>
          <nav class="nav-links" aria-label="Разделы страницы">
            <a class="nav-link" href="#history">ИСТОРИЯ</a>
            <a class="nav-link" href="#materials">МАТЕРИАЛЫ</a>
            <a class="nav-link" href="#details">ДЕТАЛИ</a>
          </nav>
          <button class="nav-menu-trigger" type="button" aria-expanded="false" aria-controls="mobile-menu">MENU +</button>
        </header>
        <div class="rule"></div>
        <div class="hero-body">
          <div class="hero-copy reveal">
            <div class="section-label">АВТОРСКИЙ ЭКЗЕМПЛЯР  /  01</div>
            <h1 class="display-heading">Вещь, которую хочется оставить</h1>
            <p class="body-copy">Опасная бритва ручной работы с рукоятью из натурального рога, клинком из ШХ15 и деталями из меди и латуни.</p>
            <a class="primary-button" href="#request">
              <span>Рассмотреть экземпляр</span>
              <span class="button-icon" aria-hidden="true">↗</span>
            </a>
            <div class="hero-meta" aria-label="Материалы изделия">
              <div class="hero-meta__item"><span class="hero-meta__number">01</span><span class="hero-meta__value">НАТУРАЛЬНЫЙ РОГ</span></div>
              <div class="hero-meta__item"><span class="hero-meta__number">02</span><span class="hero-meta__value">ШХ15</span></div>
              <div class="hero-meta__item"><span class="hero-meta__number">03</span><span class="hero-meta__value">МЕДЬ / ЛАТУНЬ</span></div>
            </div>
          </div>
          <div class="hero-media reveal">
            <img src="/images/razor-hero.png" alt="Опасная бритва RAZOR / 01" width="720" height="500" fetchpriority="high" />
            <div class="hero-side-note">ONE OF ONE  ·  HANDMADE</div>
          </div>
        </div>
      </section>

      <section class="landing-section intro" aria-labelledby="intro-title">
        <div class="intro-copy reveal">
          <div class="section-label">02 / ТАКТИЛЬНОСТЬ</div>
          <h2 class="display-heading" id="intro-title">Не просто бритва.<br />Предмет ритуала.</h2>
          <p class="body-copy">Она начинается с материала — с естественного рисунка рога, который нельзя повторить. Продолжается в руке, в весе металла и в тихом движении механики.</p>
        </div>
        <div class="intro-image" role="img" aria-label="Мастер держит опасную бритву"></div>
      </section>

      <section class="landing-section materials" id="materials" aria-labelledby="materials-title">
        <div class="materials__header reveal">
          <div class="materials__bar">
            <div class="section-label">03 / МАТЕРИАЛЫ</div>
            <div class="materials__note">МАТЕРИАЛЫ, КОТОРЫЕ НЕ НУЖНО ОБЪЯСНЯТЬ</div>
          </div>
          <div class="materials__intro">
            <h2 class="display-heading" id="materials-title">Красота — в следах руки.</h2>
            <p class="body-copy materials__body materials__body--wide">Натуральный рог, сталь, медь и латунь. Четыре материала, собранные в одной спокойной форме.</p>
            <p class="body-copy materials__body materials__body--compact">Рог, сталь, медь и латунь — четыре материала в одной форме.</p>
          </div>
        </div>
        <div class="materials__tiles">
          <article class="material-tile reveal"><div class="material-tile__image" role="img" aria-label="Макро-фактура натурального рога"></div><div class="material-tile__caption"><div class="material-tile__number">01 / РОГ</div><div class="material-tile__description"><span class="material-tile__description--wide">Естественный рисунок. Каждый экземпляр неповторим.</span><span class="material-tile__description--compact">Естественный рисунок.</span></div></div></article>
          <article class="material-tile reveal"><div class="material-tile__image" role="img" aria-label="Латунные заклепки"></div><div class="material-tile__caption"><div class="material-tile__number">02 / ЛАТУНЬ</div><div class="material-tile__description"><span class="material-tile__description--wide">Точность креплений и тёплый блеск деталей.</span><span class="material-tile__description--compact">Точность креплений.</span></div></div></article>
          <article class="material-tile reveal"><div class="material-tile__image" role="img" aria-label="Шарнир и механика бритвы"></div><div class="material-tile__caption"><div class="material-tile__number">03 / МЕХАНИКА</div><div class="material-tile__description"><span class="material-tile__description--wide">Медь, сталь и шарнир, которые ощущаются рукой.</span><span class="material-tile__description--compact">Металл, который ощущается.</span></div></div></article>
        </div>
      </section>

      <section class="landing-section mechanics" id="details" aria-labelledby="mechanics-title">
        <div class="mechanics__header reveal"><div class="section-label">04 / МЕХАНИКА</div><h2 class="display-heading mechanics__heading" id="mechanics-title">Закрытая форма. Открытый характер.</h2></div>
        <div class="mechanics__gallery">
          <article class="mechanic-card reveal"><div class="mechanic-card__image" role="img" aria-label="Бритва в сложенном виде"></div><div class="mechanic-card__caption"><span class="mechanic-card__number">01</span><span class="mechanic-card__label">СЛОЖЕНА</span></div></article>
          <article class="mechanic-card reveal"><div class="mechanic-card__image" role="img" aria-label="Бритва в раскрытом виде"></div><div class="mechanic-card__caption"><span class="mechanic-card__number">02</span><span class="mechanic-card__label">РАСКРЫТА</span></div></article>
          <article class="mechanic-card reveal"><div class="mechanic-card__image" role="img" aria-label="Бритва в руке"></div><div class="mechanic-card__caption"><span class="mechanic-card__number">03</span><span class="mechanic-card__label">В РУКЕ</span></div></article>
        </div>
      </section>

      <section class="landing-section specifications" aria-labelledby="specifications-title">
        <div class="specifications-copy reveal">
          <div class="section-label">05 / ХАРАКТЕРИСТИКИ</div>
          <h2 class="display-heading" id="specifications-title">Сделана, чтобы<br />держать форму.</h2>
          <p class="body-copy">Классическая складная конструкция: клинок складывается внутрь рукояти и защищён при хранении.</p>
        </div>
        <div class="specifications-list reveal">
          <div class="spec-item"><span class="spec-item__label">ДЛИНА В СЛОЖЕННОМ ВИДЕ</span><span class="spec-item__value">18 см</span></div>
          <div class="spec-item"><span class="spec-item__label">ДЛИНА РУКОЯТИ</span><span class="spec-item__value">15,5 см</span></div>
          <div class="spec-item"><span class="spec-item__label">ДЛИНА КЛИНКА</span><span class="spec-item__value">16,8 см</span></div>
          <div class="spec-item"><span class="spec-item__label">МАТЕРИАЛ КЛИНКА</span><span class="spec-item__value">ШХ15</span></div>
        </div>
      </section>

      <section class="landing-section story" id="history" aria-labelledby="story-title">
        <div class="story-image" role="img" aria-label="Человек рассматривает опасную бритву"></div>
        <div class="story-copy reveal">
          <div class="section-label">06 / ИСТОРИЯ</div>
          <h2 class="display-heading" id="story-title">Её хочется<br />рассматривать.</h2>
          <p class="body-copy">Масштаб, фактура, блеск металла. Вещь раскрывается не сразу — и именно поэтому остаётся в памяти.</p>
          <div class="story-note"><span class="story-note__number">01</span><span class="story-note__copy">ЭКЗЕМПЛЯР<br />СОБРАННЫЙ ВРУЧНУЮ</span></div>
        </div>
      </section>

      <section class="landing-section final-cta" aria-labelledby="final-title">
        <div class="final-cta__copy reveal">
          <div class="section-label">07 / ЭКЗЕМПЛЯР</div>
          <h2 class="display-heading" id="final-title">Одна вещь.<br />Один характер.</h2>
          <p class="body-copy">Если вам близка эта эстетика, запросите подробности и актуальную стоимость экземпляра.</p>
        </div>
        <div class="final-cta__action reveal">
          <div class="final-cta__price">СТОИМОСТЬ  /  ПО ЗАПРОСУ</div>
          <a class="secondary-button" href="#request"><span>Запросить стоимость</span><span class="button-icon button-icon--outline" aria-hidden="true">↗</span></a>
          <div class="final-cta__contact">Ответим лично и расскажем об изделии.</div>
        </div>
      </section>

      <section class="landing-section request" id="request" aria-labelledby="request-title">
        <div class="request__copy reveal">
          <div class="section-label">08 / СВЯЗАТЬСЯ</div>
          <h2 class="display-heading" id="request-title">Оставьте заявку на экземпляр.</h2>
          <p class="body-copy">Расскажем о доступности, стоимости и доставке. Ответим лично и без обязательств.</p>
          <p class="request__note">Заявка попадёт в Telegram — мы свяжемся с вами в удобном формате.</p>
        </div>
        <div class="form-panel reveal">
          <div class="form-panel__header"><span class="form-panel__title">ЗАПРОС НА ЭКЗЕМПЛЯР</span><span class="form-panel__meta">TELEGRAM / DIRECT</span></div>
          <form class="lead-form" novalidate>
            <div class="form-fields">
              <div class="field" data-field="name"><label class="form-label" for="name">ВАШЕ ИМЯ</label><input class="form-input" id="name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="Ваше имя" required /><span class="field-error" aria-live="polite"></span></div>
              <div class="field" data-field="phone"><label class="form-label" for="phone">ТЕЛЕФОН</label><input class="form-input" id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="24" placeholder="+7 900 000-00-00" required /><span class="field-error" aria-live="polite"></span></div>
              <div class="field" data-field="question"><label class="form-label" for="question">ВАШ ВОПРОС</label><textarea class="form-input" id="question" name="question" maxlength="1000" placeholder="Стоимость, доставка, наличие…"></textarea><span class="field-error" aria-live="polite"></span></div>
            </div>
            <label class="honeypot" aria-hidden="true">Компания<input name="company" tabindex="-1" autocomplete="off" /></label>
            <div class="consent" data-consent>
              <label class="consent-check" for="consent" aria-label="Согласие на обработку персональных данных"><input id="consent" name="consent" type="checkbox" required /><span class="consent-check__box" aria-hidden="true"></span></label>
              <label class="consent-copy" for="consent">Даю согласие на обработку моих персональных данных на условиях <a href="${legalLinks.consent}">Согласия на обработку персональных данных</a> и подтверждаю ознакомление с <a href="${legalLinks.privacy}">Политикой конфиденциальности</a> и <a href="${legalLinks.personalData}">Политикой обработки персональных данных</a>.</label>
            </div>
            <button class="form-submit" type="submit" disabled>Отправить заявку <span aria-hidden="true">↗</span></button>
            <div class="form-status" data-form-status role="status" aria-live="polite"></div>
          </form>
          <div class="direct-contact"><div><div class="direct-contact__label">ИЛИ НАПИШИТЕ НАПРЯМУЮ</div><a class="phone-number" href="${CONTACT_PHONE_LINK}">${CONTACT_PHONE}</a></div><a class="whatsapp-button" href="${WHATSAPP_LINK}" target="_blank" rel="noreferrer noopener">${whatsappIcon}<span>Написать в WhatsApp</span></a></div>
        </div>
      </section>

      ${renderFooter()}
    </div>
    <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
      <nav class="mobile-menu__inner" aria-label="Мобильная навигация">
        <a class="mobile-menu__link" href="#history"><span>01</span> История</a>
        <a class="mobile-menu__link" href="#materials"><span>02</span> Материалы</a>
        <a class="mobile-menu__link" href="#details"><span>03</span> Детали</a>
        <a class="mobile-menu__link" href="#request"><span>04</span> Заявка</a>
      </nav>
    </div>`;

  initNavigation();
  initLeadForms();
  initAnimations();
}

renderLanding();
