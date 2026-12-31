# language: es
Característica: Home del estudio
  Como visitante
  Quiero ver el hero y abrir el menú

  Escenario: El estado 1 muestra el hero, Contacto y las flechas de scroll
    Dado que abro la home
    Entonces veo el título "Arqube"
    Y veo el enlace "Contacto"
    Y veo las flechas de scroll

  Escenario: El scroll abre el menú bento
    Dado que abro la home
    Cuando bajo hasta el final de la home
    Entonces veo el menú del estudio

  Escenario: La vista de menú abre el bento
    Dado que abro la home en el menú
    Entonces veo el menú del estudio
    Y veo la baldosa "Estudio"
