// app/terms/content.ts
// All text of the page lives here. Section order is identical in every language,
// so the ids below are shared and each language only supplies title + blocks.

export type Lang = "en" | "es" | "ro" | "it" | "de";

export type Block = string | { list: string[] } | { steps: string[] };

export type Section = { title: string; blocks: Block[] };

export type UI = {
  pageTitle: string;
  intro: string;
  lastUpdated: string;
  topics: string;
  language: string;
  freelancerLink: string;
  backToServices: string;
};

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "ro", label: "Română" },
  { code: "it", label: "Italiano" },
  { code: "de", label: "Deutsch" },
];

export const FREELANCER_TERMS_URL = "https://www.freelancer.com/about/terms";

export const SECTION_IDS = [
  "how-it-works",
  "things-to-know",
  "privacy",
  "subscription",
  "managed-hosting",
  "managed-database",
  "support",
  "services-scope",
  "fees-payment",
  "subscriber-benefits",
  "support-rules",
  "late-payments",
  "refunds",
  "code-ownership",
  "client-content",
  "domains-third-party",
  "security-backups",
  "portfolio-publicity",
  "confidentiality",
  "termination",
  "limitation-of-liability",
] as const;

export const UI_TEXT: Record<Lang, UI> = {
  en: {
    pageTitle: "How we work together",
    intro:
      "Everything you should know before we start: how a project runs, what is included, how payments work and what happens if something goes wrong. Short, plain and in one place.",
    lastUpdated: "Last updated: November 2026",
    topics: "Topics",
    language: "Language",
    freelancerLink: "Read the Freelancer.com User Agreement",
    backToServices: "Back to services",
  },
  es: {
    pageTitle: "Cómo trabajamos juntos",
    intro:
      "Todo lo que debes saber antes de empezar: cómo funciona un proyecto, qué incluye, cómo se realizan los pagos y qué ocurre si algo sale mal. Breve, claro y en un solo lugar.",
    lastUpdated: "Última actualización: noviembre de 2026",
    topics: "Temas",
    language: "Idioma",
    freelancerLink: "Leer el Acuerdo de usuario de Freelancer.com",
    backToServices: "Volver a servicios",
  },
  ro: {
    pageTitle: "Cum lucrăm împreună",
    intro:
      "Află cum primești o previzualizare, cum alegi un pachet cu preț fix, ce include găzduirea opțională și cum funcționează livrarea, rambursările și suportul.",
    lastUpdated: "Ultima actualizare: noiembrie 2026",
    topics: "Subiecte",
    language: "Limbă",
    freelancerLink: "Citește Acordul de utilizare Freelancer.com",
    backToServices: "Înapoi la servicii",
  },
  it: {
    pageTitle: "Come lavoriamo insieme",
    intro:
      "Tutto ciò che devi sapere prima di iniziare: come si svolge un progetto, cosa è incluso, come funzionano i pagamenti e cosa succede se qualcosa va storto. Breve, chiaro e in un unico posto.",
    lastUpdated: "Ultimo aggiornamento: novembre 2026",
    topics: "Argomenti",
    language: "Lingua",
    freelancerLink: "Leggi il Contratto d'uso di Freelancer.com",
    backToServices: "Torna ai servizi",
  },
  de: {
    pageTitle: "So arbeiten wir zusammen",
    intro:
      "Alles, was Sie vor dem Start wissen sollten: wie ein Projekt abläuft, was enthalten ist, wie Zahlungen funktionieren und was bei Problemen passiert. Kurz, klar und an einem Ort.",
    lastUpdated: "Zuletzt aktualisiert: November 2026",
    topics: "Themen",
    language: "Sprache",
    freelancerLink: "Freelancer.com-Nutzungsvereinbarung lesen",
    backToServices: "Zurück zu den Leistungen",
  },
};

