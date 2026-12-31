# language: es
Característica: Experiencia en mobile
  Como visitante en un teléfono
  Quiero un hero y un menú adaptados

  Escenario: Contacto es horizontal dentro del card
    Dado que uso una pantalla de 390 por 844
    Y que abro la home
    Entonces veo el enlace "Contacto" en horizontal dentro del card

  Escenario: El menú apila las columnas laterales arriba y abajo
    Dado que uso una pantalla de 390 por 844
    Y que abro la home en el menú
    Entonces las baldosas "Estudio" y "Digital" quedan arriba
    Y las baldosas "Diseño" y "Contacto" quedan abajo
