# language: es
Característica: Página no encontrada
  Como visitante
  Quiero volver al menú o al inicio cuando la ruta no existe

  Escenario: El 404 ofrece menú e inicio
    Dado que abro una ruta inexistente
    Entonces veo el mensaje "Esta página no está en el sistema."
    Y veo el enlace "Volver al menú"
    Y veo el enlace "Volver al inicio"
    Cuando elijo "Volver al menú"
    Entonces veo el menú del estudio
    Dado que abro una ruta inexistente
    Cuando elijo "Volver al inicio"
    Entonces veo el hero de la home
