export interface Iniciativa {
  categoria: string
  descripcionCategoria: string
  subcategoria: string
  descripcionSubcategoria: string
}

export const catalogoIniciativas: Iniciativa[] = [
  // Comunicados
  {
    categoria: 'Comunicados',
    descripcionCategoria: 'Esta categoría agrupa todos los pedidos relacionados con la creación, diseño o envío de mensajes oficiales de la universidad, tanto internos como externos. Sirve para mantener informada a la comunidad universitaria y al público general.',
    subcategoria: 'Comunicado Academico (Alumno y/ Docente)',
    descripcionSubcategoria: 'Solicita este servicio si necesitas que se prepare y envíe un mensaje relacionado con temas académicos, como clases, evaluaciones, cambios de horario o avisos importantes para estudiantes o docentes.'
  },
  {
    categoria: 'Comunicados',
    descripcionCategoria: 'Esta categoría agrupa todos los pedidos relacionados con la creación, diseño o envío de mensajes oficiales de la universidad, tanto internos como externos. Sirve para mantener informada a la comunidad universitaria y al público general.',
    subcategoria: 'Comunicado Externo',
    descripcionSubcategoria: 'Usa esta opción cuando se requiere enviar un mensaje oficial de la universidad a personas o instituciones fuera de la comunidad UNIACC, como empresas, autoridades u otras universidades.'
  },
  {
    categoria: 'Comunicados',
    descripcionCategoria: 'Esta categoría agrupa todos los pedidos relacionados con la creación, diseño o envío de mensajes oficiales de la universidad, tanto internos como externos. Sirve para mantener informada a la comunidad universitaria y al público general.',
    subcategoria: 'Comunicado Interno / Administrativo',
    descripcionSubcategoria: 'Selecciona esta subcategoría para comunicar algo a nivel interno, como avisos para equipos de trabajo, cambios administrativos, protocolos o eventos institucionales.'
  },
  {
    categoria: 'Comunicados',
    descripcionCategoria: 'Esta categoría agrupa todos los pedidos relacionados con la creación, diseño o envío de mensajes oficiales de la universidad, tanto internos como externos. Sirve para mantener informada a la comunidad universitaria y al público general.',
    subcategoria: 'Comunicado RRSS',
    descripcionSubcategoria: 'Elige esta opción si necesitas publicar una noticia, evento o aviso en las redes sociales oficiales de UNIACC (Instagram, Facebook, etc.).'
  },

  // Diseño Gráfico y Audiovisual
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Afiche',
    descripcionSubcategoria: 'Solicita un diseño visual en formato vertical para promocionar actividades, eventos o campañas. Puede imprimirse o usarse digitalmente.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Banner sitios y portales',
    descripcionSubcategoria: 'Pide aquí un diseño para banners que serán publicados en sitios web o portales de la universidad. Ideal para destacar información importante.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Carta no quorum',
    descripcionSubcategoria: 'Solicita aquí una carta formal y visualmente cuidada para informar la cancelación de una reunión o actividad por falta de asistencia.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Correo Antigüedad',
    descripcionSubcategoria: 'Usa esta opción si necesitas diseñar un correo conmemorativo o institucional relacionado con años de servicio.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Correo masivo',
    descripcionSubcategoria: 'Elige esta subcategoría para diseñar y enviar un correo institucional a múltiples destinatarios, como estudiantes o docentes.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Cumpleaños',
    descripcionSubcategoria: 'Pide una pieza gráfica para felicitar cumpleaños, generalmente dirigida a colaboradores de la universidad.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Diagramar informe o publicación',
    descripcionSubcategoria: 'Solicita aquí el diseño y diagramación de un documento extenso (informe, revista, memoria, etc.) para que sea visualmente atractivo y ordenado.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Elaborar cápsula audiovisual',
    descripcionSubcategoria: 'Pide la creación de un video corto y dinámico para explicar, promocionar o comunicar un tema específico. Ideal para difusión en redes o plataformas internas.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Elaborar y publicar nota periodística',
    descripcionSubcategoria: 'Usa esta opción si necesitas redactar y publicar una noticia sobre un hito, actividad o logro de la universidad.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Enviar kit digital (logo, imágenes, colores, plantillas)',
    descripcionSubcategoria: 'Solicita el paquete oficial de imagen institucional (logotipos, paleta de colores, plantillas, etc.) para asegurar uniformidad en tus presentaciones o documentos.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Imprimir material corporativo y documentos',
    descripcionSubcategoria: 'Pide ayuda para imprimir piezas gráficas como carpetas, informes, trípticos, etc., con identidad institucional.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Lienzo',
    descripcionSubcategoria: 'Solicita el diseño de un lienzo (impreso en gran formato), comúnmente usado en eventos o como fondo institucional.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Otro',
    descripcionSubcategoria: 'Si tu necesidad no se ajusta a las subcategorías anteriores, describe tu requerimiento gráfico o audiovisual aquí.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Panel',
    descripcionSubcategoria: 'Pide diseño y/o impresión de paneles informativos o decorativos para eventos o espacios institucionales.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Pendón',
    descripcionSubcategoria: 'Solicita un diseño vertical en base a estructura enrollable, ideal para señalización o eventos.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Pieza para RRSS',
    descripcionSubcategoria: 'Elige esta opción para pedir imágenes o gráficos diseñados específicamente para publicaciones en redes sociales.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Publicación Linkedin',
    descripcionSubcategoria: 'Solicita una pieza adaptada al formato de LinkedIn, ya sea para promoción, reconocimiento o noticias institucionales.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Señalética',
    descripcionSubcategoria: 'Pide diseño o impresión de letreros y señalización para guiar, informar o identificar espacios dentro de la universidad.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Tarjetas de presentación',
    descripcionSubcategoria: 'Solicita aquí el diseño de tarjetas profesionales con los datos de contacto de un colaborador o autoridad.'
  },
  {
    categoria: 'Diseño Gráfico y Audiovisual',
    descripcionCategoria: 'Esta categoría incluye todos los servicios relacionados con diseño visual, producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. Ideal para eventos, difusión, presentaciones o piezas institucionales.',
    subcategoria: 'Timbres',
    descripcionSubcategoria: 'Pide la creación o modificación de timbres institucionales (digitales o físicos).'
  },

  // e-campus
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Agregar intento evaluación',
    descripcionSubcategoria: 'Solicita que se permita un nuevo intento en una evaluación ya realizada, cuando hay errores o justificación.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Asignar roles sesión sincrónica',
    descripcionSubcategoria: 'Pide que se otorgue el rol adecuado (docente, expositor, moderador, etc.) a participantes en clases o reuniones en vivo.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Clonar cursos',
    descripcionSubcategoria: 'Solicita duplicar un curso ya creado (contenidos, estructura, etc.) para otro periodo o sección.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Corregir evaluación',
    descripcionSubcategoria: 'Usa esta opción para pedir ajustes en el contenido o configuración de una evaluación publicada.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Corregir fechas cursos',
    descripcionSubcategoria: 'Solicita modificar fechas de inicio, término o hitos dentro de un curso.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Corregir nota o calificación',
    descripcionSubcategoria: 'Pide corregir manualmente una calificación en el libro de notas cuando haya un error.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Corregir ponderación libro de calificaciones',
    descripcionSubcategoria: 'Solicita ajustar los porcentajes de las evaluaciones en el libro de notas para que sumen correctamente.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Crear cursos',
    descripcionSubcategoria: 'Pide la creación de un nuevo curso dentro de e-campus, ya sea para estudiantes, docentes o colaboradores.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Crear evaluación',
    descripcionSubcategoria: 'Solicita apoyo para generar una evaluación dentro de un curso, como prueba, control, tarea, etc.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Crear sesión sincrónica',
    descripcionSubcategoria: 'Pide que se cree una clase o reunión en vivo (por Zoom u otra herramienta) directamente desde e-campus.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Eliminar sesión sincrónica',
    descripcionSubcategoria: 'Solicita la eliminación de una clase en vivo programada, en caso de error o cambio de planificación.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Extender plazo evaluación',
    descripcionSubcategoria: 'Pide que se amplíe la fecha límite para rendir una evaluación, ya sea para un alumno o todo el curso.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Habilitar acceso colaborador',
    descripcionSubcategoria: 'Solicita acceso a e-campus para un colaborador administrativo o de apoyo académico.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Habilitar acceso docente',
    descripcionSubcategoria: 'Pide que se habilite la cuenta de un docente para que pueda ingresar a e-campus.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Habilitar acceso estudiante',
    descripcionSubcategoria: 'Solicita que se active el acceso de un estudiante a la plataforma e-campus.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Habilitar reproducción de podcast',
    descripcionSubcategoria: 'Pide que se active la opción para que los estudiantes o docentes puedan escuchar un podcast dentro del curso.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Habilitar reproducción de video',
    descripcionSubcategoria: 'Solicita activar la opción de reproducción de videos en la plataforma cuando no se puede visualizar correctamente.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Habilitar visualización de imagen',
    descripcionSubcategoria: 'Pide corregir errores que impiden ver imágenes cargadas en los cursos.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Modificar rol o permiso colaborador',
    descripcionSubcategoria: 'Solicita cambiar los permisos o el tipo de acceso de un colaborador en e-campus.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Modificar rol o permiso docente',
    descripcionSubcategoria: 'Pide ajustar el tipo de permisos que tiene un docente (por ejemplo, cambiar de co-docente a titular).'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Otros',
    descripcionSubcategoria: 'Usa esta opción si tu solicitud relacionada con e-campus no encaja en ninguna de las categorías anteriores. Explica tu requerimiento brevemente.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Recuperar contraseña colaborador',
    descripcionSubcategoria: 'Solicita ayuda para restablecer la clave de acceso de un colaborador que no puede ingresar a e-campus.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Recuperar contraseña docente',
    descripcionSubcategoria: 'Pide restablecer la clave de acceso de un docente en e-campus.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Recuperar contraseña estudiante',
    descripcionSubcategoria: 'Solicita el restablecimiento de contraseña para un estudiante con problemas de acceso.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Reparar link caído bibliografía',
    descripcionSubcategoria: 'Pide la corrección de un enlace roto en la sección de bibliografía del curso.'
  },
  {
    categoria: 'e-campus',
    descripcionCategoria: 'Esta categoría incluye todos los servicios asociados al uso y administración de la plataforma e-campus, que es el sistema que usan estudiantes, docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea.',
    subcategoria: 'Reparar link caído recursos adicionales',
    descripcionSubcategoria: 'Solicita la reparación de un enlace caído en la sección de recursos adicionales del curso.'
  },

  // Gestión colaboradores
  {
    categoria: 'Gestión colaboradores',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la activación, suspensión o reactivación de cuentas de colaboradores en los sistemas institucionales, gestionadas por el área de TI. Se aplica a personas que trabajan en la universidad, ya sea en áreas académicas o administrativas.',
    subcategoria: 'Dar de alta Colaborador (Gestión TI)',
    descripcionSubcategoria: 'Solicita la creación de una cuenta institucional para un nuevo colaborador (correo, accesos, sistemas, etc.). Es el primer paso para que pueda comenzar a trabajar.'
  },
  {
    categoria: 'Gestión colaboradores',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la activación, suspensión o reactivación de cuentas de colaboradores en los sistemas institucionales, gestionadas por el área de TI. Se aplica a personas que trabajan en la universidad, ya sea en áreas académicas o administrativas.',
    subcategoria: 'Dar de baja Colaborador (Gestión TI)',
    descripcionSubcategoria: 'Usa esta opción cuando un colaborador deja la universidad y se necesita desactivar sus cuentas de acceso institucional.'
  },
  {
    categoria: 'Gestión colaboradores',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la activación, suspensión o reactivación de cuentas de colaboradores en los sistemas institucionales, gestionadas por el área de TI. Se aplica a personas que trabajan en la universidad, ya sea en áreas académicas o administrativas.',
    subcategoria: 'Reactivar Colaborador (Gestión TI)',
    descripcionSubcategoria: 'Pide volver a habilitar los accesos de un colaborador que estuvo inactivo o suspendido y que retoma funciones.'
  },
  {
    categoria: 'Gestión colaboradores',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la activación, suspensión o reactivación de cuentas de colaboradores en los sistemas institucionales, gestionadas por el área de TI. Se aplica a personas que trabajan en la universidad, ya sea en áreas académicas o administrativas.',
    subcategoria: 'Suspender Colaborador (Gestión TI)',
    descripcionSubcategoria: 'Solicita la suspensión temporal de la cuenta de un colaborador sin eliminarla por completo (ej: licencias, permisos, etc.).'
  },

  // Gestión Sitios Web y Portales
  {
    categoria: 'Gestión Sitios Web y Portales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la actualización, mantenimiento o solución de problemas en los sitios web y portales institucionales que son utilizados por estudiantes, docentes, y público externo',
    subcategoria: 'Portal del Docente',
    descripcionSubcategoria: 'Solicita apoyo para actualizar contenidos, solucionar errores o agregar información en el Portal exclusivo para docentes.'
  },
  {
    categoria: 'Gestión Sitios Web y Portales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la actualización, mantenimiento o solución de problemas en los sitios web y portales institucionales que son utilizados por estudiantes, docentes, y público externo',
    subcategoria: 'Portal del Estudiante',
    descripcionSubcategoria: 'Pide asistencia para modificar o publicar contenidos en el Portal que usan los estudiantes, o bien reportar errores de acceso o visualización.'
  },
  {
    categoria: 'Gestión Sitios Web y Portales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la actualización, mantenimiento o solución de problemas en los sitios web y portales institucionales que son utilizados por estudiantes, docentes, y público externo',
    subcategoria: 'Sitio Web Institucional',
    descripcionSubcategoria: 'Usa esta opción para pedir modificaciones, publicaciones o correcciones en el sitio web principal de la universidad (www.uniacc.cl).'
  },
  {
    categoria: 'Gestión Sitios Web y Portales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la actualización, mantenimiento o solución de problemas en los sitios web y portales institucionales que son utilizados por estudiantes, docentes, y público externo',
    subcategoria: 'Sitio Web Radio UNIACC',
    descripcionSubcategoria: 'Solicita apoyo para administrar, actualizar o corregir información en el sitio web de la Radio (radio.uniacc.cl)'
  },

  // Servicios Generales
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Aire Acondicionado',
    descripcionSubcategoria: 'Solicita revisión, reparación o encendido/apagado de equipos de aire acondicionado en salas, oficinas o espacios comunes.'
  },
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Aseo',
    descripcionSubcategoria: 'Pide limpieza especial de un espacio, reposición de insumos o atención por situaciones de emergencia relacionadas con aseo.'
  },
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Electricidad',
    descripcionSubcategoria: 'Reporta problemas eléctricos como cortes de luz, enchufes dañados, luminarias que no funcionan, etc.'
  },
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Eventos (montaje)',
    descripcionSubcategoria: 'Solicita apoyo logístico para preparar un espacio para eventos: montaje de sillas, mesas, equipos, señalética, etc.'
  },
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Gasfiteria',
    descripcionSubcategoria: 'Reporta filtraciones de agua, problemas en baños, llaves dañadas o cualquier situación que requiera trabajo de gasfitería.'
  },
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Habilitación de puesto colaborador',
    descripcionSubcategoria: 'Pide preparar un espacio físico de trabajo para un nuevo colaborador: escritorio, silla, conexión eléctrica, red, etc.'
  },
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Impresión e instalación de señaleticas',
    descripcionSubcategoria: 'Solicita la impresión y colocación de señalética institucional en oficinas, pasillos, accesos, etc.'
  },
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Movilización',
    descripcionSubcategoria: 'Usa esta opción si se necesita transporte institucional para personas, equipos o materiales en actividades oficiales.'
  },
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Otros',
    descripcionSubcategoria: 'Si tu solicitud no encaja en ninguna subcategoría anterior, describe aquí tu requerimiento de apoyo general o logístico.'
  },
  {
    categoria: 'Servicios Generales',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros.',
    subcategoria: 'Seguridad',
    descripcionSubcategoria: 'Reporta situaciones que requieren atención de seguridad, como accesos, rondas, acompañamiento, pérdida de llaves, etc.'
  },

  // Soporte Sistemas de Gestión
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'Biblioteca',
    descripcionSubcategoria: 'Solicita ayuda si tienes problemas para acceder al sistema de Biblioteca o si necesitas soporte relacionado con su uso.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'Certifikate',
    descripcionSubcategoria: 'Pide asistencia si el sistema de certificados digitales (Certifikate) presenta errores o necesitas generar algún documento.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'CRM Admisión',
    descripcionSubcategoria: 'Usa esta opción si trabajas en admisión y necesitas soporte para el sistema que gestiona postulaciones o contactos con futuros estudiantes.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'CRM Difusión',
    descripcionSubcategoria: 'Solicita soporte técnico si estás en difusión y tienes problemas con el sistema que gestiona campañas o actividades promocionales.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'CRM Mesa de Ayuda',
    descripcionSubcategoria: 'Pide apoyo para el sistema que administra las solicitudes y tickets de la mesa de ayuda (interno).'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'CRM Rematricula',
    descripcionSubcategoria: 'Solicita asistencia para el sistema que gestiona el proceso de rematrícula de estudiantes.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'CRM Servicios',
    descripcionSubcategoria: 'Pide soporte si tienes problemas con el CRM que administra servicios estudiantiles u otras áreas internas.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'Fidelizador',
    descripcionSubcategoria: 'Solicita apoyo si tienes errores o dudas al usar este sistema para seguimiento o fidelización de estudiantes.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'Firma Electronica (DEC)',
    descripcionSubcategoria: 'Pide ayuda si tienes problemas para firmar digitalmente documentos con el sistema de Firma Electrónica usado en DEC.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'Interactio (Desarrollo Curricular)',
    descripcionSubcategoria: 'Solicita asistencia si trabajas en desarrollo curricular y necesitas soporte del sistema Interactio.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'Rexmas',
    descripcionSubcategoria: 'Usa esta subcategoría si necesitas ayuda con el sistema de gestión administrativa de Rexmas.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'Se Negocia',
    descripcionSubcategoria: 'Pide soporte para el sistema que gestiona las facturas dentro de la universidad.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'Sharepoint',
    descripcionSubcategoria: 'Solicita ayuda para acceder o modificar contenidos en los sitios internos de SharePoint de la universidad.'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'Softland',
    descripcionSubcategoria: 'Pide soporte si tienes problemas con el sistema contable y financiero de la universidad (Softland).'
  },
  {
    categoria: 'Soporte Sistemas de Gestión',
    descripcionCategoria: 'Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc.',
    subcategoria: 'U+',
    descripcionSubcategoria: 'Usa esta subcategoría si necesitas ayuda con el sistema U+, que centraliza información académica y administrativa.'
  },

  // Soporte Técnico TI Administrativo
  {
    categoria: 'Soporte Técnico TI Administrativo',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con problemas técnicos en equipos, software, conexión a internet y herramientas digitales que utilizan los colaboradores administrativos de la universidad.',
    subcategoria: 'Computador',
    descripcionSubcategoria: 'Solicita soporte si tu computador no enciende, funciona lento, tiene errores o necesita revisión técnica.'
  },
  {
    categoria: 'Soporte Técnico TI Administrativo',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con problemas técnicos en equipos, software, conexión a internet y herramientas digitales que utilizan los colaboradores administrativos de la universidad.',
    subcategoria: 'Correo Electrónico',
    descripcionSubcategoria: 'Pide ayuda si no puedes acceder a tu correo institucional, no recibes correos o tienes problemas para enviar.'
  },
  {
    categoria: 'Soporte Técnico TI Administrativo',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con problemas técnicos en equipos, software, conexión a internet y herramientas digitales que utilizan los colaboradores administrativos de la universidad.',
    subcategoria: 'Impresora',
    descripcionSubcategoria: 'Usa esta opción si una impresora no funciona, está desconectada, no imprime bien o necesita tóner.'
  },
  {
    categoria: 'Soporte Técnico TI Administrativo',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con problemas técnicos en equipos, software, conexión a internet y herramientas digitales que utilizan los colaboradores administrativos de la universidad.',
    subcategoria: 'Internet',
    descripcionSubcategoria: 'Solicita ayuda si no tienes conexión a internet en tu puesto de trabajo o si se cae frecuentemente.'
  },
  {
    categoria: 'Soporte Técnico TI Administrativo',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con problemas técnicos en equipos, software, conexión a internet y herramientas digitales que utilizan los colaboradores administrativos de la universidad.',
    subcategoria: 'Software y/o licencias',
    descripcionSubcategoria: 'Pide soporte para instalar, actualizar o activar software institucional, como Microsoft Office, antivirus, etc.'
  },
  {
    categoria: 'Soporte Técnico TI Administrativo',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con problemas técnicos en equipos, software, conexión a internet y herramientas digitales que utilizan los colaboradores administrativos de la universidad.',
    subcategoria: 'Telefonía',
    descripcionSubcategoria: 'Solicita revisión si tienes problemas con el teléfono fijo, como fallas en la llamada, cortes o números inactivos.'
  },
  {
    categoria: 'Soporte Técnico TI Administrativo',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con problemas técnicos en equipos, software, conexión a internet y herramientas digitales que utilizan los colaboradores administrativos de la universidad.',
    subcategoria: 'WIFI',
    descripcionSubcategoria: 'Usa esta opción si no puedes conectarte al WIFI institucional, la señal es débil o se desconecta frecuentemente.'
  },

  // Soporte Técnico TI Salas y Laboratorio
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Computador Cartola',
    descripcionSubcategoria: 'Solicita ayuda si el computador de uso administrativo en salas presenta fallas o no enciende.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Computador laboratorio',
    descripcionSubcategoria: 'Pide soporte para equipos individuales dentro de laboratorios específicos (no en red).'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Computadores Laboratorios',
    descripcionSubcategoria: 'Reporta problemas que afectan varios equipos dentro de un laboratorio (conexión, imagen, fallas generales).'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Computadores Salas ',
    descripcionSubcategoria: 'Solicita revisión de computadores instalados en salas de clases para docentes o presentaciones.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Equipamiento área Postproducción',
    descripcionSubcategoria: 'Pide asistencia para problemas con estaciones o equipos de edición de audio y video en postproducción.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Equipamiento de Televisión',
    descripcionSubcategoria: 'Solicita ayuda técnica con cámaras, consolas, micrófonos u otros equipos del estudio de TV.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Equipamiento Pañol Central',
    descripcionSubcategoria: 'Usa esta opción para reportar problemas con los equipos o dispositivos almacenados en el Pañol Central.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Equipamiento Pañol Poniente',
    descripcionSubcategoria: 'Reporta problemas o solicita soporte de los equipos gestionados desde el Pañol Poniente.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Equipamiento Pañol Sur y de Salas de Teatro/Danza',
    descripcionSubcategoria: 'Solicita soporte para equipos técnicos de salas de teatro, danza y Pañol Sur.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Eventos',
    descripcionSubcategoria: 'Pide asistencia técnica para equipamiento de audio, video o proyección durante eventos o presentaciones.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Fotografía',
    descripcionSubcategoria: 'Reporta fallas o solicita revisión de equipos de fotografía profesional institucional.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Internet',
    descripcionSubcategoria: 'Solicita ayuda por problemas de conexión a internet en laboratorios o salas técnicas.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Parlantes Salas y Laboratorios',
    descripcionSubcategoria: 'Pide revisión o reparación de altavoces que no funcionan o tienen mal sonido.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Proyección / Audio',
    descripcionSubcategoria: 'Usa esta subcategoría si hay problemas con proyección de video o audio en salas o laboratorios.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Proyectores Salas y Laboratorios',
    descripcionSubcategoria: 'Solicita soporte si el proyector no prende, tiene imagen borrosa o está desconfigurado.'
  },
  {
    categoria: 'Soporte Técnico TI Salas y Laboratorio',
    descripcionCategoria: 'Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras.',
    subcategoria: 'Radio Uniacc',
    descripcionSubcategoria: 'Pide soporte técnico si hay problemas en la cabina o equipamiento de Radio UNIACC.'
  },

  // Reportes y encuestas
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Encuestas-Compartir resultados de Caracterización (bbdd)',
    descripcionSubcategoria: 'Solicita recibir la base de datos con los resultados de la Encuesta de Caracterización de estudiantes.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Encuestas-Compartir resultados Encuesta de Satisfacción NPS (bbdd)',
    descripcionSubcategoria: 'Pide acceso a los resultados de la encuesta de satisfacción (NPS), en formato base de datos.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Encuestas-Compartir resultados Evaluación Diagnostica (bbdd)',
    descripcionSubcategoria: 'Solicita los resultados de las evaluaciones diagnósticas aplicadas a estudiantes, en formato base de datos.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Encuestas-Compartir resultados Evaluación Docente (bbdd)',
    descripcionSubcategoria: 'Pide los resultados de la evaluación docente realizada por estudiantes, en formato base de datos.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Encuestas-Generar reporte personalizado de Caracterización',
    descripcionSubcategoria: 'Solicita un informe con análisis específico a partir de la encuesta de caracterización.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Encuestas-Generar reporte personalizado de Encuestas de Satisfacción',
    descripcionSubcategoria: 'Pide un informe personalizado a partir de los resultados de encuestas NPS u otras de satisfacción.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Encuestas-Generar reporte personalizado de Evaluación Diagnostica',
    descripcionSubcategoria: 'Solicita un informe específico basado en los resultados de pruebas diagnósticas.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Encuestas-Generar reporte personalizado de Evaluación Docente',
    descripcionSubcategoria: 'Pide un informe detallado con cruces o segmentaciones especiales de la evaluación docente.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Encuestas-Solicitar creación de encuestas particular ',
    descripcionSubcategoria: 'Usa esta opción si necesitas que se diseñe y habilite una encuesta institucional especial (ej. para una carrera, unidad o evento).'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Paneles-Actualizar panel de datos internos (SharePoint)',
    descripcionSubcategoria: 'Solicita la actualización de datos en un panel ya publicado en SharePoint, con nueva información o visualización.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Paneles-Crear panel de datos internos (SharePoint)',
    descripcionSubcategoria: 'Pide que se cree un nuevo panel de datos para mostrar información interna relevante a través de SharePoint.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Presupuesto-Habilitar accesos',
    descripcionSubcategoria: 'Solicita que se habiliten permisos para visualizar o cargar información presupuestaria en plataformas institucionales.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Presupuesto-Validación de datos de archivos',
    descripcionSubcategoria: 'Pide que se revisen y validen datos ingresados en archivos presupuestarios antes de subirlos o analizarlos.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Reporteria-Enviar base de datos externos (SIES, CNED, CNA)',
    descripcionSubcategoria: 'Solicita la preparación o envío de información institucional a organismos externos oficiales como SIES, CNED o CNA.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Reporteria-Enviar base de datos internos',
    descripcionSubcategoria: 'Pide compartir una base de datos interna entre unidades, para procesos de análisis o seguimiento.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Reporting Services-Generar reporteria',
    descripcionSubcategoria: 'Solicita la creación de informes automáticos o dinámicos con información institucional, usando Reporting Services.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Reporting Services-Modificar reporteria',
    descripcionSubcategoria: 'Pide cambios o mejoras en reportes ya existentes, como filtros, campos, gráficos o estructura.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Sharepoint-Actualización de perfiles',
    descripcionSubcategoria: 'Solicita cambios en la información de usuarios o responsables dentro de SharePoint.'
  },
  {
    categoria: 'Reportes y encuestas',
    descripcionCategoria: 'Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services.',
    subcategoria: 'Sharepoint-Modificación de espacios ',
    descripcionSubcategoria: 'Pide modificar la estructura, permisos o contenidos de un espacio compartido de SharePoint institucional.'
  },

  // Problemas Acceso Docente
  {
    categoria: 'Problemas Acceso Docente',
    descripcionCategoria: 'Esta categoría reúne solicitudes de docentes que tienen problemas para acceder a plataformas institucionales necesarias para su labor académica.',
    subcategoria: 'Problema de acceso Biblioteca',
    descripcionSubcategoria: 'Solicita ayuda si no puedes entrar a la Biblioteca Virtual u otros recursos académicos digitales.'
  },
  {
    categoria: 'Problemas Acceso Docente',
    descripcionCategoria: 'Esta categoría reúne solicitudes de docentes que tienen problemas para acceder a plataformas institucionales necesarias para su labor académica.',
    subcategoria: 'Problema de acceso e-campus',
    descripcionSubcategoria: 'Pide soporte si no puedes acceder a la plataforma e-campus con tu usuario docente.'
  },
  {
    categoria: 'Problemas Acceso Docente',
    descripcionCategoria: 'Esta categoría reúne solicitudes de docentes que tienen problemas para acceder a plataformas institucionales necesarias para su labor académica.',
    subcategoria: 'Problema de acceso Portales',
    descripcionSubcategoria: 'Usa esta opción si tienes dificultades para ingresar al Portal del Docente o a otras plataformas institucionales.'
  },
  {
    categoria: 'Problemas Acceso Docente',
    descripcionCategoria: 'Esta categoría reúne solicitudes de docentes que tienen problemas para acceder a plataformas institucionales necesarias para su labor académica.',
    subcategoria: 'Problema de acceso WIFI',
    descripcionSubcategoria: 'Solicita ayuda si no logras conectarte a la red inalámbrica institucional desde tu dispositivo docente.'
  },

  // Problemas Acceso Estudiante
  {
    categoria: 'Problemas Acceso Estudiante',
    descripcionCategoria: 'Esta categoría incluye los casos donde estudiantes no pueden ingresar a plataformas digitales necesarias para su vida académica.',
    subcategoria: 'Problema de acceso Biblioteca',
    descripcionSubcategoria: 'Pide ayuda si no puedes acceder a la Biblioteca Virtual o a los libros digitales disponibles.'
  },
  {
    categoria: 'Problemas Acceso Estudiante',
    descripcionCategoria: 'Esta categoría incluye los casos donde estudiantes no pueden ingresar a plataformas digitales necesarias para su vida académica.',
    subcategoria: 'Problema de acceso e-campus',
    descripcionSubcategoria: 'Solicita asistencia si no puedes entrar a e-campus con tu cuenta de estudiante.'
  },
  {
    categoria: 'Problemas Acceso Estudiante',
    descripcionCategoria: 'Esta categoría incluye los casos donde estudiantes no pueden ingresar a plataformas digitales necesarias para su vida académica.',
    subcategoria: 'Problema de acceso Portales',
    descripcionSubcategoria: 'Usa esta opción si tienes dificultades para ingresar al Portal del Estudiante u otros portales oficiales.'
  },
  {
    categoria: 'Problemas Acceso Estudiante',
    descripcionCategoria: 'Esta categoría incluye los casos donde estudiantes no pueden ingresar a plataformas digitales necesarias para su vida académica.',
    subcategoria: 'Problema de acceso Sistema de certificados',
    descripcionSubcategoria: 'Pide soporte si no puedes entrar al sistema donde se descargan certificados académicos u otros documentos.'
  },
  {
    categoria: 'Problemas Acceso Estudiante',
    descripcionCategoria: 'Esta categoría incluye los casos donde estudiantes no pueden ingresar a plataformas digitales necesarias para su vida académica.',
    subcategoria: 'Problema de acceso WIFI',
    descripcionSubcategoria: 'Solicita ayuda si no logras conectarte a la red WIFI de la universidad desde tu computador o celular.'
  }
]
