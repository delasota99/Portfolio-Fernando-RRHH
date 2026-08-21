// ============================================================
// CONTENIDO DEL PORTFOLIO
// Edita aquí los textos, fechas y etiquetas. No hace falta tocar
// script.js ni style.css para actualizar la información.
// ============================================================

const TIMELINE = [
  {
    role: "Responsable de RRHH y PRL",
    company: "Liptosa SA — Madrid y Toledo",
    dates: "2026 — Actualmente",
    current: true,
    categories: ["liderazgo"],
    bullets: [
      "Creación y dirección del departamento de RRHH desde cero — compatibilizado en jornada completa con AFTOS Studio en paralelo.",
      "Responsable integral del ciclo de vida del empleado: reclutamiento, onboarding, formación, evaluaciones, nóminas y contratos.",
      "Automatización del registro de incidencias, permisos y cambios de los trabajadores, con nuevas bases de datos más accesibles, y simplificación de los trámites de alta y contratación.",
      "Coordinación con gestoría externa y supervisión de la plataforma de registro horario.",
      "Actualización del Plan de Igualdad heredado, implementación de medidas y diseño de protocolos y procedimientos derivados."
    ]
  },
  {
    role: "HR Business Partner Junior",
    company: "AFTOS Studio — Madrid (startup de videojuegos)",
    dates: "2025 — Actualmente",
    current: true,
    categories: ["liderazgo", "startup"],
    bullets: [
      "Construcción del área de RRHH desde cero: políticas de empresa, procedimientos, cobertura legal laboral (teletrabajo, desconexión digital), fichaje, vacaciones y permisos — en jornada parcial flexible, compatible con la jornada completa en Liptosa.",
      "Adaptación de los sistemas de trabajo a una plantilla muy junior, con jornadas largas y periodos de inactividad propios de una startup de videojuegos, en coordinación con el departamento de producción.",
      "Gestión de créditos FUNDAE para la formación en PRL de toda la plantilla."
    ]
  },
  {
    role: "Consultor y Técnico en Igualdad",
    company: "Business Consulting Siglo XXI — Madrid",
    dates: "Finales de 2024 — principios de 2026",
    current: false,
    categories: ["consultoria"],
    bullets: [
      "Asesoramiento a cerca de 30 empresas en materia laboral y de cumplimiento normativo — compatibilizado con AFTOS Studio desde mediados de 2025.",
      "Diseño de planes de igualdad personalizados, auditorías retributivas y estrategias de implementación adaptadas a cada empresa.",
      "Interlocución con direcciones de RRHH, comités de empresa y sindicatos para garantizar la viabilidad técnica y social de las medidas."
    ]
  },
  {
    role: "Profesor de Formación Profesional",
    company: "Campus FP — Madrid",
    dates: "2024 — 2025",
    current: false,
    categories: ["docencia"],
    bullets: [
      "Impartición de Formación y Orientación Laboral (FOL), Itinerario Personal para la Empleabilidad (IPE) y Empresa e Iniciativa Emprendedora (EIE) en Grados Medios y Superiores.",
      "Tutor de Trabajos de Fin de Grado y de prácticas curriculares de unos 30 alumnos, haciendo de enlace entre el alumnado y las empresas."
    ]
  },
  {
    role: "Coordinador de Recursos Humanos",
    company: "Small World Financial Services — Madrid",
    dates: "2021 — 2024",
    current: false,
    categories: ["liderazgo"],
    bullets: [
      "Creación del departamento de RRHH desde cero junto a mi responsable, a lo largo de 3 años, para más de 250 empleados en 5 departamentos (comercial, contable, financiero, ventas, cumplimiento y riesgos) con convenios distintos según comunidad autónoma.",
      "Automatización con Jira Cloud (sistema de tickets), migración del registro de jornada a Woffu y creación de una intranet con boletín mensual de novedades.",
      "Gestión de oficina: proveedores, espacios, control de accesos y organización de eventos corporativos.",
      "Responsable de Igualdad los dos últimos años, coordinando con la gestoría externa contratada.",
      "Participación en procesos de selección, incluido el personal de recepción a su cargo.",
      "Gestión y notificación del cierre de la compañía en un proceso concursal siendo el único empleado de RRHH, y participación como representante del comité de empresa durante el proceso."
    ]
  }
];

