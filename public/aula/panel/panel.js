(() => {
  "use strict";

  const API = {
    me: "/aula/api/me",
    logout: "/aula/api/logout",
    list: "/aula/api/expedientes",
    item: (id) => `/aula/api/expedientes/${id}`,
  };

  const COLUMN_SCALARS = ["nombre", "sexo", "edad", "fecha_nacimiento", "dui", "consulta_por"];

  const GENERAL_COLUMNS = [
    "fecha_consulta", "hora_inicio_hc", "presente_enfermedad", "examen_fisico",
    "medico_nombre", "numero_junta",
  ];

  const LEGACY_LISTS = [
    "antecedentes", "alergias", "medicamentos", "signos_vitales", "consultas",
    "diagnosticos", "tratamientos", "seguimientos", "actividades",
  ];

  const text = (name, label, o = {}) => ({ name, label, type: "text", ...o });
  const area = (name, label, o = {}) => ({ name, label, type: "textarea", ...o });
  const date = (name, label = "Fecha", o = {}) => ({ name, label, type: "date", ...o });
  const time = (name, label, o = {}) => ({ name, label, type: "time", ...o });
  const num = (name, label, o = {}) => ({ name, label, type: "number", ...o });
  const select = (name, label, options, o = {}) => ({ name, label, type: "select", options: ["", ...options], ...o });

  const group = (title, fields) => ({ kind: "fields", title, fields });

  const list = (key, title, fields) => ({ kind: "list", key, title, fields });

  const growth = (title) => ({ kind: "growth", title });

  const firma = () => ({
    ...group("Firma", [
      text("medico_nombre", "Nombre de quien dio la consulta"),
      text("numero_junta", "Número de junta"),
    ]),
    signature: true,
  });

  const sistemas = (nino) => [
    area("ef_cabeza_cuello", "Cabeza y cuello"),
    area("ef_ojos", nino ? "Ojos (reflejo rojo, alineación, etc.)" : "Ojos"),
    area("ef_oidos", nino ? "Oídos / audición" : "Oídos"),
    area("ef_boca", nino ? "Boca y dentición" : "Boca y garganta"),
    area("ef_torax_corazon", "Tórax y corazón"),
    area("ef_abdomen", "Abdomen"),
    area("ef_genitales", "Genitales"),
    area("ef_extremidades", "Extremidades"),
    area("ef_piel", "Piel"),
    area("ef_neurologico", "Neurológico"),
  ];

  const nivelesHamilton = ["0 · Ausente", "1 · Leve", "2 · Moderado", "3 · Grave", "4 · Muy grave o incapacitante"];
  const respuestasBeck = ["Verdadero", "Falso"];
  const itemsHamilton = [
    "Estado de ánimo ansioso",
    "Tensión",
    "Temores",
    "Insomnio",
    "Funciones intelectuales (concentración y memoria)",
    "Estado de ánimo deprimido",
    "Síntomas somáticos musculares",
    "Síntomas somáticos sensoriales",
    "Síntomas cardiovasculares",
    "Síntomas respiratorios",
    "Síntomas gastrointestinales",
    "Síntomas genitourinarios",
    "Síntomas autónomos",
    "Comportamiento durante la entrevista"
  ];
  const guiaHamilton = [
    "Preocupaciones, anticipación de lo peor, aprensión (anticipación temerosa), irritabilidad",
    "Sensación de tensión, imposibilidad de relajarse, reacciones con sobresalto, llanto fácil, temblores, sensación de inquietud.",
    "A la oscuridad, a los desconocidos, a quedarse solo, a los animales grandes, al tráfico, a las multitudes.",
    "Dificultad para dormirse, sueño interrumpido, sueño insatisfactorio y cansancio al despertar.",
    "Dificultad para concentrarse, mala memoria.",
    "Pérdida de interés, insatisfacción en las diversiones, depresión, despertar prematuro, cambios de humor durante el día.",
    "Dolores y molestias musculares, rigidez muscular, contracciones musculares, sacudidas clónicas, crujir de dientes, voz temblorosa.",
    "Zumbidos de oídos, visión borrosa, sofocos y escalofríos, sensación de debilidad, sensación de hormigueo.",
    "Taquicardia, palpitaciones, dolor en el pecho, latidos vasculares, sensación de desmayo, extrasístole.",
    "Opresión o constricción en el pecho, sensación de ahogo, suspiros, disnea.",
    "Dificultad para tragar, gases, dispepsia: dolor antes y después de comer, sensación de ardor, sensación de estómago lleno, vómitos acuosos, vómitos, sensación de estómago vacío, digestión lenta, borborigmos (ruido intestinal), diarrea, pérdida de peso, estreñimiento.",
    "Micción frecuente, micción urgente, amenorrea, menorragia, aparición de la frigidez, eyaculación precoz, ausencia de erección, impotencia.",
    "Boca seca, rubor, palidez, tendencia a sudar, vértigos, cefaleas de tensión, piloerección (pelos de punta)",
    "Tenso, no relajado, agitación nerviosa: manos, dedos cogidos, apretados, tics, enrollar un pañuelo; inquietud; pasearse de un lado a otro, temblor de manos, ceño fruncido, cara tirante, aumento del tono muscular, suspiros, palidez facial. Tragar saliva, eructar, taquicardia de reposo, frecuencia respiratoria por encima de 20 res/min, sacudidas enérgicas de tendones, temblor, pupilas dilatadas, exoftalmos (proyección anormal del globo del ojo), sudor, tics en los párpados."
];
  const itemsBeck = [
    "Espero el futuro con esperanza y entusiasmo",
    "Puedo darme por vencido, renunciar, ya que no puedo hacer mejor las cosas por mí mismo",
    "Cuando las cosas van mal me alivia saber que las cosas no pueden permanecer tiempo así",
    "No puedo imaginar cómo será mi vida dentro de 10 años",
    "Tengo bastante tiempo para llevar a cabo las cosas que quisiera poder hacer",
    "En el futuro puedo conseguir lo que me pueda interesar",
    "Mi futuro me parece oscuro",
    "Espero más cosas buenas de la vida que lo que la gente suele conseguir por término medio",
    "No logro hacer que las cosas cambien, y no existen razones para creer que pueda en el futuro",
    "Mis pasadas experiencias me han preparado bien para mi futuro",
    "Todo lo que puedo ver por delante de mi es más desagradable que agradable",
    "No espero conseguir lo que realmente deseo",
    "Cuando miro hacia el futuro, espero que seré más feliz de lo que soy ahora",
    "Las cosas no marchan como yo quisiera",
    "Tengo una gran confianza en el futuro",
    "Nunca consigo lo que deseo, por lo que es absurdo desear cualquier cosa",
    "Es muy improbable que pueda lograr una satisfacción real en el futuro",
    "El futuro me parece vago e incierto",
    "Espero más bien épocas buenas que malas",
    "No merece la pena que intente conseguir algo que desee, porque probablemente no lo lograré"
  ];
  const beckPuntuaFalso = new Set([1, 3, 5, 6, 8, 10, 13, 15, 19]);

  function escala(key, title, items, options, instructions) {
    const preguntas = items.map((item, i) =>
      select("item_" + (i + 1), (i + 1) + ". " + item, options, { wide: true, hint: key === "hamilton" ? guiaHamilton[i] : "" })
    );
    return {
      ...list(key, title, [
        date("fecha", "Fecha de aplicación"), text("profesional", "Profesional responsable"),
        ...preguntas, area("observaciones", "Observaciones clínicas"),
      ]),
      items, options, instructions,
    };
  }

  function resultadoEscala(block, registro) {
    const valores = block.items.map((_, i) => block.options.indexOf(registro["item_" + (i + 1)]));
    const contestadas = valores.filter(v => v >= 0).length;
    if (contestadas < valores.length) return `Pendiente · ${contestadas} de ${valores.length} respuestas`;
    if (block.key === "beck") {
      const total = valores.filter((v, i) => v === (beckPuntuaFalso.has(i + 1) ? 1 : 0)).length;
      return `Desesperanza: ${total}/20`;
    }
    const total = valores.reduce((a, b) => a + b, 0);
    const somatica = valores.slice(6, 13).reduce((a, b) => a + b, 0);
    return `Ansiedad: ${total}/56 · Psíquica: ${total - somatica}/28 · Somática: ${somatica}/28`;
  }

  function calcularImc(peso, talla) {
    const kg = Number(peso);
    const cm = Number(talla);
    if (!(kg > 0 && cm > 0)) return "";
    const imc = kg / ((cm / 100) ** 2);
    return Number.isFinite(imc) ? imc.toFixed(1) : "";
  }

  function identificacionClinica() {
    return group("Identificación y primera consulta", [
      text("nombre", "Nombre completo", { required: true }), text("dui", "DUI"),
      date("fecha_nacimiento", "Fecha de nacimiento"), text("edad", "Edad (indicar años o meses)"),
      select("sexo", "Sexo", ["Femenino", "Masculino", "Otro"]),
      text("telefono", "Teléfono"), text("residencia", "Lugar de residencia"), text("ocupacion", "Ocupación o actividad habitual"),
      text("responsable", "Representante o persona cuidadora, si corresponde"),
      text("contacto_emergencia", "Contacto de emergencia, parentesco y teléfono"),
      date("fecha_ingreso", "Fecha de evaluación"), text("referido", "Procedencia o profesional que refiere"),
      text("consulta_por", "Motivo de consulta", { wide: true, maxlength: 500 }),
      area("expectativas", "Qué espera lograr la persona"), area("consentimiento", "Consentimiento y acuerdos de atención"),
    ]);
  }

  function firmaProfesional(profesion) {
    return { ...group("Profesional responsable", [
      text("medico_nombre", profesion), text("numero_junta", "Número de junta"),
    ]), signature: true };
  }

  const TYPES = {
    general: {
      label: "Medicina general",
      short: "General",
      desc: "Consulta de medicina general: antecedentes, signos vitales, examen físico, diagnósticos y tratamientos.",
      blocks: [
        group("Información personal", [
          text("nombre", "Nombre", { required: true }),
          select("sexo", "Sexo", ["Femenino", "Masculino", "Otro"]),
          num("edad", "Edad"),
          date("fecha_nacimiento", "Fecha de nacimiento"),
          text("dui", "DUI"),
          date("fecha_consulta", "Fecha de consulta"),
          time("hora_inicio_hc", "Hora de inicio de la HC"),
          text("consulta_por", "Consulta / consultó por", { wide: true }),
        ]),
        group("Presente enfermedad", [
          area("presente_enfermedad", "Presente enfermedad", { wide: true }),
        ]),
        list("antecedentes", "Antecedentes", [date("fecha"), text("detalle", "Detalle", { wide: true })]),
        list("alergias", "Alergias", [date("fecha"), text("detalle", "Detalle", { wide: true })]),
        list("medicamentos", "Medicamentos", [
          date("fecha"), text("medicamento", "Medicamento"), text("dosis", "Dosis"), text("frecuencia", "Frecuencia"),
        ]),
        list("signos_vitales", "Signos vitales", [
          date("fecha"),
          text("presion_arterial", "Presión arterial"),
          text("temperatura", "Temperatura (°C)"),
          text("frecuencia_cardiaca", "Frec. cardíaca (lpm)"),
          text("frecuencia_respiratoria", "Frec. respiratoria (rpm)"),
          text("saturacion_o2", "Saturación O2 (%)"),
          text("peso", "Peso (kg)"),
          text("talla", "Talla (cm)"),
        ]),
        group("Examen físico", [
          area("examen_fisico", "Examen físico (general)", { wide: true }),
          ...sistemas(false),
        ]),
        list("consultas", "Consultas", [date("fecha"), text("motivo", "Motivo"), area("notas", "Notas")]),
        list("diagnosticos", "Diagnósticos", [date("fecha"), text("diagnostico", "Diagnóstico"), area("notas", "Notas")]),
        list("tratamientos", "Tratamientos", [date("fecha"), text("tratamiento", "Tratamiento"), area("notas", "Notas")]),
        list("seguimientos", "Seguimientos", [date("fecha"), area("notas", "Notas")]),
        list("actividades", "Actividades donde fue atendido", [
          date("fecha"), text("actividad", "Actividad"), text("lugar", "Lugar"),
        ]),
        firma(),
      ],
    },

    nino_sano: {
      label: "Control de niño sano",
      short: "Niño sano",
      desc: "Control de niño sano: crecimiento, vacunación, desarrollo psicomotor y examen físico.",
      blocks: [
        group("Datos generales", [
          text("nombre", "Nombre", { required: true }),
          select("sexo", "Sexo", ["Femenino", "Masculino"]),
          date("fecha_nacimiento", "Fecha de nacimiento"),
          text("edad", "Edad", { placeholder: "ej. 8 meses, 3 años" }),
          time("hora", "Hora"),
          select("tipo_visita", "Tipo de visita", ["Control sano", "Seguimiento"]),
        ]),
        list("crecimiento", "Crecimiento", [
          date("fecha"),
          text("peso", "Peso (kg)", { inputmode: "decimal" }),
          text("talla", "Talla / estatura (cm)", { inputmode: "decimal" }),
          text("perimetro_cefalico", "Perímetro cefálico (cm)", { inputmode: "decimal" }),

          text("imc", "IMC", { computed: true }),
          text("peso_edad", "Peso / edad", { computed: true }),
          text("talla_edad", "Talla / edad", { computed: true }),
          text("pc_edad", "PC / edad", { computed: true }),
          text("imc_edad", "IMC / edad", { computed: true }),
          text("peso_talla", "Peso / talla", { computed: true }),
        ]),
        growth("Curvas de crecimiento OMS"),
        group("Motivo de consulta y enfermedad actual", [
          area("consulta_por", "Motivo de consulta", { wide: true }),
          area("presente_enfermedad", "Presente enfermedad", { wide: true }),
        ]),
        group("Antecedentes prenatales y del parto", [
          text("edad_gestacional", "Edad gestacional (semanas)"),
          select("tipo_parto", "Tipo de parto", ["Vaginal", "Cesárea", "Otro"]),
          text("peso_nacer", "Peso al nacer (kg)"),
          text("talla_nacer", "Talla al nacer (cm)"),
          area("complicaciones_parto", "Complicaciones prenatales o del parto", { wide: true }),
        ]),
        group("Antecedentes patológicos", [
          area("ap_medicos", "Médicos"),
          area("ap_quirurgicos", "Quirúrgicos"),
          area("ap_traumaticos", "Traumáticos"),
          area("ap_alergicos", "Alérgicos"),
          area("ap_otros", "Otros"),
        ]),
        group("Antecedentes familiares", [
          area("antecedentes_familiares", "Antecedentes familiares", { wide: true }),
        ]),
        list("alergias", "Alergias", [date("fecha"), text("alergeno", "Alérgeno"), text("reaccion", "Reacción")]),
        group("Alimentación y lactancia", [
          select("lactancia", "Tipo de lactancia", ["Materna exclusiva", "Mixta", "Fórmula", "Ya no recibe lactancia"]),
          text("suplementos", "Suplementos (hierro, vitaminas, etc.)"),
          area("alimentacion_actual", "Alimentación actual", { wide: true }),
        ]),
        list("vacunas", "Esquema de vacunación", [
          date("fecha"), text("vacuna", "Vacuna"), text("dosis", "Dosis"), text("observaciones", "Observaciones", { wide: true }),
        ]),
        group("Desarrollo psicomotor", [
          area("dp_motor_grueso", "Motor grueso"),
          area("dp_motor_fino", "Motor fino"),
          area("dp_lenguaje", "Lenguaje"),
          area("dp_social", "Social y adaptativo"),
        ]),
        group("Examen físico: signos vitales", [
          text("sv_pa", "PA"),
          text("sv_fc", "FC (lpm)"),
          text("sv_fr", "FR (rpm)"),
          text("sv_sato2", "SatO2 (%)"),
          text("sv_temp", "Tº (°C)"),
        ]),
        group("Examen físico: sistemas", sistemas(true)),
        list("diagnosticos", "Diagnósticos", [date("fecha"), text("diagnostico", "Diagnóstico"), area("notas", "Notas")]),
        list("tratamientos", "Tratamientos", [date("fecha"), text("tratamiento", "Tratamiento"), area("notas", "Notas")]),
        group("Plan e indicaciones", [
          area("plan", "Plan", { wide: true }),
          area("indicaciones", "Indicaciones y educación", { wide: true }),
        ]),
        list("seguimientos", "Seguimientos", [date("fecha"), area("notas", "Notas")]),
        group("Próxima cita", [
          date("proxima_cita", "Fecha de la próxima cita"),
          text("proxima_cita_motivo", "Motivo"),
        ]),
        firma(),
      ],
    },

    nutricion: {
      label: "Expediente de nutrición",
      short: "Nutrición",
      desc: "Evaluación alimentaria, antropometría, plan nutricional y controles.",
      blocks: [
        identificacionClinica(),
        group("Historia clínica y nutricional", [
          area("antecedentes", "Enfermedades, cirugías y antecedentes familiares"),
          area("tratamientos", "Medicamentos y suplementos (dosis y horario)"),
          area("alergias", "Alergias, alimento implicado y reacción"),
          area("intolerancias", "Intolerancias y síntomas digestivos"),
          area("peso_previo", "Peso habitual, cambios recientes y período"),
          area("etapa", "Etapa de vida, embarazo, lactancia o alimentación infantil, si corresponde"),
          area("dietas_previas", "Tratamientos nutricionales previos y resultados"),
          area("actividad", "Actividad física, descanso y rutina diaria"),
        ]),
        group("Historia alimentaria y entorno", [
          area("patron", "Horarios, frecuencia de consumo y porciones habituales"),
          area("liquidos", "Agua, otras bebidas y alcohol"),
          area("preferencias", "Preferencias, prácticas culturales y restricciones"),
          area("acceso", "Disponibilidad de alimentos, presupuesto y preparación en casa"),
          area("conducta", "Apetito, saciedad y relación con la comida"),
          area("via", "Vía de alimentación, textura, masticación y deglución"),
        ]),
        list("recordatorios", "Recordatorio de 24 horas", [
          date("fecha", "Día de consumo"), time("hora", "Hora"), text("tiempo", "Tiempo de comida o refrigerio"),
          area("alimentos", "Alimentos, bebidas y preparación"), text("porcion", "Cantidad o medida casera"),
          text("contexto", "Lugar y circunstancias"),
        ]),
        list("antropometria", "Mediciones antropométricas", [
          date("fecha"), num("peso", "Peso (kg)", { step: "any", min: 0 }),
          num("talla", "Talla o longitud (cm)", { step: "any", min: 0 }),
          num("cintura", "Perímetro de cintura (cm)", { step: "any", min: 0 }),
          num("brazo", "Perímetro braquial (cm)", { step: "any", min: 0 }),
          text("imc", "IMC (kg/m²)", { computed: true }),
          text("referencia", "Indicador, referencia por edad y puntaje Z o percentil, si corresponde"),
          area("condiciones", "Método, condiciones de medición y otras medidas"),
        ]),
        group("Exploración y tamizaje nutricional", [
          area("exploracion", "Masa muscular, tejido adiposo, edema, hidratación y otros hallazgos"),
          area("signos", "Signos vitales y hallazgos pertinentes"),
          area("tamizaje", "Instrumento de tamizaje, fecha, resultado y valoración"),
        ]),
        list("laboratorios", "Resultados de laboratorio", [
          date("fecha"), text("prueba", "Prueba"), text("resultado", "Resultado y unidad"),
          text("referencia", "Intervalo del laboratorio"), area("interpretacion", "Interpretación clínica"),
        ]),
        list("diagnosticos_nutricionales", "Diagnóstico nutricional", [
          date("fecha"), text("problema", "Problema nutricional"),
          area("etiologia", "Causa o factores relacionados"), area("evidencia", "Signos y síntomas que lo sustentan"),
        ]),
        list("planes", "Plan de alimentación e intervención", [
          date("fecha"), text("profesional", "Nutricionista responsable"),
          area("objetivos", "Objetivos acordados, indicador y plazo"),
          area("requerimientos", "Requerimientos de energía, proteína y líquidos, con unidades y método"),
          area("prescripcion", "Plan alimentario, distribución, preparaciones y porciones"),
          area("apoyo", "Suplementación o soporte nutricional indicado"),
          area("educacion", "Educación alimentaria y acuerdos con la persona o su familia"),
        ]),
        list("controles", "Controles de nutrición", [
          date("fecha"), text("profesional", "Nutricionista responsable"),
          area("evolucion", "Cambios en ingesta, síntomas y tolerancia"),
          area("indicadores", "Evolución de medidas, laboratorios y metas"),
          area("barreras", "Dificultades, recursos y cumplimiento del plan"),
          area("ajustes", "Ajustes acordados"), date("proxima", "Próximo control"),
        ]),
        group("Cierre o derivación", [
          date("fecha_cierre", "Fecha"), area("resultado_final", "Motivo, resultados y metas pendientes"),
          area("continuidad", "Indicaciones, referencia y continuidad del cuidado"),
        ]),
        firmaProfesional("Nombre del nutricionista"),
      ],
    },

    fisioterapia: {
      label: "Expediente de fisioterapia",
      short: "Fisioterapia",
      desc: "Evaluación del movimiento y la función, tratamiento por sesión y reevaluaciones.",
      blocks: [
        identificacionClinica(),
        group("Historia del problema", [
          area("historia", "Inicio, mecanismo de lesión y evolución"),
          area("diagnostico_medico", "Diagnóstico de referencia y estudios disponibles"),
          area("antecedentes", "Antecedentes médicos, quirúrgicos, lesiones y caídas"),
          area("medicacion", "Medicamentos, alergias y tratamientos previos"),
          area("precauciones", "Precauciones, restricciones de carga y contraindicaciones"),
          area("alertas", "Signos de alarma evaluados y conducta adoptada"),
        ]),
        list("dolor", "Evaluación del dolor", [
          date("fecha"), text("region", "Localización, lado e irradiación"),
          text("caracter", "Carácter y comportamiento a lo largo del día"),
          num("reposo", "Intensidad en reposo (0–10)", { min: 0, max: 10 }),
          num("movimiento", "Intensidad con movimiento (0–10)", { min: 0, max: 10 }),
          area("factores", "Actividad que lo provoca, agravantes y alivio"),
        ]),
        group("Examen físico y funcional", [
          area("signos", "Signos vitales y respuesta al esfuerzo"),
          area("inspeccion", "Postura, alineación, piel, cicatrices y edema"),
          area("palpacion", "Palpación y sensibilidad local"),
          area("neurologico", "Sensibilidad, tono, reflejos y coordinación"),
          area("cardiorrespiratorio", "Patrón respiratorio, tolerancia al ejercicio y fatiga"),
          area("marcha", "Marcha, equilibrio, transferencias y ayudas técnicas"),
          area("funcion", "Autonomía antes y después del inicio del problema"),
          area("participacion", "Actividades limitadas, trabajo, participación y barreras del entorno"),
        ]),
        list("mediciones", "Movilidad y fuerza", [
          date("fecha"), text("segmento", "Articulación, movimiento o grupo muscular"),
          select("lado", "Lado", ["Derecho", "Izquierdo", "Bilateral", "Línea media"]),
          text("activo", "Rango activo (°)"), text("pasivo", "Rango pasivo (°)"),
          text("fuerza", "Fuerza, escala o unidad utilizada"),
          area("metodo", "Posición, instrumento, dolor y compensaciones"),
        ]),
        list("pruebas_funcionales", "Pruebas clínicas y escalas funcionales", [
          date("fecha"), text("prueba", "Prueba o escala"), text("resultado", "Resultado, puntaje o unidad"),
          area("condiciones", "Condiciones de aplicación e interpretación"),
        ]),
        group("Diagnóstico funcional y pronóstico", [
          area("diagnostico_funcional", "Diagnóstico fisioterapéutico"),
          area("problemas", "Deficiencias y limitaciones prioritarias"),
          area("pronostico", "Pronóstico funcional y factores que influyen en la recuperación"),
        ]),
        list("metas", "Objetivos funcionales", [
          date("fecha"), text("actividad", "Actividad que la persona desea recuperar"),
          text("inicial", "Capacidad inicial"), text("meta", "Meta medible"), date("plazo", "Fecha prevista"),
        ]),
        list("planes", "Plan de tratamiento", [
          date("fecha"), text("profesional", "Fisioterapeuta responsable"),
          area("intervenciones", "Intervenciones previstas y dosificación"),
          text("frecuencia", "Frecuencia y duración previstas"),
          area("domicilio", "Programa en casa, instrucciones y precauciones"),
          date("reevaluacion", "Fecha prevista de reevaluación"),
        ]),
        list("sesiones", "Registro de sesiones", [
          date("fecha"), text("profesional", "Fisioterapeuta responsable"),
          area("subjetivo", "Cambios referidos desde la última sesión"),
          area("objetivo", "Hallazgos antes del tratamiento"),
          area("tratamiento", "Técnicas, ejercicios, región tratada y dosis aplicada"),
          area("respuesta", "Respuesta al tratamiento e incidencias"),
          area("siguiente", "Ajustes, indicaciones en casa y plan para la siguiente sesión"),
          date("proxima", "Próxima cita"),
        ]),
        list("reevaluaciones", "Reevaluaciones funcionales", [
          date("fecha"), text("profesional", "Fisioterapeuta responsable"),
          area("comparacion", "Comparación con la evaluación inicial"),
          area("logros", "Objetivos alcanzados y limitaciones persistentes"),
          area("decision", "Decisión clínica y ajustes al plan"),
        ]),
        group("Alta o derivación", [
          date("fecha_alta", "Fecha"), text("motivo_alta", "Motivo de cierre o referencia"),
          area("estado_alta", "Estado funcional al cierre y objetivos pendientes"),
          area("continuidad", "Programa domiciliario, seguimiento y profesional de referencia"),
        ]),
        firmaProfesional("Nombre del fisioterapeuta"),
      ],
    },

    psicologico: {
      label: "Expediente psicológico",
      short: "Psicológico",
      desc: "Evaluación y seguimiento psicológico: examen mental, pruebas aplicadas, plan terapéutico y notas de sesión.",
      blocks: [
        group("Datos personales", [
          text("nombre", "Nombre completo", { required: true }),
          select("sexo", "Sexo", ["Femenino", "Masculino", "Otro"]),
          num("edad", "Edad"),
          date("fecha_nacimiento", "Fecha de nacimiento"),
          text("dui", "DUI"),
          text("telefono", "Teléfono de contacto"),
          text("residencia", "Lugar de residencia"),
          text("contacto_emergencia", "Contacto de emergencia, parentesco y teléfono"),
          text("responsable", "Representante o acompañante, si corresponde"),
          text("escolaridad", "Escolaridad"),
          text("ocupacion", "Ocupación"),
          select("estado_civil", "Estado civil", ["Soltero/a", "Casado/a", "Unión libre", "Divorciado/a", "Viudo/a"]),
        ]),
        group("Entrevista inicial", [
          date("fecha_entrevista", "Fecha de la entrevista"),
          text("referencia", "Referido por"),
          text("informante", "Quién aporta la información"),
          area("consentimiento", "Consentimiento, asentimiento y acuerdos de confidencialidad"),
        ]),
        group("Motivo de consulta", [
          area("consulta_por", "Motivo de consulta", { wide: true }),
          area("historia_problema", "Historia del problema", { wide: true }),
        ]),
        group("Antecedentes", [
          area("ant_personales", "Antecedentes personales"),
          area("atenciones_previas", "Atenciones psicológicas o psiquiátricas previas"),
          area("medicacion_consumo", "Medicación actual y consumo de sustancias"),
          area("funcionamiento", "Vida familiar, social, académica o laboral"),
          area("ant_familiares", "Antecedentes familiares"),
        ]),
        group("Historia del desarrollo", [
          area("historia_desarrollo", "Historia del desarrollo", { wide: true }),
        ]),
        group("Examen mental", [
          area("em_apariencia", "Apariencia y conducta"),
          area("em_animo", "Estado de ánimo y afecto"),
          area("em_pensamiento", "Pensamiento"),
          area("em_percepcion", "Percepción"),
          area("em_orientacion", "Orientación"),
          area("em_memoria", "Memoria y atención"),
          area("em_lenguaje", "Lenguaje"),
          area("em_juicio", "Juicio e insight"),
        ]),
        list("valoraciones_seguridad", "Valoración de seguridad", [
          date("fecha"), text("profesional", "Profesional responsable"),
          area("hallazgos", "Ideación suicida, intención, plan y acceso a medios"),
          area("antecedentes", "Autolesiones e intentos previos"),
          area("apoyos", "Factores de protección y red de apoyo"),
          area("valoracion", "Valoración clínica y fundamento"),
          area("acciones", "Medidas acordadas, derivación y seguimiento"),
        ]),
        escala("hamilton", "Escala de ansiedad de Hamilton", itemsHamilton, nivelesHamilton,
          "Después de la entrevista, el profesional valora la intensidad y frecuencia de cada síntoma."),
        escala("beck", "Escala de desesperanza de Beck", itemsBeck, respuestasBeck,
          "La persona indica si cada afirmación es verdadera o falsa en su situación personal."),
        list("pruebas", "Pruebas aplicadas", [date("fecha"), text("prueba", "Prueba"), area("resultado", "Resultado")]),
        group("Impresión diagnóstica", [
          area("impresion_diagnostica", "Impresión diagnóstica", { wide: true }),
        ]),
        group("Plan terapéutico", [
          area("plan_terapeutico", "Plan terapéutico", { wide: true }),
        ]),
        list("notas_sesion", "Notas de sesión", [
          date("fecha"), text("profesional", "Profesional responsable"),
          area("notas", "Evolución y temas abordados"), area("intervencion", "Intervención realizada"),
          area("respuesta", "Respuesta a la intervención"), area("acuerdos", "Acuerdos para la próxima sesión"),
          date("proxima", "Próxima cita"),
        ]),
        list("seguimientos", "Seguimiento", [date("fecha"), area("notas", "Notas")]),
        firma(),
      ],
    },
  };

  const TYPE_KEYS = Object.keys(TYPES);

  let currentUser = null;
  let expedientes = [];
  let activeId = null;
  let activeRecord = null;
  let mode = "view";
  let draft = null;

  const $ = (id) => document.getElementById(id);
  const gate = $("gate");
  const app = $("app");
  const userChip = $("userChip");
  const logoutBtn = $("logoutBtn");
  const logoImg = $("logoImg");
  const logoSlot = $("logoSlot");
  const searchInput = $("searchInput");
  const typeFilter = $("typeFilter");
  const newBtn = $("newBtn");
  const listEmpty = $("listEmpty");
  const expedienteList = $("expedienteList");
  const detailEmpty = $("detailEmpty");
  const detailContent = $("detailContent");
  const confirmDialog = $("confirmDialog");
  const confirmBody = $("confirmBody");
  const confirmCancel = $("confirmCancel");
  const confirmAccept = $("confirmAccept");
  const toast = $("toast");

  logoImg.addEventListener("error", () => logoSlot.classList.add("no-logo"), { once: true });

  function showToast(message, kind) {
    toast.textContent = message;
    toast.classList.toggle("error", kind === "error");
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  const hasValue = (v) => v !== undefined && v !== null && String(v).trim() !== "";

  function formatEdad(edad) {
    if (!hasValue(edad)) return "";
    const s = String(edad).trim();
    return /^\d+(\.\d+)?$/.test(s) ? `${s} años` : s;
  }

  const typeOf = (t) => (TYPES[t] ? t : "general");

  function knownKeys(tipo) {
    const keys = new Set();
    for (const b of TYPES[tipo].blocks) {
      if (b.kind === "fields") b.fields.forEach((f) => keys.add(f.name));
      else if (b.kind === "list") keys.add(b.key);
    }
    return keys;
  }

  function emptyDraft(tipo) {
    const d = { id: null, tipo, _extra: {} };
    for (const b of TYPES[tipo].blocks) {
      if (b.kind === "fields") b.fields.forEach((f) => { d[f.name] = ""; });
      else if (b.kind === "list") d[b.key] = [];
    }
    return d;
  }

  function flatten(row) {
    const tipo = typeOf(row.tipo);
    const m = { id: row.id, tipo, updated_at: row.updated_at };
    COLUMN_SCALARS.forEach((k) => { m[k] = row[k] ?? ""; });
    if (tipo === "general") {
      LEGACY_LISTS.forEach((k) => { m[k] = Array.isArray(row[k]) ? row[k] : []; });
    }

    const known = knownKeys(tipo);
    m._extra = {};
    if (tipo === "general") {
      GENERAL_COLUMNS.forEach((k) => { m[k] = row[k] ?? ""; });
    }
    if (tipo === "nino_sano" && !hasValue(m.medico_nombre) && hasValue((row.datos || {}).medico_responsable)) {
      m.medico_nombre = row.datos.medico_responsable;
    }
    for (const [k, v] of Object.entries(row.datos || {})) {
      if (tipo === "general" && GENERAL_COLUMNS.includes(k)) {

        if (!hasValue(m[k]) && hasValue(v)) m[k] = v;
      } else if (known.has(k)) m[k] = v;
      else m._extra[k] = v;
    }
    return m;
  }

  function buildPayload(d) {
    const payload = { tipo: d.tipo, datos: { ...(d._extra || {}) } };
    const put = (key, value) => {
      if (COLUMN_SCALARS.includes(key)) payload[key] = value;
      else if (d.tipo === "general" && GENERAL_COLUMNS.includes(key)) {
        payload[key] = value;
        payload.datos[key] = "";
      }
      else if (d.tipo === "general" && LEGACY_LISTS.includes(key)) payload[key] = value;
      else payload.datos[key] = value;
    };
    for (const b of TYPES[d.tipo].blocks) {
      if (b.kind === "fields") b.fields.forEach((f) => put(f.name, d[f.name] ?? ""));
      else if (b.kind === "list") put(b.key, (d[b.key] || []).filter((item) => Object.values(item).some(hasValue)));
    }
    return payload;
  }

  async function api(path, options = {}) {
    const res = await fetch(path, {
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    if (res.status === 401) {
      redirectToLogin();
      throw new Error("unauthorized");
    }
    let data = null;
    try { data = await res.json(); } catch {  }
    if (!res.ok || !data || data.ok === false) {
      throw new Error((data && data.error) || `http_${res.status}`);
    }
    return data;
  }

  function redirectToLogin() {
    window.location.href = "/aula/";
  }

  async function checkSession() {
    try {
      const data = await api(API.me);
      currentUser = data.username;
      userChip.textContent = currentUser;
      gate.classList.add("hidden");
      app.classList.remove("hidden");
      await loadList();
    } catch {
      redirectToLogin();
    }
  }

  logoutBtn.addEventListener("click", async () => {
    try { await api(API.logout, { method: "POST" }); } catch {  }
    redirectToLogin();
  });

  async function loadList() {
    try {
      const data = await api(API.list);
      expedientes = data.expedientes || [];
      renderList();
    } catch {
      listEmpty.textContent = "No se pudo cargar la lista de expedientes.";
      listEmpty.classList.remove("hidden");
    }
  }

  function renderList() {
    const q = searchInput.value.trim().toLowerCase();
    const tipo = typeFilter.value;
    const filtered = expedientes.filter((e) => {
      if (tipo && typeOf(e.tipo) !== tipo) return false;
      return !q || (e.nombre || "").toLowerCase().includes(q) || (e.dui || "").toLowerCase().includes(q);
    });

    expedienteList.innerHTML = "";
    if (filtered.length === 0) {
      listEmpty.textContent = expedientes.length === 0
        ? "Aún no hay expedientes. Crea el primero con “+ Nuevo”."
        : "Sin resultados para tu búsqueda.";
      listEmpty.classList.remove("hidden");
      return;
    }
    listEmpty.classList.add("hidden");

    for (const e of filtered) {
      const t = typeOf(e.tipo);
      const edad = formatEdad(e.edad);
      const li = document.createElement("li");
      li.className = "expediente-item" + (e.id === activeId ? " active" : "");
      li.innerHTML = `
        <div class="expediente-item-top">
          <div class="expediente-item-name">${escapeHtml(e.nombre)}</div>
          <span class="badge badge-${t}">${escapeHtml(TYPES[t].short)}</span>
        </div>
        <div class="expediente-item-meta">
          ${edad ? `<span>${escapeHtml(edad)}</span>` : ""}
          ${e.dui ? `<span>DUI ${escapeHtml(e.dui)}</span>` : ""}
        </div>`;
      li.addEventListener("click", () => openExpediente(e.id));
      expedienteList.appendChild(li);
    }
  }

  searchInput.addEventListener("input", renderList);
  typeFilter.addEventListener("change", renderList);

  newBtn.addEventListener("click", () => {
    activeId = null;
    activeRecord = null;
    draft = null;
    mode = "choose";
    renderList();
    renderDetail();
  });

  async function openExpediente(id) {
    activeId = id;
    mode = "view";
    growthUI.range = null;
    renderList();
    detailEmpty.classList.add("hidden");
    detailContent.classList.remove("hidden");
    detailContent.innerHTML = `<p style="color:var(--text-low)">Cargando expediente…</p>`;
    try {
      const data = await api(API.item(id));
      activeRecord = flatten(data.expediente);
      draft = null;
      renderDetail();
    } catch {
      showToast("No se pudo cargar el expediente.", "error");
    }
  }

  function renderDetail() {
    if (mode === "choose") {
      detailEmpty.classList.add("hidden");
      detailContent.classList.remove("hidden");
      detailContent.innerHTML = renderChooser();
      wireChooser();
      return;
    }
    if (mode === "new") {
      detailEmpty.classList.add("hidden");
      detailContent.classList.remove("hidden");
      detailContent.innerHTML = renderForm(draft, true);
      wireForm(true);
      refreshGrowth();
      return;
    }
    if (!activeRecord) {
      detailEmpty.classList.remove("hidden");
      detailContent.classList.add("hidden");
      return;
    }
    detailEmpty.classList.add("hidden");
    detailContent.classList.remove("hidden");
    if (mode === "edit") {
      detailContent.innerHTML = renderForm(draft, false);
      wireForm(false);
    } else {
      detailContent.innerHTML = renderView(activeRecord);
      wireView();
    }
    refreshGrowth();
  }

  function renderChooser() {
    const cards = TYPE_KEYS.map((k) => `
      <button type="button" class="type-card" data-type="${k}">
        <span class="badge badge-${k}">${escapeHtml(TYPES[k].short)}</span>
        <span class="type-card-title">${escapeHtml(TYPES[k].label)}</span>
        <span class="type-card-desc">${escapeHtml(TYPES[k].desc)}</span>
      </button>`).join("");
    return `
      <div class="detail-header"><h1>Nuevo expediente</h1></div>
      <p class="detail-subline">Elige el tipo de expediente que vas a abrir</p>
      <div class="type-grid">${cards}</div>
      <button type="button" class="btn-ghost" id="chooserCancel">Cancelar</button>`;
  }

  function wireChooser() {
    detailContent.querySelectorAll(".type-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        draft = emptyDraft(btn.getAttribute("data-type"));
        growthUI.range = null;
        mode = "new";
        renderDetail();
      });
    });
    $("chooserCancel").addEventListener("click", () => {
      mode = "view";
      renderDetail();
    });
  }

  const growthUI = { ind: "wfa", range: null };
  let growthTimer = null;

  function renderGrowthBlock(block) {
    return `
      <div class="section-block growth-block">
        <h3 class="section-block-title">${escapeHtml(block.title)} <span class="section-count">OMS</span></h3>
        <div class="growth-panel" data-growth-panel></div>
      </div>`;
  }

  function growthRecord() {
    if (mode === "view") return activeRecord;
    const form = $("expedienteForm");
    if (form) syncDraftFromForm(form);
    return draft;
  }

  function applyComputed(form, analysis) {
    const block = form.querySelector('.section-block[data-list="crecimiento"]');
    if (!block) return;
    const cards = block.querySelectorAll(".entry-card");
    analysis.entries.forEach((en, i) => {
      const card = cards[i];
      if (!card) return;
      const vals = window.OMS.computedFields(en);
      for (const [k, v] of Object.entries(vals)) {
        const el = card.querySelector(`[data-field="${k}"]`);
        if (!el) continue;
        if (v !== null && v !== undefined) {
          el.value = v;
          el.setAttribute("data-auto", "1");
        } else if (el.getAttribute("data-auto") === "1") {
          el.value = "";
          el.removeAttribute("data-auto");
        }
      }
    });
  }

  function refreshGrowth() {
    const panel = detailContent.querySelector("[data-growth-panel]");
    if (!panel || !window.OMS) return;
    const rec = growthRecord();
    if (!rec) return;
    const analysis = window.OMS.analyzeRecord(rec, new Date());
    if (mode !== "view") applyComputed($("expedienteForm"), analysis);
    panel.innerHTML = window.OMS.renderPanel(analysis, growthUI);
  }

  function scheduleGrowth() {
    clearTimeout(growthTimer);
    growthTimer = setTimeout(refreshGrowth, 120);
  }

  detailContent.addEventListener("click", (ev) => {
    const tab = ev.target.closest("[data-gtab]");
    if (tab && !tab.disabled) {
      growthUI.ind = tab.getAttribute("data-gtab");
      growthUI.range = null;
      refreshGrowth();
      return;
    }
    const rg = ev.target.closest("[data-grange]");
    if (rg) {
      growthUI.range = rg.getAttribute("data-grange");
      refreshGrowth();
    }
  });

  function renderViewBlock(block, rec, isFirst) {
    const first = isFirst ? " first" : "";
    if (block.kind === "growth") return renderGrowthBlock(block);

    if (block.kind === "fields" && block.signature) {
      return `<div class="signature-block">${block.fields.map((f) => `
        <div class="info-field">
          <label>${escapeHtml(f.label)}</label>
          <div class="info-value">${escapeHtml(rec[f.name]) || "—"}</div>
        </div>`).join("")}</div>`;
    }

    if (block.kind === "fields") {
      const shown = isFirst ? block.fields : block.fields.filter((f) => hasValue(rec[f.name]));
      const body = shown.length
        ? `<div class="info-grid fields-grid">${shown.map((f) => `
            <div class="info-field${f.wide ? " info-field-wide" : ""}">
              <label>${escapeHtml(f.label)}</label>
              <div class="info-value">${escapeHtml(rec[f.name]) || "—"}</div>
            </div>`).join("")}</div>`
        : `<p class="section-empty-hint">Sin información.</p>`;
      return `
        <div class="section-block${first}">
          <h3 class="section-block-title">${escapeHtml(block.title)}</h3>
          ${body}
        </div>`;
    }

    const items = rec[block.key] || [];
    const entries = items.length
      ? items.map((item) => `
          <div class="entry-card">
            ${block.items ? `<strong>${resultadoEscala(block, item)}</strong>` : ""}
            <div class="entry-card-fields">
              ${block.fields.map((f) => `
                <div class="${f.type === "textarea" || f.wide ? "ef-wide" : ""}">
                  <span class="ef-label">${escapeHtml(f.label)}</span>
                  ${escapeHtml(item[f.name]) || "—"}
                </div>`).join("")}
            </div>
          </div>`).join("")
      : `<p class="section-empty-hint">Sin registros.</p>`;
    return `
      <div class="section-block${first}">
        <h3 class="section-block-title">${escapeHtml(block.title)} <span class="section-count">${items.length}</span></h3>
        ${entries}
      </div>`;
  }

  function renderView(rec) {
    const cfg = TYPES[rec.tipo];
    const blocks = cfg.blocks.map((b, i) => renderViewBlock(b, rec, i === 0)).join("");
    return `
      <div class="detail-header">
        <div class="detail-title-row">
          <h1>${escapeHtml(rec.nombre)}</h1>
          <span class="badge badge-${rec.tipo}">${escapeHtml(cfg.short)}</span>
        </div>
        <div class="detail-header-actions">
          <button type="button" class="btn-ghost" id="editBtn">Editar</button>
          <button type="button" class="btn-danger" id="deleteBtn">Eliminar</button>
        </div>
      </div>
      <p class="detail-subline">${escapeHtml(cfg.label)}</p>
      ${blocks}`;
  }

  function wireView() {
    $("editBtn").addEventListener("click", () => {
      mode = "edit";
      draft = { ...emptyDraft(activeRecord.tipo), ...JSON.parse(JSON.stringify(activeRecord)) };
      renderDetail();
    });
    $("deleteBtn").addEventListener("click", () => openConfirm(activeRecord));
  }

  function fieldControl(f, value, attr) {
    const v = escapeHtml(value ?? "");
    if (f.type === "select") {
      const current = String(value ?? "");
      const opts = f.options.map((o) =>
        `<option value="${escapeHtml(o)}"${o === current ? " selected" : ""}>${escapeHtml(o) || "—"}</option>`).join("");
      return `<select aria-label="${escapeHtml(f.label)}" ${attr}="${f.name}">${opts}</select>`;
    }
    if (f.type === "textarea") {
      return `<textarea aria-label="${escapeHtml(f.label)}" ${attr}="${f.name}" rows="2">${v}</textarea>`;
    }
    if (f.computed) {
      return `<input type="text" ${attr}="${f.name}" value="${v}" readonly tabindex="-1" placeholder="automático">`;
    }
    const limites = ["min", "max", "step", "maxlength"].filter(k => f[k] !== undefined)
      .map(k => ` ${k}="${escapeHtml(f[k])}"`).join("");
    return `<input aria-label="${escapeHtml(f.label)}"${limites} type="${f.type}" ${attr}="${f.name}" value="${v}"${f.required ? " required" : ""}${f.inputmode ? ` inputmode="${f.inputmode}"` : ""}${f.placeholder ? ` placeholder="${escapeHtml(f.placeholder)}"` : ""}>`;
  }

  function renderEntryRow(block, item, idx) {
    const fields = block.fields.map((f) => `
      <div class="field entry-field${f.type === "textarea" || f.wide ? " field-wide" : ""}">
        <label>${escapeHtml(f.label)}</label>
        ${f.hint ? `<small>${escapeHtml(f.hint)}</small>` : ""}
        ${fieldControl(f, item[f.name], "data-field")}
      </div>`).join("");
    return `
      <div class="entry-card" data-idx="${idx}">
        ${block.items ? `<output data-score aria-live="polite">${resultadoEscala(block, item)}</output>` : ""}
        <div class="entry-card-view">
          <div class="entry-card-edit-grid">${fields}</div>
          <button type="button" class="entry-remove-btn" data-remove="${idx}" title="Eliminar registro" aria-label="Eliminar registro">✕</button>
        </div>
      </div>`;
  }

  function renderFormBlock(block, d, isFirst) {
    const first = isFirst ? " first" : "";
    if (block.kind === "growth") return renderGrowthBlock(block);

    if (block.kind === "fields" && block.signature) {
      return `<div class="signature-block">${block.fields.map((f) => `
        <div class="field">
          <label>${escapeHtml(f.label)}</label>
          ${fieldControl(f, d[f.name], "data-key")}
        </div>`).join("")}</div>`;
    }

    if (block.kind === "fields") {
      const fields = block.fields.map((f) => `
        <div class="field${f.wide ? " field-wide" : ""}">
          <label>${escapeHtml(f.label)}${f.required ? " *" : ""}</label>
          ${fieldControl(f, d[f.name], "data-key")}
        </div>`).join("");
      return `
        <div class="section-block${first}">
          <h3 class="section-block-title">${escapeHtml(block.title)}</h3>
          <div class="info-grid fields-grid">${fields}</div>
        </div>`;
    }

    const items = d[block.key] || [];
    return `
      <div class="section-block${first}" data-list="${block.key}">
        <h3 class="section-block-title">${escapeHtml(block.title)} <span class="section-count">${items.length}</span></h3>
        ${block.instructions ? `<p>${escapeHtml(block.instructions)}</p>` : ""}
        <div class="entries-wrap">${items.map((item, idx) => renderEntryRow(block, item, idx)).join("")}</div>
        <button type="button" class="btn-add-entry" data-add="${block.key}">+ Agregar registro</button>
      </div>`;
  }

  function renderForm(d, isNew) {
    const cfg = TYPES[d.tipo];
    const blocks = cfg.blocks.map((b, i) => renderFormBlock(b, d, i === 0)).join("");
    return `
      <form id="expedienteForm">
        <div class="detail-header">
          <div class="detail-title-row">
            <h1>${isNew ? "Nuevo expediente" : escapeHtml(d.nombre || "Editar expediente")}</h1>
            <span class="badge badge-${d.tipo}">${escapeHtml(cfg.short)}</span>
          </div>
          <div class="detail-header-actions">
            <button type="button" class="btn-ghost" id="cancelBtn">Cancelar</button>
          </div>
        </div>
        <p class="detail-subline">${escapeHtml(cfg.label)}</p>
        ${blocks}
        <div class="form-actions">
          <button type="button" class="btn-ghost" id="cancelBtn2">Cancelar</button>
          <button type="submit" class="btn-primary" id="saveBtn">Guardar expediente</button>
        </div>
      </form>`;
  }

  function syncDraftFromForm(form) {
    form.querySelectorAll("[data-key]").forEach((el) => {
      draft[el.getAttribute("data-key")] = el.value;
    });
    form.querySelectorAll(".section-block[data-list]").forEach((block) => {
      const key = block.getAttribute("data-list");
      draft[key] = Array.from(block.querySelectorAll(".entry-card")).map((card) => {
        const item = {};
        card.querySelectorAll("[data-field]").forEach((el) => {
          item[el.getAttribute("data-field")] = el.value;
        });
        if (key === "antropometria") item.imc = calcularImc(item.peso, item.talla);
        return item;
      });
    });
  }

  function wireForm(isNew) {
    const form = $("expedienteForm");
    form.addEventListener("input", (event) => {
      if (!event.target.matches('[data-field="peso"], [data-field="talla"]')) return;
      const card = event.target.closest('[data-list="antropometria"] .entry-card');
      if (!card) return;
      card.querySelector('[data-field="imc"]').value = calcularImc(
        card.querySelector('[data-field="peso"]').value, card.querySelector('[data-field="talla"]').value
      );
    });
    form.addEventListener("input", scheduleGrowth);
    form.addEventListener("change", scheduleGrowth);

    form.addEventListener("change", (event) => {
      const card = event.target.closest(".entry-card");
      const score = card?.querySelector("[data-score]");
      if (!score) return;
      const key = card.closest("[data-list]").dataset.list;
      const block = TYPES.psicologico.blocks.find(b => b.key === key);
      const answers = Object.fromEntries(Array.from(card.querySelectorAll("select[data-field]"),
        el => [el.dataset.field, el.value]));
      score.textContent = resultadoEscala(block, answers);
    });

    function cancelEdit() {
      mode = "view";
      if (isNew) {
        activeId = null;
        activeRecord = null;
        renderList();
      }
      renderDetail();
    }
    $("cancelBtn").addEventListener("click", cancelEdit);
    $("cancelBtn2").addEventListener("click", cancelEdit);

    form.addEventListener("click", (ev) => {
      const addBtn = ev.target.closest("[data-add]");
      if (addBtn) {
        const key = addBtn.getAttribute("data-add");
        syncDraftFromForm(form);
        draft[key].push({});
        renderDetail();
        const last = detailContent.querySelector(`.section-block[data-list="${key}"] .entry-card:last-child input, .section-block[data-list="${key}"] .entry-card:last-child textarea`);
        if (last) last.focus();
        return;
      }
      const rmBtn = ev.target.closest("[data-remove]");
      if (rmBtn) {
        const key = rmBtn.closest(".section-block").getAttribute("data-list");
        const idx = Number(rmBtn.getAttribute("data-remove"));
        const y = window.scrollY;
        syncDraftFromForm(form);
        draft[key].splice(idx, 1);
        renderDetail();
        window.scrollTo(0, y);
      }
    });

    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      syncDraftFromForm(form);
      if (window.OMS && form.querySelector('.section-block[data-list="crecimiento"]')) {
        applyComputed(form, window.OMS.analyzeRecord(draft, new Date()));
        syncDraftFromForm(form);
      }

      if (!hasValue(draft.nombre)) {
        showToast("El nombre es obligatorio.", "error");
        return;
      }

      const saveBtn = $("saveBtn");
      saveBtn.disabled = true;
      saveBtn.textContent = "Guardando…";

      try {
        const payload = JSON.stringify(buildPayload(draft));
        if (isNew) {
          const res = await api(API.list, { method: "POST", body: payload });
          showToast("Expediente creado.");
          await loadList();
          await openExpediente(res.id);
        } else {
          await api(API.item(activeId), { method: "PUT", body: payload });
          showToast("Expediente actualizado.");
          await loadList();
          await openExpediente(activeId);
        }
      } catch {
        showToast("No se pudo guardar el expediente.", "error");
        saveBtn.disabled = false;
        saveBtn.textContent = "Guardar expediente";
      }
    });
  }

  let pendingDelete = null;

  function openConfirm(rec) {
    pendingDelete = rec;
    confirmBody.textContent = `¿Eliminar el expediente de ${rec.nombre}? Esta acción no se puede deshacer.`;
    confirmDialog.classList.remove("hidden");
  }

  confirmCancel.addEventListener("click", () => {
    pendingDelete = null;
    confirmDialog.classList.add("hidden");
  });

  confirmAccept.addEventListener("click", async () => {
    if (!pendingDelete) return;
    const rec = pendingDelete;
    pendingDelete = null;
    confirmDialog.classList.add("hidden");
    try {
      await api(API.item(rec.id), { method: "DELETE" });
      showToast("Expediente eliminado.");
      if (activeId === rec.id) {
        activeId = null;
        activeRecord = null;
        mode = "view";
        renderDetail();
      }
      await loadList();
    } catch {
      showToast("No se pudo eliminar el expediente.", "error");
    }
  });

  checkSession();
})();