export const SECTIONS: Record<Lang, Section[]> = {
  // ───────────────────────────── ENGLISH ─────────────────────────────
  en: [
    {
      title: "What will happen when you work with me",
      blocks: [
        "Every project follows a clear path, from your first message to delivery.",
        {
          steps: [
            "Send me your business details and website requirements.",
            "I create a limited demo at no charge so you can review the visual style and direction. It is a preview only and does not include the complete source code.",
            "If you like the direction, order the suitable fixed-price package as a Freelancer.com service and pay through the platform’s order process.",
            "I build the complete website, show you the result and make the adjustments included in your package.",
            "After you approve the final result, I send you an archive of the website files if you do not choose hosting. If you choose Hosting & Maintenance, I publish the website and provide the hosting service.",
            "You have 14 calendar days from delivery to use the commercial return guarantee described in the Refunds section.",
          ],
        },
      ],
    },    {
      title: "Things to know",
      blocks: [
        "Each website package is a Freelancer.com service with one fixed price. You order the package shown in the listing; I do not set up a separate staged payment plan.",
        "For orders placed on Freelancer.com, the order, communication and payment follow the User Agreement, Code of Conduct and platform rules. Freelancer.com’s rules take priority if they conflict with this page.",
        "An order started on Freelancer.com must not be moved off the platform to avoid its fees. If you contact me outside Freelancer.com, for example after finding my business on Google Maps, and then order a listed service there, the order and payment must follow Freelancer.com’s current rules.",
        "I work as an independent service provider, not as your employee. The terms accepted when you place the order apply, subject to Freelancer.com’s rules and applicable law.",
      ],
    },    {
      title: "Privacy",
      blocks: [
        "I only collect what I need to do the job: your name, contact details, business information and the content you send me for your website.",
        "I use it only to deliver and support your project. I never sell it. I share it only with the services strictly needed to run your website (for example the hosting provider and domain registrar) and with Freelancer.com, which handles it under its own Privacy Policy.",
        "You can ask me at any time for a copy of your data or for it to be deleted. I may keep what the law or Freelancer.com requires me to keep.",
        "You are responsible for the legal notices your own website needs (for example a privacy policy or cookie notice). If you provide the text, I will add it.",
      ],
    },
    {
      title: "Subscription",
      blocks: [
        "Hosting & Maintenance is optional and billed monthly. You do not need a subscription to order a website package.",
        "You can cancel at any time without a long-term contract. Cancellation takes effect at the end of the month you have already paid for.",
        "For orders and client relationships handled through Freelancer.com, subscription communication and payment must follow the platform’s rules and the payment methods it makes available. Do not use off-platform payment to avoid fees.",
        "If you cancel, the website and paid files remain yours. On request, I will provide the website archive for hosting elsewhere, subject to the Refunds and Code Ownership sections.",
      ],
    },    {
      title: "Managed hosting",
      blocks: [
        "Your website runs on professional infrastructure that I set up and manage. This includes deployment, an HTTPS security certificate, uptime monitoring and technical updates.",
        "I work to keep your website online at all times, but I cannot promise uninterrupted service, because hosting depends on third-party providers.",
        "Hosting is provided on an as-available basis through third-party infrastructure. No 100% uptime or service-level guarantee applies unless we expressly agree to one in writing. Any non-waivable rights under applicable law remain unaffected.",
      ],
    },
    {
      title: "Managed database",
      blocks: [
        "If your website needs to store information (for example bookings, form messages or editable content), I set up, host, secure and back up the database for you.",
        "Access is restricted, the data stays yours, and I can export it for you on request. A database is only included when your website actually needs one.",
      ],
    },
    {
      title: "Support",
      blocks: [
        {
          list: [
            "Clients with an active subscription receive priority support seven days a week, including outside standard hours for urgent technical issues and quick changes.",
            "Priority means requests are handled ahead of routine requests. It does not mean instant availability, unlimited work or that every change is free.",
            "Without an active subscription, I respond Monday to Friday, 8:00 a.m. to 12:00 p.m. Romania time.",
            "Code changes, new features and work outside the package or subscription are quoted separately. I will tell you the price and wait for your approval before starting.",
          ],
        },
      ],
    },    {
      title: "Services and scope",
      blocks: [
        {
          list: [
            "Starter Website: a professional one-page website for getting your business online quickly.",
            "Growth Website: up to three pages, advanced SEO, analytics and a sitemap.",
            "Business Website: up to ten pages, full SEO, Google Maps integration, analytics, advanced performance work and custom functionality.",
            "Hosting & Maintenance: a managed service that keeps your website online, secure and up to date after development.",
          ],
        },
        "Only what is written in your order is included. Extra pages, new features or a redesign are quoted separately before any work begins.",
      ],
    },
    {
      title: "Project fee and payment",
      blocks: [
        "Each website package has one fixed price shown in its Freelancer.com service listing. You purchase the selected package at its listed price.",
        "Payment is made through the order and payment process shown by Freelancer.com for that service. Follow the platform’s instructions; the package price remains the fixed price shown in the listing.",
        "Platform fees and any applicable taxes are separate from my service price and are set by Freelancer.com or the relevant authorities. I will not request off-platform payment to avoid fees.",
      ],
    },    {
      title: "What I provide for subscribed clients",
      blocks: [
        {
          list: [
            "Website hosting and an active HTTPS certificate, if included in your selected plan.",
            "Routine monitoring and technical or security updates within the plan’s scope.",
            "Regular backups and restoration according to the plan’s schedule and retention period.",
            "Managed database service if your website uses one and the plan includes it.",
            "Small content updates such as text, photos, opening hours or prices, within reasonable limits.",
            "Priority support seven days a week, including outside standard hours for urgent technical issues and quick changes.",
          ],
        },
        "New pages, features, redesigns, substantial interventions and third-party provider costs are not included unless the listing expressly says so.",
      ],
    },    {
      title: "Support rules",
      blocks: [
        "Send your request through Freelancer.com chat when the project or subscription is handled there. Include the page address, a short description of the issue and a screenshot if possible.",
        {
          list: [
            "Covered by the subscription when included in your plan: assessing technical issues, correcting errors caused by my work and small content changes.",
            "Quoted separately: code changes, new features, redesigns and issues caused by someone else’s changes or an external service.",
            "Priority support is available seven days a week. For urgent issues, describe the impact and what is not working; I will prioritize my response based on severity and availability.",
          ],
        },
        "I will explain any additional cost and get your approval before starting chargeable work.",
      ],
    },    {
      title: "What happens after late payments",
      blocks: [
        "If a hosting subscription payment is late, I will notify you in Freelancer.com chat. The time limits below run from the payment due date:",
        {
          steps: [
            "After 7 calendar days without payment, I may temporarily suspend hosting and the website may go offline until the overdue amount is paid.",
            "If payment is still outstanding 30 calendar days after the due date, I will close the hosting service and make an archived copy of the website available for download for 14 calendar days.",
            "After those 14 days, I will delete the archive from my active systems. Technical backups may be removed through their normal overwrite cycle, and records I am legally required to retain are not affected.",
          ],
        },
        "Development orders and their payments are handled under the accepted order and Freelancer.com processes. I will not place public non-payment banners or notices on your website.",
      ],
    },    {
      title: "Refunds",
      blocks: [
        "I offer a commercial 14-calendar-day return guarantee from delivery of the website. If you are not satisfied, we will first discuss adjustments within the original requirements and purchased package. If we cannot bring the result into line with the agreed original specifications, you may request a refund within that period through Freelancer.com’s process.",
        "Refund requests for orders paid through Freelancer.com are submitted and handled under the platform’s process and rules. A payment is not automatically refundable merely because it has been approved or released; this guarantee, Freelancer.com’s procedures and any mandatory legal rights apply.",
        "If a full refund is granted, the temporary right to use the website and refunded materials ends. You must take the website offline, delete local copies, and stop using the refunded code, design and materials, except for materials in which you hold independent rights.",
      ],
    },    {
      title: "Code ownership",
      blocks: [
        "The free demo is a limited preview and remains my exclusive property. It does not include the complete source code, and you may not copy, publish, modify or use it unless you purchase the corresponding package.",
        "After delivery, you may use the website during the 14-day guarantee period only to evaluate it and check it against the agreed requirements. Ownership of custom code transfers to you after the package is paid in full and the 14-day period ends without a confirmed refund request.",
        "If you receive a full refund, your right to use the refunded materials ends as described in the Refunds section, and the website and files must be deleted and no longer used.",
        "Open-source components, libraries, fonts and third-party materials remain subject to their own licences. Pre-existing tools and reusable components remain mine; I grant you the rights needed to use the delivered website for its intended purpose, subject to those licences.",
      ],
    },    {
      title: "Client content and responsibility",
      blocks: [
        "You must give me legitimate content for your website: texts, images, logos and anything else you want published.",
        "You confirm that you own it or have permission to use it. I am not responsible for copyrighted material or anything illegal that you provide, and the responsibility is yours. I may refuse to publish content that breaks the law.",
      ],
    },
    {
      title: "Domain names and third-party services",
      blocks: [
        "Your domain name is bought and renewed by you, preferably in your own name, at a registrar of your choice. I can help you connect it to your website.",
        "Services such as Google Maps, analytics, booking tools or email have their own terms, prices and downtime. I am not responsible for changes or failures on their side.",
      ],
    },
    {
      title: "Hosting, security and backups",
      blocks: [
        "I use HTTPS, keep the software up to date and restrict access to your website's systems. For subscribed clients, I also keep regular backups and restore them when needed.",
        "No system is 100% secure, so I cannot guarantee that nothing will ever go wrong. Please keep your passwords private and tell me immediately if you suspect unauthorised access.",
        "If you are not subscribed, hosting, security and backups are your responsibility after I hand the website over.",
      ],
    },
    {
      title: "Portfolio and publicity",
      blocks: [
        "I may show the completed website in my portfolio and state that I built it, unless you ask me in writing before project completion not to publish it. I will not add a banner, credit or “made by” text to your website.",
        "Freelancer.com may separately display project descriptions or materials under its own User Agreement and policies.",
      ],
    },
    {
      title: "Confidentiality",
      blocks: [
        "We both agree to handle the information the other shares with care. That includes business details, customer data, access credentials and files.",
        "Neither of us may leak or share it with anyone, except when the law requires it or when it is needed to deliver the service, such as with the hosting provider.",
      ],
    },
    {
      title: "Ending or pausing a project",
      blocks: [
        "I may decline an order or pause or end work if a request appears unlawful or violates Freelancer.com’s rules, or if essential information, materials or approvals are missing for more than 14 calendar days. Where practical, I will contact you through Freelancer.com first and allow a reasonable time to respond.",
        "Any cancellation, pause, refund or handover follows the accepted order, platform procedures and applicable law. This does not cancel payment for work already completed or replace Freelancer.com’s dispute process.",
      ],
    },    {
      title: "Limitation of liability",
      blocks: [
        "To the maximum extent permitted by applicable law, my total liability for direct loss arising from a specific project will not exceed the amount you paid for that project. For a hosting subscription, it will not exceed the subscription fees you paid for the three months immediately before the event giving rise to the claim.",
        "To the maximum extent permitted by law, I am not liable for indirect or consequential loss, loss of profit, business interruption, or loss of data caused by a third-party provider or service. Nothing in this section excludes or limits liability that cannot legally be excluded or limited, or overrides Freelancer.com’s terms or a decision under its dispute process.",
      ],
    },

  ],

  // ───────────────────────────── ESPAÑOL ─────────────────────────────
  es: [
    {
      title: "Qué ocurrirá cuando trabajes conmigo",
      blocks: [
        "Cada proyecto sigue un proceso claro, desde tu primer mensaje hasta la entrega.",
        {
          steps: [
            "Envíame los datos de tu negocio y los requisitos del sitio web.",
            "Prepararé gratis una demostración limitada para que veas el estilo y la dirección visual. Es solo una vista previa y no incluye el código fuente completo.",
            "Si te gusta la propuesta, compra el paquete adecuado con precio fijo como servicio en Freelancer.com y paga mediante el proceso de pedido de la plataforma.",
            "Desarrollo el sitio completo, te muestro el resultado y realizo los ajustes incluidos en el paquete.",
            "Cuando apruebes el resultado final, te envío un archivo comprimido con los archivos del sitio si no eliges alojamiento. Si eliges Hosting & Maintenance, publico el sitio y presto el servicio de alojamiento.",
            "Tienes 14 días naturales desde la entrega para usar la garantía comercial de devolución descrita en la sección Reembolsos.",
          ],
        },
      ],
    },    {
      title: "Cosas que debes saber",
      blocks: [
        "Cada paquete web es un servicio de Freelancer.com con un único precio fijo. Compras el paquete indicado en el anuncio; no establezco un plan de pagos por etapas separado.",
        "Los pedidos realizados en Freelancer.com, la comunicación y el pago siguen el Acuerdo de usuario, el Código de conducta y las reglas de la plataforma. Las reglas de Freelancer.com prevalecen si contradicen esta página.",
        "Un pedido iniciado en Freelancer.com no debe trasladarse fuera de la plataforma para evitar sus comisiones. Si me contactas fuera de Freelancer.com, por ejemplo tras encontrar mi negocio en Google Maps, y luego compras allí un servicio anunciado, el pedido y el pago deben cumplir las reglas vigentes de Freelancer.com.",
        "Trabajo como prestador independiente, no como tu empleado. Se aplican las condiciones aceptadas al realizar el pedido, junto con las reglas de Freelancer.com y la legislación aplicable.",
      ],
    },    {
      title: "Privacidad",
      blocks: [
        "Solo recojo lo necesario para hacer el trabajo: tu nombre, datos de contacto, información del negocio y el contenido que me envías para tu sitio web.",
        "Lo uso únicamente para entregar y dar soporte a tu proyecto. Nunca lo vendo. Solo lo comparto con los servicios estrictamente necesarios para que tu sitio funcione (por ejemplo, el proveedor de alojamiento y el registrador de dominios) y con Freelancer.com, que lo trata según su propia Política de privacidad.",
        "Puedes pedirme en cualquier momento una copia de tus datos o que los elimine. Puedo conservar lo que la ley o Freelancer.com me obliguen a conservar.",
        "Tú eres responsable de los avisos legales que necesite tu sitio web (por ejemplo, una política de privacidad o un aviso de cookies). Si me das el texto, lo añado.",
      ],
    },
    {
      title: "Suscripción",
      blocks: [
        "Hosting & Maintenance es opcional y se factura mensualmente. No necesitas suscribirte para comprar un paquete web.",
        "Puedes cancelar cuando quieras, sin contrato de larga duración. La cancelación entra en vigor al final del mes que ya hayas pagado.",
        "Para pedidos y relaciones con clientes gestionados por Freelancer.com, la comunicación y el pago de la suscripción deben seguir las reglas de la plataforma y los métodos de pago que ofrezca. No uses pagos externos para evitar comisiones.",
        "Si cancelas, el sitio y los archivos pagados siguen siendo tuyos. Si lo solicitas, te entregaré el archivo del sitio para alojarlo en otro lugar, según las secciones Reembolsos y Propiedad del código.",
      ],
    },    {
      title: "Alojamiento gestionado",
      blocks: [
        "Tu sitio web funciona en una infraestructura profesional que yo configuro y gestiono. Incluye el despliegue, un certificado de seguridad HTTPS, la monitorización de disponibilidad y las actualizaciones técnicas.",
        "Trabajo para mantener tu sitio en línea en todo momento, pero no puedo prometer un servicio sin interrupciones, porque el alojamiento depende de proveedores externos.",
        "El alojamiento se proporciona según la disponibilidad de la infraestructura de terceros. No se garantiza un tiempo de actividad del 100 % ni un acuerdo de nivel de servicio, salvo que lo acordemos expresamente por escrito. Se mantienen los derechos irrenunciables reconocidos por la ley aplicable.",
      ],
    },
    {
      title: "Base de datos gestionada",
      blocks: [
        "Si tu sitio web necesita guardar información (por ejemplo, reservas, mensajes de formularios o contenido editable), yo configuro, alojo, protejo y hago copias de seguridad de la base de datos.",
        "El acceso está restringido, los datos siguen siendo tuyos y puedo exportarlos si me lo pides. Solo se incluye una base de datos cuando tu sitio realmente la necesita.",
      ],
    },
    {
      title: "Soporte",
      blocks: [
        {
          list: [
            "Los clientes con una suscripción activa reciben soporte prioritario los siete días de la semana, también fuera del horario habitual para urgencias técnicas y cambios rápidos.",
            "Prioritario significa que las solicitudes se atienden antes que las rutinarias. No significa disponibilidad instantánea, trabajo ilimitado ni que todos los cambios sean gratuitos.",
            "Sin una suscripción activa, respondo de lunes a viernes, de 8:00 a 12:00, hora de Rumanía.",
            "Los cambios de código, nuevas funciones y trabajos fuera del paquete o suscripción se presupuestan por separado. Te indicaré el precio y esperaré tu aprobación antes de empezar.",
          ],
        },
      ],
    },    {
      title: "Servicios y alcance",
      blocks: [
        {
          list: [
            "Starter Website: un sitio web profesional de una página para poner tu negocio en línea rápidamente.",
            "Growth Website: hasta tres páginas, SEO avanzado, analítica y mapa del sitio.",
            "Business Website: hasta diez páginas, SEO completo, integración con Google Maps, analítica, trabajo avanzado de rendimiento y funcionalidades a medida.",
            "Hosting & Maintenance: un servicio gestionado que mantiene tu sitio en línea, seguro y actualizado después del desarrollo.",
          ],
        },
        "Solo está incluido lo que figura en tu pedido. Las páginas extra, las nuevas funciones o un rediseño se presupuestan por separado antes de empezar.",
      ],
    },
    {
      title: "Precio del proyecto y pago",
      blocks: [
        "Cada paquete tiene un único precio fijo indicado en el anuncio del servicio de Freelancer.com. Compras el paquete seleccionado al precio publicado.",
        "El pago se realiza mediante el proceso de pedido y pago que Freelancer.com muestre para ese servicio. Sigue las instrucciones de la plataforma; el precio del paquete sigue siendo el precio fijo indicado en el anuncio.",
        "Las comisiones de la plataforma y los impuestos aplicables son independientes del precio del servicio y los fija Freelancer.com o la autoridad correspondiente. No solicitaré pagos externos para evitar comisiones.",
      ],
    },    {
      title: "Qué ofrezco a los clientes suscritos",
      blocks: [
        {
          list: [
            "Alojamiento del sitio y certificado HTTPS activo, si están incluidos en el plan elegido.",
            "Supervisión y actualizaciones técnicas o de seguridad habituales dentro del plan.",
            "Copias de seguridad y restauración según el calendario y el periodo de conservación del plan.",
            "Gestión de la base de datos si el sitio la utiliza y el plan la incluye.",
            "Pequeños cambios de contenido, como textos, fotos, horarios o precios, dentro de límites razonables.",
            "Soporte prioritario los siete días de la semana, también fuera del horario habitual para urgencias técnicas y cambios rápidos.",
          ],
        },
        "Las páginas nuevas, funciones, rediseños, intervenciones importantes y costes de terceros no están incluidos salvo que el anuncio lo indique expresamente.",
      ],
    },    {
      title: "Normas de soporte",
      blocks: [
        "Envía tu solicitud por el chat de Freelancer.com cuando el proyecto o suscripción se gestione allí. Incluye la dirección de la página, una descripción breve y una captura si puedes.",
        {
          list: [
            "Incluido si tu plan lo contempla: revisar problemas técnicos, corregir errores causados por mi trabajo y realizar pequeños cambios de contenido.",
            "Se presupuesta aparte: cambios de código, funciones nuevas, rediseños y problemas causados por cambios de otras personas o servicios externos.",
            "El soporte prioritario está disponible los siete días de la semana. Para una urgencia, explica el impacto y qué no funciona; priorizaré la respuesta según la gravedad y mi disponibilidad.",
          ],
        },
        "Te informaré de cualquier coste adicional y esperaré tu aprobación antes de iniciar el trabajo facturable.",
      ],
    },    {
      title: "Qué ocurre con los pagos atrasados",
      blocks: [
        "Si se retrasa el pago de la suscripción de alojamiento, te avisaré por el chat de Freelancer.com. Los plazos siguientes se cuentan desde la fecha de vencimiento:",
        {
          steps: [
            "Tras 7 días naturales sin pago, puedo suspender temporalmente el alojamiento y el sitio puede quedar fuera de línea hasta que se pague el importe pendiente.",
            "Si siguen pasando 30 días naturales desde el vencimiento sin pago, cerraré el servicio y dejaré disponible una copia archivada del sitio para descargar durante 14 días naturales.",
            "Al terminar esos 14 días, borraré el archivo de mis sistemas activos. Las copias técnicas pueden eliminarse en su ciclo normal de sobrescritura y se conservarán los registros que exija la ley.",
          ],
        },
        "Los pedidos de desarrollo y sus pagos se gestionan según el pedido aceptado y los procesos de Freelancer.com. No publicaré banners ni avisos públicos de impago en tu sitio.",
      ],
    },    {
      title: "Reembolsos",
      blocks: [
        "Ofrezco una garantía comercial de devolución de 14 días naturales desde la entrega del sitio. Si no estás satisfecho, primero hablaremos de ajustes dentro de los requisitos iniciales y del paquete comprado. Si no podemos adaptar el resultado a las especificaciones originales acordadas, puedes solicitar el reembolso dentro de ese plazo mediante el proceso de Freelancer.com.",
        "Las solicitudes de reembolso de pedidos pagados en Freelancer.com se presentan y resuelven según los procesos y reglas de la plataforma. Que un pago haya sido aprobado o liberado no lo hace automáticamente reembolsable; se aplican esta garantía, los procesos de Freelancer.com y los derechos legales obligatorios.",
        "Si se concede un reembolso completo, termina el derecho temporal a utilizar el sitio y los materiales reembolsados. Debes retirar el sitio de internet, borrar las copias locales y dejar de usar el código, diseño y materiales reembolsados, salvo los materiales sobre los que tengas derechos independientes.",
      ],
    },    {
      title: "Propiedad del código",
      blocks: [
        "La demostración gratuita es una vista previa limitada y sigue siendo de mi propiedad exclusiva. No incluye el código fuente completo y no puedes copiarla, publicarla, modificarla ni utilizarla si no compras el paquete correspondiente.",
        "Tras la entrega, puedes usar el sitio durante el periodo de garantía de 14 días solo para evaluarlo y comprobarlo frente a los requisitos acordados. La propiedad del código personalizado se transfiere después del pago completo del paquete y cuando termina el plazo de 14 días sin una solicitud de reembolso confirmada.",
        "Si recibes un reembolso completo, termina tu derecho a utilizar los materiales reembolsados, según la sección Reembolsos, y debes borrar el sitio y los archivos y dejar de usarlos.",
        "Los componentes de código abierto, bibliotecas, fuentes y materiales de terceros conservan sus propias licencias. Las herramientas y componentes reutilizables que ya tenía siguen siendo míos; te concedo los derechos necesarios para usar el sitio entregado según su finalidad, respetando esas licencias.",
      ],
    },    {
      title: "Contenido del cliente y responsabilidad",
      blocks: [
        "Debes darme contenido legítimo para tu sitio web: textos, imágenes, logotipos y cualquier otra cosa que quieras publicar.",
        "Confirmas que es tuyo o que tienes permiso para usarlo. No soy responsable del material con derechos de autor ni de nada ilegal que me proporciones; la responsabilidad es tuya. Puedo negarme a publicar contenido que infrinja la ley.",
      ],
    },
    {
      title: "Dominios y servicios de terceros",
      blocks: [
        "Tú compras y renuevas tu nombre de dominio, preferiblemente a tu nombre, en el registrador que elijas. Puedo ayudarte a conectarlo con tu sitio web.",
        "Servicios como Google Maps, analítica, herramientas de reservas o correo tienen sus propios términos, precios e interrupciones. No soy responsable de cambios o fallos por su parte.",
      ],
    },
    {
      title: "Alojamiento, seguridad y copias de seguridad",
      blocks: [
        "Uso HTTPS, mantengo el software actualizado y restrinjo el acceso a los sistemas de tu sitio web. Para los clientes suscritos, además hago copias de seguridad periódicas y las restauro cuando hace falta.",
        "Ningún sistema es 100 % seguro, por lo que no puedo garantizar que nunca falle nada. Mantén tus contraseñas en privado y avísame de inmediato si sospechas un acceso no autorizado.",
        "Si no estás suscrito, el alojamiento, la seguridad y las copias de seguridad son tu responsabilidad una vez que te entrego el sitio web.",
      ],
    },
    {
      title: "Portafolio y publicidad",
      blocks: [
        "Puedo mostrar el sitio terminado en mi portafolio y decir que lo desarrollé, salvo que me pidas por escrito antes de finalizar el proyecto que no lo publique. No añadiré banners, créditos ni textos de “creado por mí” a tu sitio.",
        "Freelancer.com puede mostrar por separado descripciones o materiales del proyecto conforme a su propio Acuerdo de usuario y sus políticas.",
      ],
    },
    {
      title: "Confidencialidad",
      blocks: [
        "Ambos nos comprometemos a tratar con cuidado la información que comparte la otra parte. Incluye datos del negocio, datos de clientes, credenciales de acceso y archivos.",
        "Ninguno de los dos puede filtrarla ni compartirla con nadie, salvo cuando lo exija la ley o sea necesario para prestar el servicio, por ejemplo con el proveedor de alojamiento.",
      ],
    },
    {
      title: "Finalización o pausa de un proyecto",
      blocks: [
        "Puedo rechazar un pedido o pausar o finalizar el trabajo si una solicitud parece ilegal o infringe las reglas de Freelancer.com, o si faltan datos, materiales o aprobaciones esenciales durante más de 14 días naturales. Cuando sea posible, primero te contactaré por Freelancer.com y te daré un plazo razonable para responder.",
        "Toda cancelación, pausa, reembolso o entrega se rige por el pedido aceptado, los procesos de la plataforma y la ley aplicable. Esto no anula el pago del trabajo ya realizado ni sustituye el proceso de disputas de Freelancer.com.",
      ],
    },    {
      title: "Limitación de responsabilidad",
      blocks: [
        "En la máxima medida permitida por la ley aplicable, mi responsabilidad total por daños directos derivados de un proyecto concreto no superará el importe que hayas pagado por ese proyecto. Para una suscripción de alojamiento, no superará las cuotas de suscripción pagadas durante los tres meses anteriores al hecho que origine la reclamación.",
        "En la máxima medida permitida por la ley, no respondo por daños indirectos o consecuenciales, pérdida de beneficios, interrupción del negocio ni pérdida de datos causada por un proveedor o servicio externo. Esta sección no excluye ni limita responsabilidades que legalmente no puedan excluirse o limitarse, ni prevalece sobre las condiciones o decisiones del proceso de disputas de Freelancer.com.",
      ],
    },

  ],

  // ───────────────────────────── ROMÂNĂ ─────────────────────────────
  ro: [
    {
      title: "Cum lucrăm împreună",
      blocks: [
        "Fiecare colaborare urmează pași simpli, de la cerințele tale până la livrarea site-ului.",
        {
          steps: [
            "Îmi trimiți detaliile afacerii și cerințele pentru site.",
            "Îți pregătesc gratuit o demonstrație limitată, ca să vezi stilul și direcția vizuală. Demo-ul este doar o previzualizare și nu include codul sursă complet.",
            "Dacă îți place direcția, alegi și comanzi pe Freelancer.com pachetul potrivit, la prețul fix afișat. Achitarea se face prin fluxul de comandă al platformei.",
            "Construiesc site-ul complet, îți arăt rezultatul și fac ajustările incluse în pachetul ales.",
            "După aprobarea rezultatului final, dacă nu alegi abonamentul de găzduire, îți predau arhiva cu fișierele site-ului. Dacă alegi Hosting & Maintenance, public site-ul online și mă ocup de găzduirea inclusă.",
            "Ai 14 zile calendaristice de la livrare pentru garanția comercială de retur descrisă la secțiunea «Rambursări».",
          ],
        },
      ],
    },
    {
      title: "Lucruri de știut",
      blocks: [
        "Comanda unui pachet este pentru un serviciu cu preț fix, afișat în oferta Freelancer.com. Nu împărțim pachetul în etape de lucru sau prețuri negociate separat.",
        "Pentru comenzile plasate pe Freelancer.com, comunicarea, comanda și plata respectă Acordul de utilizare, Codul de conduită și regulile platformei. Regulile Freelancer.com au prioritate dacă intră în conflict cu această pagină.",
        "Nu mutăm în afara Freelancer.com o comandă începută pe platformă și nu folosim plăți externe pentru a evita comisioanele. Dacă mă contactezi din afara platformei, de exemplu după ce m-ai găsit pe Google Maps, iar apoi comanzi un serviciu prin Freelancer.com, comanda și plata urmează regulile actuale ale platformei.",
        "Lucrez ca prestator independent, nu ca angajat. Pot actualiza această pagină; pentru fiecare comandă se aplică termenii acceptați la momentul comenzii, cu respectarea regulilor Freelancer.com și a legii aplicabile.",
      ],
    },
    {
      title: "Confidențialitate și date personale",
      blocks: [
        "Folosesc datele de contact, informațiile despre afacere și materialele trimise de tine doar pentru a pregăti demo-ul, a livra comanda și a oferi suportul convenit.",
        "Nu vând datele tale. Le pot transmite numai serviciilor necesare pentru proiect, precum furnizorul de găzduire sau registratorul domeniului, și platformei Freelancer.com, care le gestionează conform propriilor politici.",
        "Poți solicita accesul la datele pe care le păstrez sau ștergerea lor, în limitele obligațiilor legale și ale regulilor platformei. Nu trimite parole în chat; folosește invitații securizate cu acces limitat.",
        "Tu răspunzi de informările de confidențialitate și cookie-uri necesare pe site-ul tău. Dacă îmi furnizezi textele, le pot adăuga în limita pachetului ales.",
      ],
    },
    {
      title: "Abonamentul Hosting & Maintenance",
      blocks: [
        "Hosting & Maintenance este opțional și se plătește lunar. Nu ai nevoie de abonament ca să cumperi un pachet de site.",
        "Poți anula oricând, fără contract pe termen lung. Anularea intră în vigoare la sfârșitul perioadei lunare deja plătite.",
        "Pentru comenzile și relațiile comerciale administrate prin Freelancer.com, comunicarea și plata abonamentului trebuie să respecte regulile platformei și metodele de plată pe care aceasta le pune la dispoziție. Nu folosi o plată în afara platformei pentru a evita comisioane.",
        "Dacă anulezi, site-ul și fișierele plătite rămân ale tale. La cerere, îți predau arhiva site-ului pentru găzduire în altă parte, în condițiile secțiunilor «Rambursări» și «Drepturile asupra codului».",
      ],
    },
    {
      title: "Găzduire administrată",
      blocks: [
        "Dacă alegi abonamentul, configurez și administrez mediul de găzduire al site-ului. În funcție de plan, serviciul poate include publicarea site-ului, certificat HTTPS, monitorizare și actualizări tehnice uzuale.",
        "Găzduirea depinde de furnizori terți. Fac eforturi rezonabile pentru ca site-ul să fie disponibil, dar nu pot garanta funcționare neîntreruptă, uptime de 100% sau un SLA garantat, cu excepția cazului în care convenim expres altfel în scris.",
        "Serviciul se furnizează în funcție de disponibilitatea furnizorilor și a infrastructurii externe. Drepturile pe care legea nu permite să le excludem sau limităm rămân neafectate.",
      ],
    },
    {
      title: "Bază de date administrată",
      blocks: [
        "Dacă funcțiile site-ului au nevoie de o bază de date, o configurez și o administrez conform pachetului sau abonamentului ales. Nu orice site are nevoie de o bază de date.",
        "Accesul este limitat la ce este necesar pentru funcționare. Datele furnizate de tine rămân ale tale, iar la cerere pot pregăti un export, în limitele tehnice ale furnizorului și ale planului ales.",
        "Migrările importante, funcțiile noi și reparațiile cauzate de schimbări făcute de terți pot necesita un preț separat, acceptat înainte de începerea lucrului.",
      ],
    },
    {
      title: "Suport",
      blocks: [
        {
          list: [
            "Clienții cu abonament activ beneficiază de suport prioritar 7 zile din 7, inclusiv în afara orelor standard pentru urgențe tehnice și modificări rapide.",
            "Suportul prioritar înseamnă că solicitările sunt tratate cu prioritate; nu înseamnă disponibilitate instantanee, muncă nelimitată sau că orice modificare este inclusă gratuit.",
            "Clienții fără abonament: răspund de luni până vineri, între 08:00 și 12:00, ora României.",
            "Modificările de cod, funcțiile noi și lucrările în afara pachetului sau abonamentului se estimează separat. Îți comunic prețul și aștept acordul tău înainte să încep.",
          ],
        },
      ],
    },
    {
      title: "Servicii și domeniul pachetelor",
      blocks: [
        {
          list: [
            "Starter Website: site profesional de o pagină, pentru o prezență online simplă și rapidă.",
            "Growth Website: până la trei pagini, SEO avansat, analiză de trafic și sitemap, conform ofertei.",
            "Business Website: până la zece pagini, SEO complet, integrare Google Maps, analiză de trafic, optimizare de performanță și funcții personalizate, conform ofertei.",
            "Hosting & Maintenance: serviciu opțional de găzduire și întreținere după dezvoltare, în limitele abonamentului ales.",
          ],
        },
        "Este inclus doar ce descrie pachetul cumpărat. Pagini suplimentare, funcții noi, redesign sau integrări neincluse se cotează separat și se aprobă înainte de lucru.",
      ],
    },
    {
      title: "Prețul pachetului și plata",
      blocks: [
        "Fiecare pachet de site are un singur preț fix, afișat în oferta de serviciu Freelancer.com. Cumpărarea se face pentru pachetul ales, la prețul afișat.",
        "Plata se face prin comanda și procesul de plată afișat de Freelancer.com pentru serviciul respectiv. Respectăm instrucțiunile platformei, iar prețul pachetului rămâne cel fix afișat în ofertă.",
        "Taxele platformei și taxele aplicabile în țara ta sunt separate de prețul serviciului și sunt stabilite de Freelancer.com sau de autoritățile competente. Nu solicit plăți în afara platformei pentru a evita comisioanele.",
      ],
    },
    {
      title: "Ce include abonamentul pentru clienți",
      blocks: [
        {
          list: [
            "Găzduirea site-ului și certificatul HTTPS, dacă sunt incluse în planul ales.",
            "Monitorizare și actualizări tehnice și de securitate uzuale, în limitele planului.",
            "Copii de siguranță periodice și restaurare, conform frecvenței și perioadei de păstrare a planului.",
            "Administrarea bazei de date, dacă site-ul folosește una și planul o include.",
            "Modificări mici de conținut, precum text, fotografii, program sau prețuri, în limite rezonabile și potrivit ofertei.",
            "Suport prioritar 7 zile din 7, inclusiv în afara orelor standard pentru urgențe tehnice și modificări rapide.",
          ],
        },
        "Pagini noi, funcții noi, redesign, intervenții ample și costuri ale furnizorilor externi nu sunt incluse decât dacă oferta spune clar acest lucru.",
      ],
    },
    {
      title: "Regulile de suport",
      blocks: [
        "Trimite solicitarea prin chatul Freelancer.com, dacă proiectul sau abonamentul este administrat acolo. Include adresa paginii, descrierea problemei și, dacă poți, o captură de ecran.",
        {
          list: [
            "Poate fi inclus în abonament: evaluarea problemelor tehnice, remedierea erorilor cauzate de munca mea și modificări mici de conținut, conform planului.",
            "Se cotează separat: modificări de cod, funcții noi, redesign și probleme cauzate de modificări făcute de altcineva sau de un serviciu extern.",
            "Suportul prioritar este disponibil 7 zile din 7. Pentru o urgență, descrie impactul și ce nu funcționează; voi prioritiza răspunsul în funcție de gravitate și disponibilitate.",
          ],
        },
        "Îți comunic orice cost suplimentar și aștept aprobarea ta înainte de a începe lucrul taxabil.",
      ],
    },
    {
      title: "Plăți întârziate pentru abonamentul de găzduire",
      blocks: [
        "Dacă plata abonamentului de hosting întârzie, îți trimit o notificare în chatul Freelancer.com. Termenele de mai jos se calculează de la scadența plății restante:",
        {
          steps: [
            "După 7 zile calendaristice fără plată, pot suspenda temporar găzduirea, iar site-ul poate deveni offline până la achitarea sumei restante.",
            "Dacă plata nu este făcută în 30 de zile calendaristice de la scadență, închid serviciul de găzduire și pun o arhivă a site-ului la dispoziția ta pentru descărcare timp de 14 zile calendaristice.",
            "După expirarea celor 14 zile, șterg arhiva din sistemele mele active. Copiile tehnice de siguranță pot fi eliminate la ciclul normal de suprascriere, iar datele pe care legea mă obligă să le păstrez nu sunt afectate.",
          ],
        },
        "Comenzile de dezvoltare și orice plată aferentă lor sunt tratate conform comenzii acceptate și procedurilor Freelancer.com. Nu voi afișa pe site-ul tău bannere sau mesaje publice despre plăți restante.",
      ],
    },
    {
      title: "Rambursări",
      blocks: [
        "Ofer o garanție comercială de retur de 14 zile calendaristice de la livrarea site-ului. Dacă nu ești mulțumit, discutăm mai întâi ajustări în limita cerințelor inițiale și a pachetului cumpărat. Dacă nu putem aduce rezultatul în acord cu specificațiile inițiale agreate, poți solicita rambursarea în această perioadă prin procedura Freelancer.com.",
        "Rambursările pentru comenzile plătite pe Freelancer.com se solicită și se soluționează prin procesul și regulile platformei. O plată aprobată sau eliberată nu este rambursată automat; se aplică această garanție comercială, procedura Freelancer.com și drepturile obligatorii prevăzute de lege.",
        "Dacă se confirmă rambursarea integrală, dreptul temporar de utilizare a site-ului și a materialelor livrate încetează. Va trebui să oprești publicarea site-ului, să ștergi copiile locale și să nu mai folosești codul, designul sau materialele rambursate, cu excepția materialelor asupra cărora ai drepturi independente.",
      ],
    },
    {
      title: "Drepturile asupra codului și demo-ului",
      blocks: [
        "Demo-ul gratuit este o previzualizare limitată și rămâne proprietatea mea. Nu include codul sursă complet și nu primești dreptul să copiezi, publici, modifici sau folosești demo-ul dacă nu cumperi pachetul corespunzător.",
        "După livrare, poți folosi site-ul în perioada de 14 zile a garanției comerciale numai pentru evaluare și verificarea cerințelor agreate. Drepturile asupra codului personalizat se transferă definitiv după achitarea integrală a pachetului și expirarea celor 14 zile fără o cerere de rambursare confirmată.",
        "Dacă primești o rambursare integrală, dreptul de utilizare a materialelor rambursate încetează conform secțiunii «Rambursări», iar site-ul și fișierele trebuie șterse și nu mai pot fi folosite.",
        "Componentele open-source, librăriile, fonturile și materialele terților rămân guvernate de propriile licențe. Instrumentele și componentele reutilizabile pe care le dețineam înaintea proiectului nu se transferă, dar îți acord dreptul necesar de a utiliza livrabilele conform scopului lor, în măsura permisă de licențele respective.",
      ],
    },
    {
      title: "Conținutul și responsabilitatea clientului",
      blocks: [
        "Tu furnizezi texte, fotografii, logo-uri și celelalte materiale necesare site-ului. Confirmi că sunt corecte, legale și că deții drepturile sau permisiunile necesare pentru publicare.",
        "Ești responsabil pentru conținutul și instrucțiunile pe care mi le dai. Pot refuza să public materiale care par ilegale, înșelătoare sau care încalcă drepturile altcuiva.",
      ],
    },
    {
      title: "Domenii și servicii terțe",
      blocks: [
        "Domeniul se înregistrează și se reînnoiește de către tine, preferabil în contul tău și pe numele tău. Te pot ajuta să îl conectezi la site, în limita pachetului.",
        "Servicii precum Google Maps, analiză de trafic, email, plăți, rezervări, pluginuri și furnizori de hosting au propriile taxe, termeni și practici de confidențialitate. Nu controlez întreruperile sau schimbările făcute de acești furnizori.",
      ],
    },
    {
      title: "Securitate și copii de siguranță",
      blocks: [
        "Folosesc măsuri tehnice rezonabile, precum HTTPS, actualizări uzuale și limitarea accesului, în funcție de tehnologia și planul ales. Pentru abonați, copii de siguranță și restaurarea lor sunt oferite conform planului.",
        "Niciun sistem nu poate fi garantat complet lipsit de riscuri. Păstrează parolele în siguranță și anunță-mă rapid dacă suspectezi acces neautorizat.",
        "După predarea arhivei, dacă nu ai abonament de hosting, administrarea găzduirii, securitatea și copiile de siguranță sunt responsabilitatea ta sau a furnizorului pe care îl alegi.",
      ],
    },
    {
      title: "Portofoliu și promovare",
      blocks: [
        "Pot include site-ul finalizat în portofoliul meu și pot spune că l-am realizat, cu excepția cazului în care îmi ceri în scris, înainte de finalizarea proiectului, să nu îl public.",
        "Nu voi adăuga pe site-ul tău bannere, credite sau texte care să spună că eu l-am realizat.",
        "Freelancer.com poate folosi sau afișa descrieri publice ale proiectului în condițiile propriului Acord de utilizare și ale politicilor sale.",
      ],
    },
    {
      title: "Confidențialitate între noi",
      blocks: [
        "Amândoi vom trata cu grijă informațiile private împărtășite pentru proiect, inclusiv date despre afacere, clienți, acces și fișiere.",
        "Nu vom divulga aceste informații altora fără permisiune, cu excepția cazurilor cerute de lege sau a situațiilor necesare pentru livrarea serviciului, cum ar fi folosirea furnizorului de hosting.",
      ],
    },
    {
      title: "Oprirea sau suspendarea colaborării",
      blocks: [
        "Pot refuza o comandă sau pot suspenda ori opri lucrul dacă cerințele par ilegale sau încalcă regulile Freelancer.com, ori dacă lipsesc informații, materiale sau aprobări esențiale mai mult de 14 zile calendaristice. Când este posibil, te contactez mai întâi prin Freelancer.com și îți acord un termen rezonabil pentru răspuns.",
        "Orice anulare, suspendare, rambursare sau predare respectă comanda acceptată, procedurile platformei și legea aplicabilă. Această regulă nu anulează plata pentru lucrările deja efectuate și nu înlocuiește procesul de dispute al Freelancer.com.",
      ],
    },
    {
      title: "Limitarea răspunderii",
      blocks: [
        "În măsura maximă permisă de lege, răspunderea mea totală pentru prejudicii directe legate de un proiect nu va depăși suma plătită de tine pentru acel proiect. Pentru serviciul de hosting, plafonul este suma abonamentelor plătite în cele trei luni imediat anterioare evenimentului care a cauzat prejudiciul.",
        "În măsura maximă permisă de lege, nu răspund pentru prejudicii indirecte, pierderi de profit, pierderi de oportunități, întreruperea activității sau defecțiuni și pierderi cauzate de furnizori terți. Această limitare nu se aplică răspunderii care nu poate fi exclusă sau limitată prin lege și nu înlocuiește regulile ori deciziile Freelancer.com.",
      ],
    },
  ],
  it: [
    {
      title: "Cosa succederà quando lavori con me",
      blocks: [
        "Ogni progetto segue un percorso chiaro, dal primo messaggio alla consegna.",
        {
          steps: [
            "Inviami i dettagli della tua attività e i requisiti del sito.",
            "Preparo gratuitamente una demo limitata per mostrarti stile e direzione visiva. È solo un’anteprima e non include il codice sorgente completo.",
            "Se ti piace la direzione, acquista il pacchetto adatto a prezzo fisso come servizio su Freelancer.com e paga tramite la procedura d’ordine della piattaforma.",
            "Realizzo il sito completo, ti mostro il risultato e apporto le modifiche incluse nel pacchetto scelto.",
            "Dopo la tua approvazione finale, se non scegli l’hosting ti consegno un archivio dei file del sito. Se scegli Hosting & Maintenance, pubblico il sito e fornisco il servizio di hosting.",
            "Hai 14 giorni di calendario dalla consegna per avvalerti della garanzia commerciale di rimborso descritta nella sezione Rimborsi.",
          ],
        },
      ],
    },    {
      title: "Cose da sapere",
      blocks: [
        "Ogni pacchetto è un servizio Freelancer.com con un unico prezzo fisso. Acquisti il pacchetto indicato nell’offerta; non stabilisco un piano di pagamenti a fasi separato.",
        "Ordine, comunicazione e pagamento per i servizi acquistati su Freelancer.com seguono l’Accordo con l’utente, il Codice di condotta e le regole della piattaforma. In caso di conflitto prevalgono le regole Freelancer.com.",
        "Un ordine iniziato su Freelancer.com non può essere spostato fuori dalla piattaforma per evitarne le commissioni. Se mi contatti fuori da Freelancer.com, ad esempio dopo aver trovato la mia attività su Google Maps, e poi acquisti un servizio pubblicato lì, ordine e pagamento devono rispettare le regole attuali della piattaforma.",
        "Lavoro come prestatore indipendente, non come tuo dipendente. Si applicano i termini accettati al momento dell’ordine, nel rispetto delle regole Freelancer.com e della legge applicabile.",
      ],
    },    {
      title: "Privacy",
      blocks: [
        "Raccolgo solo ciò che mi serve per svolgere il lavoro: il tuo nome, i recapiti, le informazioni sull'attività e i contenuti che mi invii per il sito.",
        "Li uso solo per consegnare e supportare il tuo progetto. Non li vendo mai. Li condivido solo con i servizi strettamente necessari al funzionamento del sito (ad esempio il fornitore di hosting e il registrar dei domini) e con Freelancer.com, che li tratta secondo la propria Informativa sulla privacy.",
        "Puoi chiedermi in qualsiasi momento una copia dei tuoi dati o la loro cancellazione. Posso conservare ciò che la legge o Freelancer.com mi obbligano a conservare.",
        "Sei tu il responsabile delle informative legali necessarie al tuo sito (ad esempio privacy policy o avviso sui cookie). Se mi fornisci il testo, lo aggiungo.",
      ],
    },
    {
      title: "Abbonamento",
      blocks: [
        "Hosting & Maintenance è facoltativo e viene addebitato ogni mese. Non serve un abbonamento per acquistare un pacchetto sito.",
        "Puoi annullare in qualsiasi momento, senza contratto a lungo termine. La cancellazione ha effetto alla fine del mese già pagato.",
        "Per ordini e rapporti con clienti gestiti tramite Freelancer.com, comunicazione e pagamento dell’abbonamento devono seguire le regole della piattaforma e i metodi di pagamento disponibili. Non usare pagamenti esterni per evitare commissioni.",
        "Se annulli, il sito e i file pagati restano tuoi. Su richiesta ti consegno l’archivio del sito per ospitarlo altrove, secondo le sezioni Rimborsi e Proprietà del codice.",
      ],
    },    {
      title: "Hosting gestito",
      blocks: [
        "Il tuo sito funziona su un'infrastruttura professionale che configuro e gestisco io. Include la pubblicazione, un certificato di sicurezza HTTPS, il monitoraggio della disponibilità e gli aggiornamenti tecnici.",
        "Mi impegno a mantenere il tuo sito online in ogni momento, ma non posso promettere un servizio senza interruzioni, perché l'hosting dipende da fornitori terzi.",
        "L’hosting è fornito in base alla disponibilità dell’infrastruttura di terzi. Non è garantito un uptime del 100% né un accordo sul livello di servizio, salvo diverso accordo espresso per iscritto. Restano impregiudicati i diritti inderogabili previsti dalla legge applicabile.",
      ],
    },
    {
      title: "Database gestito",
      blocks: [
        "Se il tuo sito deve memorizzare informazioni (ad esempio prenotazioni, messaggi dei moduli o contenuti modificabili), configuro, ospito, proteggo ed eseguo il backup del database per te.",
        "L'accesso è limitato, i dati restano tuoi e posso esportarli su richiesta. Un database è incluso solo quando il tuo sito ne ha davvero bisogno.",
      ],
    },
    {
      title: "Supporto",
      blocks: [
        {
          list: [
            "I clienti con abbonamento attivo ricevono supporto prioritario 7 giorni su 7, anche fuori dall’orario standard per urgenze tecniche e modifiche rapide.",
            "Prioritario significa che le richieste vengono trattate prima di quelle ordinarie. Non significa disponibilità immediata, lavoro illimitato o che ogni modifica sia gratuita.",
            "Senza abbonamento attivo rispondo dal lunedì al venerdì, dalle 8:00 alle 12:00, ora della Romania.",
            "Modifiche al codice, nuove funzioni e lavori fuori dal pacchetto o dall’abbonamento vengono preventivati a parte. Ti comunico il prezzo e attendo la tua approvazione prima di iniziare.",
          ],
        },
      ],
    },    {
      title: "Servizi e ambito",
      blocks: [
        {
          list: [
            "Starter Website: un sito professionale di una sola pagina per portare rapidamente online la tua attività.",
            "Growth Website: fino a tre pagine, SEO avanzata, analisi dei dati e sitemap.",
            "Business Website: fino a dieci pagine, SEO completa, integrazione con Google Maps, analisi dei dati, ottimizzazione avanzata delle prestazioni e funzionalità personalizzate.",
            "Hosting & Maintenance: un servizio gestito che mantiene il tuo sito online, sicuro e aggiornato dopo lo sviluppo.",
          ],
        },
        "È incluso solo ciò che è scritto nel tuo ordine. Pagine aggiuntive, nuove funzionalità o un restyling vengono quotati separatamente prima di iniziare.",
      ],
    },
    {
      title: "Costo del progetto e pagamento",
      blocks: [
        "Ogni pacchetto ha un unico prezzo fisso indicato nell’offerta di servizio Freelancer.com. Acquisti il pacchetto scelto al prezzo pubblicato.",
        "Il pagamento avviene tramite la procedura d’ordine e di pagamento mostrata da Freelancer.com per quel servizio. Segui le istruzioni della piattaforma; il prezzo resta quello fisso indicato nell’offerta.",
        "Le commissioni della piattaforma e le imposte applicabili sono separate dal prezzo del servizio e sono stabilite da Freelancer.com o dalle autorità competenti. Non chiederò pagamenti esterni per evitare commissioni.",
      ],
    },    {
      title: "Cosa offro ai clienti abbonati",
      blocks: [
        {
          list: [
            "Hosting del sito e certificato HTTPS attivo, se inclusi nel piano scelto.",
            "Monitoraggio ordinario e aggiornamenti tecnici o di sicurezza nei limiti del piano.",
            "Backup periodici e ripristino secondo il calendario e il periodo di conservazione previsti dal piano.",
            "Gestione del database se il sito lo utilizza e il piano lo include.",
            "Piccole modifiche ai contenuti, come testi, foto, orari o prezzi, entro limiti ragionevoli.",
            "Supporto prioritario 7 giorni su 7, anche fuori dall’orario standard per urgenze tecniche e modifiche rapide.",
          ],
        },
        "Nuove pagine, funzioni, restyling, interventi importanti e costi di fornitori terzi non sono inclusi salvo indicazione espressa nell’offerta.",
      ],
    },    {
      title: "Regole del supporto",
      blocks: [
        "Invia la richiesta tramite la chat di Freelancer.com se progetto o abbonamento sono gestiti lì. Indica l’indirizzo della pagina, descrivi brevemente il problema e allega una schermata, se possibile.",
        {
          list: [
            "Incluso se previsto dal piano: valutazione di problemi tecnici, correzione di errori causati dal mio lavoro e piccole modifiche ai contenuti.",
            "Preventivo separato: modifiche al codice, nuove funzioni, restyling e problemi dovuti a modifiche di altri o a servizi esterni.",
            "Il supporto prioritario è disponibile 7 giorni su 7. Per un’urgenza, descrivi l’impatto e cosa non funziona; darò priorità alla risposta in base alla gravità e alla disponibilità.",
          ],
        },
        "Ti comunicherò eventuali costi aggiuntivi e attenderò la tua approvazione prima di iniziare il lavoro a pagamento.",
      ],
    },    {
      title: "Cosa succede in caso di pagamenti in ritardo",
      blocks: [
        "Se il pagamento dell’abbonamento hosting è in ritardo, ti avviserò nella chat di Freelancer.com. I termini seguenti decorrono dalla data di scadenza:",
        {
          steps: [
            "Dopo 7 giorni di calendario senza pagamento, posso sospendere temporaneamente l’hosting e il sito può andare offline fino al saldo dell’importo dovuto.",
            "Se il pagamento resta insoluto per 30 giorni di calendario dalla scadenza, chiudo il servizio hosting e rendo disponibile per il download un archivio del sito per 14 giorni di calendario.",
            "Trascorsi i 14 giorni, elimino l’archivio dai miei sistemi attivi. I backup tecnici possono essere eliminati nel normale ciclo di sovrascrittura; restano esclusi i dati che la legge mi impone di conservare.",
          ],
        },
        "Gli ordini di sviluppo e i relativi pagamenti seguono l’ordine accettato e le procedure Freelancer.com. Non inserirò banner o avvisi pubblici di mancato pagamento sul tuo sito.",
      ],
    },    {
      title: "Rimborsi",
      blocks: [
        "Offro una garanzia commerciale di rimborso di 14 giorni di calendario dalla consegna del sito. Se non sei soddisfatto, discuteremo prima le modifiche entro i requisiti iniziali e il pacchetto acquistato. Se non riusciamo ad adeguare il risultato alle specifiche iniziali concordate, puoi chiedere il rimborso entro tale periodo tramite la procedura Freelancer.com.",
        "Le richieste di rimborso per ordini pagati su Freelancer.com vengono presentate e gestite secondo la procedura e le regole della piattaforma. Un pagamento approvato o rilasciato non è automaticamente rimborsabile; si applicano questa garanzia, le procedure Freelancer.com e i diritti inderogabili previsti dalla legge.",
        "Se viene concesso un rimborso integrale, termina il diritto temporaneo di usare il sito e i materiali rimborsati. Dovrai rimuovere il sito online, eliminare le copie locali e smettere di usare codice, design e materiali rimborsati, salvo quelli sui quali possiedi diritti indipendenti.",
      ],
    },    {
      title: "Proprietà del codice",
      blocks: [
        "La demo gratuita è un’anteprima limitata e resta di mia esclusiva proprietà. Non include il codice sorgente completo e non puoi copiarla, pubblicarla, modificarla o utilizzarla senza acquistare il pacchetto corrispondente.",
        "Dopo la consegna, puoi usare il sito durante il periodo di garanzia di 14 giorni solo per valutarlo e verificarlo rispetto ai requisiti concordati. La proprietà del codice personalizzato ti viene trasferita dopo il pagamento integrale del pacchetto e la scadenza dei 14 giorni senza una richiesta di rimborso confermata.",
        "Se ricevi un rimborso integrale, il diritto di usare i materiali rimborsati termina come indicato nella sezione Rimborsi; sito e file devono essere eliminati e non più utilizzati.",
        "Componenti open source, librerie, font e materiali di terzi restano soggetti alle rispettive licenze. Strumenti e componenti riutilizzabili preesistenti restano miei; ti concedo i diritti necessari per utilizzare il sito consegnato per lo scopo previsto, nel rispetto delle licenze.",
      ],
    },    {
      title: "Contenuti del cliente e responsabilità",
      blocks: [
        "Devi fornirmi contenuti legittimi per il tuo sito: testi, immagini, loghi e tutto ciò che vuoi pubblicare.",
        "Confermi di esserne il titolare o di avere il permesso di usarli. Non sono responsabile per materiale protetto da copyright o per qualsiasi cosa illegale che mi fornisci; la responsabilità è tua. Posso rifiutarmi di pubblicare contenuti che violano la legge.",
      ],
    },
    {
      title: "Nomi di dominio e servizi di terze parti",
      blocks: [
        "Il nome di dominio lo acquisti e lo rinnovi tu, preferibilmente a tuo nome, presso un registrar a tua scelta. Posso aiutarti a collegarlo al sito.",
        "Servizi come Google Maps, analisi dei dati, strumenti di prenotazione o email hanno propri termini, prezzi e interruzioni. Non sono responsabile di modifiche o guasti da parte loro.",
      ],
    },
    {
      title: "Hosting, sicurezza e backup",
      blocks: [
        "Uso HTTPS, tengo il software aggiornato e limito l'accesso ai sistemi del tuo sito. Per i clienti abbonati eseguo anche backup periodici e li ripristino quando serve.",
        "Nessun sistema è sicuro al 100%, quindi non posso garantire che nulla vada mai storto. Mantieni private le tue password e avvisami subito se sospetti un accesso non autorizzato.",
        "Se non sei abbonato, hosting, sicurezza e backup sono una tua responsabilità dopo la consegna del sito.",
      ],
    },
    {
      title: "Portfolio e pubblicità",
      blocks: [
        "Posso mostrare il sito completato nel mio portfolio e dichiarare di averlo realizzato, salvo tua richiesta scritta di non pubblicarlo prima del completamento del progetto. Non aggiungerò banner, crediti o diciture “realizzato da me” sul tuo sito.",
        "Freelancer.com può mostrare separatamente descrizioni o materiali del progetto secondo il proprio Accordo con l’utente e le proprie policy.",
      ],
    },
    {
      title: "Riservatezza",
      blocks: [
        "Entrambi ci impegniamo a trattare con cura le informazioni condivise dall'altra parte. Comprendono dettagli aziendali, dati dei clienti, credenziali di accesso e file.",
        "Nessuno dei due può divulgarle o condividerle con altri, salvo quando lo richiede la legge o è necessario per erogare il servizio, ad esempio con il fornitore di hosting.",
      ],
    },
    {
      title: "Interruzione o sospensione di un progetto",
      blocks: [
        "Posso rifiutare un ordine o sospendere o interrompere il lavoro se una richiesta sembra illegale o viola le regole Freelancer.com, oppure se mancano informazioni, materiali o approvazioni essenziali per più di 14 giorni di calendario. Quando possibile, ti contatterò prima tramite Freelancer.com e concederò un tempo ragionevole per rispondere.",
        "Ogni cancellazione, sospensione, rimborso o consegna segue l’ordine accettato, le procedure della piattaforma e la legge applicabile. Ciò non annulla il pagamento per il lavoro già svolto né sostituisce la procedura di controversia di Freelancer.com.",
      ],
    },    {
      title: "Limitazione di responsabilità",
      blocks: [
        "Nella misura massima consentita dalla legge applicabile, la mia responsabilità complessiva per danni diretti relativi a uno specifico progetto non supererà l’importo pagato per quel progetto. Per un abbonamento hosting, non supererà i canoni pagati nei tre mesi immediatamente precedenti l’evento che ha dato origine alla richiesta.",
        "Nella misura massima consentita dalla legge, non rispondo di danni indiretti o consequenziali, mancati profitti, interruzione dell’attività o perdita di dati causata da un fornitore o servizio terzo. Questa sezione non esclude né limita responsabilità non escludibili o limitabili per legge e non prevale sui termini o sulle decisioni della procedura di controversia di Freelancer.com.",
      ],
    },

  ],

  // ───────────────────────────── DEUTSCH ─────────────────────────────
  de: [
    {
      title: "Was passiert, wenn Sie mit mir arbeiten",
      blocks: [
        "Jedes Projekt folgt einem klaren Ablauf, von deiner ersten Nachricht bis zur Übergabe.",
        {
          steps: [
            "Sende mir die Angaben zu deinem Unternehmen und deine Anforderungen an die Website.",
            "Ich erstelle kostenlos eine begrenzte Demo, damit du Stil und visuelle Richtung beurteilen kannst. Sie ist nur eine Vorschau und enthält nicht den vollständigen Quellcode.",
            "Wenn dir die Richtung gefällt, bestellst du das passende Festpreispaket als Service auf Freelancer.com und bezahlst über den Bestellprozess der Plattform.",
            "Ich erstelle die vollständige Website, zeige dir das Ergebnis und nehme die im Paket enthaltenen Anpassungen vor.",
            "Nach deiner Freigabe des Endergebnisses sende ich dir ein Archiv mit den Website-Dateien, wenn du kein Hosting wählst. Wenn du Hosting & Maintenance wählst, veröffentliche ich die Website und stelle das Hosting bereit.",
            "Ab der Übergabe hast du 14 Kalendertage Zeit, die kommerzielle Rückgabegarantie aus dem Abschnitt Rückerstattungen zu nutzen.",
          ],
        },
      ],
    },    {
      title: "Wichtige Hinweise",
      blocks: [
        "Jedes Website-Paket ist ein Service auf Freelancer.com mit einem festen Gesamtpreis. Du bestellst das im Angebot aufgeführte Paket; ich vereinbare keinen gesonderten Zahlungsplan in Etappen.",
        "Bestellung, Kommunikation und Zahlung für Aufträge auf Freelancer.com richten sich nach der Nutzervereinbarung, dem Verhaltenskodex und den Plattformregeln. Bei Widersprüchen haben die Regeln von Freelancer.com Vorrang.",
        "Ein auf Freelancer.com begonnener Auftrag darf nicht zur Umgehung von Gebühren von der Plattform weg verlagert werden. Wenn du mich außerhalb von Freelancer.com kontaktierst, etwa nachdem du mein Unternehmen auf Google Maps gefunden hast, und anschließend einen dort gelisteten Service bestellst, müssen Auftrag und Zahlung den aktuellen Regeln der Plattform entsprechen.",
        "Ich arbeite selbstständig und nicht als dein Angestellter. Es gelten die bei der Bestellung angenommenen Bedingungen sowie die Regeln von Freelancer.com und das geltende Recht.",
      ],
    },    {
      title: "Datenschutz",
      blocks: [
        "Ich erhebe nur, was ich für die Arbeit brauche: Ihren Namen, Kontaktdaten, Unternehmensangaben und die Inhalte, die Sie mir für Ihre Website senden.",
        "Ich verwende sie ausschließlich, um Ihr Projekt zu liefern und zu betreuen. Ich verkaufe sie nie. Ich gebe sie nur an Dienste weiter, die für den Betrieb Ihrer Website unbedingt nötig sind (zum Beispiel Hosting-Anbieter und Domain-Registrar), und an Freelancer.com, das sie nach der eigenen Datenschutzerklärung verarbeitet.",
        "Sie können jederzeit eine Kopie Ihrer Daten oder deren Löschung verlangen. Ich darf behalten, was ich laut Gesetz oder Freelancer.com aufbewahren muss.",
        "Sie sind für die rechtlichen Hinweise verantwortlich, die Ihre Website braucht (zum Beispiel Datenschutzerklärung oder Cookie-Hinweis). Wenn Sie mir den Text geben, füge ich ihn ein.",
      ],
    },
    {
      title: "Abonnement",
      blocks: [
        "Hosting & Maintenance ist optional und wird monatlich abgerechnet. Für die Bestellung eines Website-Pakets brauchst du kein Abonnement.",
        "Du kannst jederzeit ohne langfristigen Vertrag kündigen. Die Kündigung wird zum Ende des bereits bezahlten Monats wirksam.",
        "Bei über Freelancer.com abgewickelten Bestellungen und Kundenbeziehungen müssen Kommunikation und Abonnementzahlung den Plattformregeln und den dort verfügbaren Zahlungsmethoden entsprechen. Nutze keine Zahlung außerhalb der Plattform, um Gebühren zu vermeiden.",
        "Bei einer Kündigung bleiben die Website und bezahlten Dateien dein Eigentum. Auf Anfrage übergebe ich dir das Website-Archiv zum Hosting an anderer Stelle gemäß den Abschnitten Rückerstattungen und Code-Eigentum.",
      ],
    },    {
      title: "Managed Hosting",
      blocks: [
        "Ihre Website läuft auf einer professionellen Infrastruktur, die ich einrichte und betreue. Dazu gehören die Bereitstellung, ein HTTPS-Sicherheitszertifikat, Verfügbarkeitsüberwachung und technische Updates.",
        "Ich arbeite daran, Ihre Website jederzeit online zu halten, kann aber keinen unterbrechungsfreien Betrieb zusagen, da das Hosting von Drittanbietern abhängt.",
        "Das Hosting wird vorbehaltlich der Verfügbarkeit der Drittanbieter-Infrastruktur bereitgestellt. Eine Verfügbarkeit von 100 % oder ein Service-Level wird nur garantiert, wenn wir dies ausdrücklich schriftlich vereinbaren. Unverzichtbare Rechte nach geltendem Recht bleiben unberührt.",
      ],
    },
    {
      title: "Verwaltete Datenbank",
      blocks: [
        "Wenn Ihre Website Informationen speichern muss (zum Beispiel Buchungen, Formularnachrichten oder bearbeitbare Inhalte), richte ich die Datenbank ein, hoste und schütze sie und erstelle Backups für Sie.",
        "Der Zugriff ist beschränkt, die Daten bleiben Ihr Eigentum, und ich kann sie auf Anfrage exportieren. Eine Datenbank ist nur enthalten, wenn Ihre Website tatsächlich eine benötigt.",
      ],
    },
    {
      title: "Support",
      blocks: [
        {
          list: [
            "Kunden mit aktivem Abonnement erhalten sieben Tage die Woche priorisierten Support, auch außerhalb der üblichen Zeiten bei dringenden technischen Problemen und schnellen Änderungen.",
            "Priorität bedeutet, dass Anfragen vor Routineanfragen bearbeitet werden. Sie bedeutet keine sofortige Verfügbarkeit, unbegrenzte Arbeit oder kostenlose Änderungen.",
            "Ohne aktives Abonnement antworte ich Montag bis Freitag von 8:00 bis 12:00 Uhr (rumänische Zeit).",
            "Codeänderungen, neue Funktionen und Arbeiten außerhalb des Pakets oder Abonnements werden separat angeboten. Ich nenne dir den Preis und warte vor Beginn auf deine Zustimmung.",
          ],
        },
      ],
    },    {
      title: "Leistungen und Umfang",
      blocks: [
        {
          list: [
            "Starter Website: eine professionelle One-Page-Website, um Ihr Unternehmen schnell online zu bringen.",
            "Growth Website: bis zu drei Seiten, erweitertes SEO, Analytics und eine Sitemap.",
            "Business Website: bis zu zehn Seiten, vollständiges SEO, Google-Maps-Integration, Analytics, erweiterte Performance-Optimierung und individuelle Funktionen.",
            "Hosting & Maintenance: ein verwalteter Service, der Ihre Website nach der Entwicklung online, sicher und aktuell hält.",
          ],
        },
        "Enthalten ist nur, was in Ihrer Bestellung steht. Zusätzliche Seiten, neue Funktionen oder ein Redesign werden vor Arbeitsbeginn separat angeboten.",
      ],
    },
    {
      title: "Projektpreis und Zahlung",
      blocks: [
        "Jedes Website-Paket hat einen festen Gesamtpreis, der im Service-Angebot von Freelancer.com angezeigt wird. Du kaufst das ausgewählte Paket zum angegebenen Preis.",
        "Die Zahlung erfolgt über den Bestell- und Zahlungsprozess, den Freelancer.com für diesen Service anzeigt. Bitte befolge die Plattformanweisungen; der Paketpreis bleibt der im Angebot angegebene Festpreis.",
        "Plattformgebühren und anwendbare Steuern sind nicht Teil meines Servicepreises und werden von Freelancer.com oder den zuständigen Behörden festgelegt. Ich verlange keine Zahlung außerhalb der Plattform, um Gebühren zu umgehen.",
      ],
    },    {
      title: "Was ich abonnierten Kunden biete",
      blocks: [
        {
          list: [
            "Website-Hosting und aktives HTTPS-Zertifikat, sofern im gewählten Tarif enthalten.",
            "Regelmäßige Überwachung sowie technische und Sicherheitsupdates im Rahmen des Tarifs.",
            "Regelmäßige Backups und Wiederherstellung gemäß Zeitplan und Aufbewahrungsdauer des Tarifs.",
            "Verwaltung einer Datenbank, falls die Website eine nutzt und der Tarif sie umfasst.",
            "Kleine Inhaltsänderungen wie Texte, Fotos, Öffnungszeiten oder Preise innerhalb angemessener Grenzen.",
            "Priorisierter Support an sieben Tagen die Woche, auch außerhalb üblicher Zeiten bei dringenden technischen Problemen und schnellen Änderungen.",
          ],
        },
        "Neue Seiten, Funktionen, Redesigns, größere Eingriffe und Kosten externer Anbieter sind nicht enthalten, sofern das Angebot sie nicht ausdrücklich aufführt.",
      ],
    },    {
      title: "Support-Regeln",
      blocks: [
        "Sende deine Anfrage über den Freelancer.com-Chat, wenn Projekt oder Abonnement dort abgewickelt werden. Füge die Seitenadresse, eine kurze Problembeschreibung und nach Möglichkeit einen Screenshot bei.",
        {
          list: [
            "Im Tarif enthalten, falls dort aufgeführt: technische Probleme prüfen, durch meine Arbeit verursachte Fehler beheben und kleine Inhaltsänderungen.",
            "Separates Angebot: Codeänderungen, neue Funktionen, Redesigns und Probleme durch Änderungen anderer Personen oder externer Dienste.",
            "Priorisierter Support ist an sieben Tagen die Woche verfügbar. Beschreibe bei dringenden Problemen die Auswirkungen und was nicht funktioniert; ich priorisiere die Antwort nach Dringlichkeit und Verfügbarkeit.",
          ],
        },
        "Über zusätzliche Kosten informiere ich dich und hole deine Zustimmung ein, bevor ich kostenpflichtige Arbeiten beginne.",
      ],
    },    {
      title: "Was bei verspäteter Zahlung passiert",
      blocks: [
        "Bei verspäteter Zahlung des Hosting-Abonnements informiere ich dich im Freelancer.com-Chat. Die folgenden Fristen beginnen mit dem Fälligkeitsdatum:",
        {
          steps: [
            "Nach 7 Kalendertagen ohne Zahlung kann ich das Hosting vorübergehend aussetzen; die Website kann bis zum Zahlungseingang offline sein.",
            "Ist die Zahlung 30 Kalendertage nach Fälligkeit noch offen, beende ich den Hosting-Service und stelle ein Website-Archiv 14 Kalendertage lang zum Download bereit.",
            "Nach Ablauf dieser 14 Tage lösche ich das Archiv aus meinen aktiven Systemen. Technische Backups können im normalen Überschreibungszyklus entfernt werden; gesetzlich aufzubewahrende Daten bleiben davon unberührt.",
          ],
        },
        "Entwicklungsaufträge und deren Zahlungen richten sich nach dem angenommenen Auftrag und den Verfahren von Freelancer.com. Ich veröffentliche keine Banner oder öffentlichen Zahlungshinweise auf deiner Website.",
      ],
    },    {
      title: "Rückerstattungen",
      blocks: [
        "Ich biete ab der Übergabe der Website eine kommerzielle Rückgabegarantie von 14 Kalendertagen. Wenn du nicht zufrieden bist, besprechen wir zuerst Anpassungen innerhalb der ursprünglichen Anforderungen und des gekauften Pakets. Können wir das Ergebnis nicht mit den vereinbarten ursprünglichen Spezifikationen in Einklang bringen, kannst du innerhalb dieser Frist über das Verfahren von Freelancer.com eine Erstattung beantragen.",
        "Erstattungsanträge für über Freelancer.com bezahlte Aufträge werden nach den Verfahren und Regeln der Plattform gestellt und bearbeitet. Eine genehmigte oder freigegebene Zahlung ist nicht automatisch erstattungsfähig; es gelten diese Garantie, die Verfahren von Freelancer.com und zwingende gesetzliche Rechte.",
        "Wird eine vollständige Erstattung gewährt, endet das vorläufige Nutzungsrecht an der Website und den erstatteten Materialien. Du musst die Website offline nehmen, lokale Kopien löschen und die erstatteten Codes, Designs und Materialien nicht weiterverwenden, ausgenommen Materialien, an denen du unabhängig Rechte besitzt.",
      ],
    },    {
      title: "Eigentum am Code",
      blocks: [
        "Die kostenlose Demo ist eine begrenzte Vorschau und bleibt mein ausschließliches Eigentum. Sie enthält nicht den vollständigen Quellcode und darf ohne Kauf des passenden Pakets nicht kopiert, veröffentlicht, geändert oder genutzt werden.",
        "Nach der Übergabe darfst du die Website während der 14-tägigen Garantiezeit nur prüfen und mit den vereinbarten Anforderungen abgleichen. Das Eigentum am individuell erstellten Code geht nach vollständiger Zahlung des Pakets und Ablauf der 14 Tage ohne bestätigten Erstattungsantrag auf dich über.",
        "Bei vollständiger Erstattung endet dein Nutzungsrecht an den erstatteten Materialien gemäß dem Abschnitt Rückerstattungen; Website und Dateien müssen gelöscht und dürfen nicht weiter genutzt werden.",
        "Open-Source-Komponenten, Bibliotheken, Schriftarten und Materialien Dritter bleiben ihren jeweiligen Lizenzen unterworfen. Vorbestehende Werkzeuge und wiederverwendbare Komponenten bleiben mein Eigentum; du erhältst die nötigen Rechte, die gelieferte Website für ihren vorgesehenen Zweck gemäß diesen Lizenzen zu nutzen.",
      ],
    },    {
      title: "Kundeninhalte und Verantwortung",
      blocks: [
        "Sie müssen mir rechtmäßige Inhalte für Ihre Website liefern: Texte, Bilder, Logos und alles, was veröffentlicht werden soll.",
        "Sie bestätigen, dass Sie Inhaber sind oder die Erlaubnis zur Nutzung haben. Ich hafte nicht für urheberrechtlich geschütztes Material oder Rechtswidriges, das Sie mir liefern; die Verantwortung liegt bei Ihnen. Ich kann die Veröffentlichung von Inhalten verweigern, die gegen das Gesetz verstoßen.",
      ],
    },
    {
      title: "Domainnamen und Drittanbieter-Dienste",
      blocks: [
        "Ihren Domainnamen kaufen und verlängern Sie selbst, am besten auf Ihren eigenen Namen, bei einem Registrar Ihrer Wahl. Ich helfe Ihnen gern, ihn mit Ihrer Website zu verbinden.",
        "Dienste wie Google Maps, Analytics, Buchungstools oder E-Mail haben eigene Bedingungen, Preise und Ausfallzeiten. Für Änderungen oder Ausfälle auf deren Seite bin ich nicht verantwortlich.",
      ],
    },
    {
      title: "Hosting, Sicherheit und Backups",
      blocks: [
        "Ich nutze HTTPS, halte die Software aktuell und beschränke den Zugriff auf die Systeme Ihrer Website. Für abonnierte Kunden erstelle ich zusätzlich regelmäßige Backups und stelle sie bei Bedarf wieder her.",
        "Kein System ist zu 100 % sicher, daher kann ich nicht garantieren, dass nie etwas schiefgeht. Halten Sie Ihre Passwörter geheim und informieren Sie mich sofort, wenn Sie unbefugten Zugriff vermuten.",
        "Wenn Sie nicht abonniert haben, sind Hosting, Sicherheit und Backups nach der Übergabe der Website Ihre Verantwortung.",
      ],
    },
    {
      title: "Portfolio und Öffentlichkeitsarbeit",
      blocks: [
        "Ich darf die fertige Website in meinem Portfolio zeigen und angeben, dass ich sie erstellt habe, sofern du mich nicht vor Projektabschluss schriftlich bittest, sie nicht zu veröffentlichen. Ich füge deiner Website keinen Banner, Credit oder Hinweis wie „erstellt von“ hinzu.",
        "Freelancer.com darf Projektbeschreibungen oder Materialien unabhängig davon nach der eigenen Nutzervereinbarung und den eigenen Richtlinien anzeigen.",
      ],
    },
    {
      title: "Vertraulichkeit",
      blocks: [
        "Wir beide verpflichten uns, die Informationen des anderen sorgfältig zu behandeln. Dazu gehören Unternehmensangaben, Kundendaten, Zugangsdaten und Dateien.",
        "Keiner von uns darf sie weitergeben oder offenlegen, außer wenn das Gesetz es verlangt oder es zur Leistungserbringung nötig ist, etwa gegenüber dem Hosting-Anbieter.",
      ],
    },
    {
      title: "Beendigung oder Pause eines Projekts",
      blocks: [
        "Ich kann einen Auftrag ablehnen oder die Arbeit pausieren bzw. beenden, wenn eine Anforderung rechtswidrig erscheint oder gegen die Regeln von Freelancer.com verstößt oder wenn wesentliche Angaben, Materialien oder Freigaben länger als 14 Kalendertage fehlen. Wenn praktikabel, kontaktiere ich dich zuerst über Freelancer.com und räume eine angemessene Antwortfrist ein.",
        "Jede Kündigung, Pause, Erstattung oder Übergabe richtet sich nach dem angenommenen Auftrag, den Plattformverfahren und geltendem Recht. Bereits geleistete Arbeit bleibt zahlungspflichtig; das Streitverfahren von Freelancer.com bleibt unberührt.",
      ],
    },    {
      title: "Haftungsbeschränkung",
      blocks: [
        "Soweit gesetzlich zulässig, ist meine Gesamthaftung für unmittelbare Schäden aus einem bestimmten Projekt auf den für dieses Projekt gezahlten Betrag begrenzt. Bei einem Hosting-Abonnement ist sie auf die Abonnementgebühren begrenzt, die in den drei Monaten unmittelbar vor dem schadensauslösenden Ereignis gezahlt wurden.",
        "Soweit gesetzlich zulässig, hafte ich nicht für mittelbare oder Folgeschäden, entgangenen Gewinn, Betriebsunterbrechungen oder Datenverluste, die durch Drittanbieter oder externe Dienste verursacht werden. Dieser Abschnitt schließt keine Haftung aus und begrenzt sie nicht, soweit dies gesetzlich unzulässig ist, und setzt weder Freelancer.com-Bedingungen noch Entscheidungen des dortigen Streitverfahrens außer Kraft.",
      ],
    },

  ],
};