// Arco narrativo: la misma materia (Igualdad) vista desde los tres
// lados posibles del proceso — empresa, gestoría, y de nuevo empresa
// pero en solitario.
const IGUALDAD_JOURNEY = [
  {
    step: "01",
    side: "Lado empresa",
    role: "Responsable de Igualdad",
    company: "Small World Financial Services",
    dates: "Los dos últimos años de la etapa (2022 — 2024 aprox.)",
    detail:
      "Recopilación de datos y coordinación directa con la gestoría externa contratada para diseñar el plan de igualdad. Mi primer contacto con la materia, visto desde el lado de la empresa que contrata el servicio."
  },
  {
    step: "02",
    side: "Lado gestoría",
    role: "Consultor y Técnico en Igualdad",
    company: "Business Consulting Siglo XXI",
    dates: "Finales de 2024 — principios de 2026",
    detail:
      "La misma gestoría que años antes asesoraba a Small World me contrató para asesorar a otras empresas — cerca de 30 clientes en total. El caso más complejo: una cadena de residencias de mayores con 5 centros de trabajo y más de 1.000 empleados, donde no era viable un plan único y tuve que diseñar un plan de igualdad independiente para cada centro."
  },
  {
    step: "03",
    side: "Lado empresa, en solitario",
    role: "Responsable de RRHH y PRL",
    company: "Liptosa SA",
    dates: "2026 — Actualmente",
    detail:
      "El diagnóstico y el plan de igualdad inicial los había elaborado una gestoría antes de mi llegada. Ahora soy yo quien lo actualiza, implementa las medidas y diseña los protocolos y procedimientos derivados — esta vez sin gestoría externa de por medio."
  }
];

