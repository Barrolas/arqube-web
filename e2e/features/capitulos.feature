# language: es
Característica: Navegación de capítulos
  Como visitante
  Quiero entrar a un capítulo y volver al menú o al inicio

  Escenario: Una baldosa abre el capítulo y se puede volver
    Dado que abro la home en el menú
    Cuando abro la baldosa "Estudio"
    Entonces veo el capítulo "Estudio"
    Cuando vuelvo al menú con la marca
    Entonces veo el menú del estudio
    Cuando abro la baldosa "Estudio"
    Y vuelvo al inicio desde el capítulo
    Entonces veo el hero de la home