// Orden cronológico: más reciente primero.
const PROJECTS = [
  {
    title: "Simplificar la burocracia sin perder el control",
    company: "Liptosa SA · 2026",
    tags: ["digital"],
    tagLabels: ["Transformación digital"],
    summary:
      "Automaticé el registro de incidencias, permisos y cambios de los trabajadores con nuevas bases de datos más accesibles y completas, y agilicé los trámites de alta y contratación.",
    detail:
      "El objetivo era claro: menos tiempo perdido en gestión documental repetitiva y menos margen de error humano en procesos que antes dependían de hojas sueltas y correos cruzados."
  },
  {
    title: "Una infraestructura de RRHH para un equipo que nunca había tenido una",
    company: "AFTOS Studio · 2025",
    tags: ["cumplimiento"],
    tagLabels: ["Cumplimiento normativo"],
    summary:
      "Construí desde cero las políticas y procedimientos de una startup de videojuegos: cobertura legal en teletrabajo y desconexión digital, fichaje, vacaciones y permisos.",
    detail:
      "En una startup sin procesos previos, el primer paso siempre es el mismo que en una empresa grande: proteger legalmente a la empresa y a las personas antes de construir nada más encima."
  },
  {
    title: "Adaptar el sistema de trabajo a un equipo junior y creativo",
    company: "AFTOS Studio · 2025",
    tags: ["cultura"],
    tagLabels: ["Cultura & personas"],
    summary:
      "Plantilla muy junior, con jornadas largas seguidas de periodos de inactividad propios del desarrollo de videojuegos. Ajusté el sistema de trabajo junto al departamento de producción hasta encontrar un equilibrio sostenible.",
    detail:
      "Hizo falta un seguimiento inicial muy cercano de cada empleado, con dirección y con el equipo, para ir afinando el modelo. No fue una política que se implantó de un día para otro, sino algo construido a base de prueba, ajuste y conversación directa."
  },
  {
    title: "Un scape room para enseñar el ciclo de vida del empleado",
    company: "Campus FP · 2024–2025",
    tags: ["formacion"],
    tagLabels: ["Formación"],
    summary:
      "Diseñé dinámicas de gamificación para FOL, IPE y EIE — entre ellas, un scape room que recreaba el ciclo de vida completo de un empleado, desde la entrevista hasta el despido, con pruebas y acertijos en cada fase.",
    detail:
      "También fui tutor de Trabajos de Fin de Grado y de prácticas curriculares de unos 30 alumnos, haciendo de enlace entre el alumnado y las empresas donde hacían sus prácticas. Dar clase me confirmó algo que ya intuía desde RRHH: no se prepara a nadie para el mercado laboral con teoría, sino dejándole equivocarse en un entorno seguro antes de que le toque hacerlo de verdad."
  },
  {
    title: "Gestionar el cierre de una empresa",
    company: "Small World Financial Services",
    tags: ["crisis"],
    tagLabels: ["Gestión de crisis"],
    summary:
      "La compañía entró en un proceso concursal que supuso su cierre total. Como único empleado de RRHH, gestioné y notifiqué el despido de cerca de 200 personas, incluido yo mismo.",
    detail:
      "Además de la gestión administrativa del cierre, participé como representante del comité de empresa durante todo el proceso. Fue, con diferencia, la etapa de mayor carga administrativa y emocional de mi trayectoria — y la que más me enseñó sobre sostener a un equipo cuando ya no hay nada que ofrecerle a cambio."
  },
  {
    title: "Comunicación interna y portal del empleado",
    company: "Small World Financial Services",
    tags: ["cultura"],
    tagLabels: ["Cultura & personas"],
    summary:
      "Boletín mensual corporativo y una intranet propia que centralizó novedades, estado de la empresa, documentación, procedimientos y herramientas internas y externas para más de 250 personas.",
    detail:
      "Incluyó \"kits de supervivencia\" para el primer día de los nuevos empleados: guías prácticas y contactos clave pensados para que la incorporación no dependiera de encontrar a la persona adecuada en el pasillo."
  },
  {
    title: "Digitalización del área de RRHH",
    company: "Small World Financial Services",
    tags: ["digital"],
    tagLabels: ["Transformación digital"],
    summary:
      "Implementé un sistema de tickets con Jira Cloud para centralizar las solicitudes de los empleados al departamento, y migré el registro de jornada y vacaciones a Woffu.",
    detail:
      "El objetivo no era digitalizar por digitalizar, sino quitarle trabajo administrativo repetitivo al equipo de RRHH para poder dedicar ese tiempo a las conversaciones que sí requieren a una persona delante."
  },
  {
    title: "Gestión de oficina, selección y eventos corporativos",
    company: "Small World Financial Services",
    tags: ["cultura"],
    tagLabels: ["Cultura & personas"],
    summary:
      "Gestión de proveedores de oficina, espacios y control de accesos al recinto, además de la organización de eventos corporativos como las cenas de Navidad.",
    detail:
      "También participé en varios procesos de selección, incluido el del personal de recepción, que quedó a mi cargo."
  }
];

// Frecuencia real de cada competencia = en cuántos roles del array
// TIMELINE ha sido una responsabilidad. Se calcula automáticamente
// en script.js a partir de estas etiquetas por rol — no es una
// autoevaluación subjetiva.
const SKILL_TAGS_BY_ROLE = [
  ["Ciclo de vida del empleado", "PRL", "Cumplimiento normativo", "Automatización de procesos", "Planes de igualdad"],
  ["Ciclo de vida del empleado", "PRL", "Cumplimiento normativo", "Créditos FUNDAE"],
  ["Planes de igualdad", "Auditorías retributivas", "Cumplimiento normativo", "Negociación con RLT"],
  ["Formación y docencia", "Diseño de metodologías", "Tutorización"],
  ["Ciclo de vida del empleado", "Planes de igualdad", "Comunicación interna", "Automatización de procesos", "HR Tech", "Selección de personal", "Gestión de crisis"]
];
