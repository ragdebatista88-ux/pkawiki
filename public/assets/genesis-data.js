/* Instituto Genesis: añade una entrada al array para cada nueva dungeon.
   Cada jefe mantiene su propia imagen, tipos y lista de mecánicas ES/PT-BR. */
window.PKA_GENESIS = [
  {
    id: 'raticate',
    entry: ["Alcantarillas de Saffron City (Kanto)", "Esgotos de Saffron City (Kanto)"],
    route: ["Dentro de las alcantarillas, sigue el camino marcado hacia el sureste.", "Dentro dos esgotos, siga o caminho marcado em direção ao sudeste."],
    map: {"image": "locations/raticate.webp", "width": 691, "height": 525},
    name: 'Raticate', recommended: ['fighting'],
    summary: ['Combate con dos fases. En la primera utiliza su bastón y ataques de área; al alcanzar cierta vida se transforma.', 'Combate com duas fases. Na primeira utiliza seu cajado e ataques em área; ao atingir certa quantidade de vida, transforma-se.'],
    bosses: [{
      name: 'Raticate', types: ['normal'], image: 'raticate.webp',
      moves: [
        {name:'Miasma Cloud', image:'raticate-miasma-cloud.webp', phase:1, desc:['Ataque de área circular.','Ataque em área circular.'], tip:['Sal del círculo marcado.','Saia do círculo marcado.']},
        {name:'Staff Sweep', image:'raticate-staff-sweep.webp', phase:1, desc:['Ataque frontal en área con el bastón.','Ataque frontal em área com o cajado.'], tip:['Desplázate hacia un costado fuera del área frontal.','Desloque-se para um dos lados, fora da área frontal.']},
        {name:'Quarantine Wall', image:'raticate-quarantine-wall.webp', phase:1, desc:['Ataque en línea recta que atraviesa la arena de un lado a otro.','Ataque em linha reta que atravessa a arena de um lado ao outro.'], tip:['Colócate fuera de la línea marcada.','Posicione-se fora da linha marcada.']},
        {name:'Staff Fracture', image:'raticate-staff-fracture.webp', phase:1, desc:['Ataque de área frontal.','Ataque frontal em área.'], tip:['Evita la zona frontal indicada.','Evite a zona frontal indicada.']},
        {name:'Soul Harvest', image:'raticate-soul-harvest.webp', phase:1, desc:['Ataque que cubre distintas áreas y deja espacios seguros.','Ataque que cobre diferentes áreas e deixa espaços seguros.'], tip:['Identifica y ocupa uno de los espacios seguros.','Identifique e ocupe um dos espaços seguros.']},
        {name:['Transformación','Transformação'], image:'raticate-transformation.webp', phase:2, mechanic:true, desc:['Al alcanzar cierta cantidad de vida, Raticate cambia de forma y obtiene nuevas mecánicas. El umbral exacto de vida aún no está confirmado.','Ao atingir certa quantidade de vida, Raticate muda de forma e ganha novas mecânicas. O limite exato de vida ainda não foi confirmado.']},
        {name:'Tail Swipe', image:'raticate-tail-swipe.webp', phase:2, desc:['Ataque frontal en línea de tres cuadros de ancho.','Ataque frontal em linha com três quadrados de largura.'], tip:['Sal lateralmente de la franja marcada.','Saia pela lateral da faixa marcada.']}
      ]
    }]
  },
  {
    id:'sudowoodo',
    entry: ["Suroeste de Ecruteak City (Johto)", "Sudoeste de Ecruteak City (Johto)"],
    route: ["Sal por el sur de la ciudad y continúa hacia el oeste, siguiendo el camino marcado.", "Saia pelo sul da cidade e continue para oeste, seguindo o caminho marcado."],
    map: {"image": "locations/sudowoodo.webp", "width": 631, "height": 469},
    name:'Sudowoodo', recommended:['water','grass','fighting','ground','steel'],
    summary:['Ataques de roca en diferentes áreas y desplazamientos en línea recta.', 'Ataques de pedra em diferentes áreas e deslocamentos em linha reta.'],
    bosses:[{name:'Sudowoodo', types:['rock'], image:'sudowoodo.webp', moves:[
      {name:'Rock Wrecker', image:'sudowoodo-rock-wrecker.webp', desc:['Ataque de área alrededor del jefe y en diferentes puntos del mapa.','Ataque em área ao redor do boss e em diferentes pontos do mapa.'], tip:['Busca una zona libre de marcas, lejos de las áreas de impacto.','Procure uma zona livre de marcações, longe das áreas de impacto.']},
      {name:'Stone Edge', image:'sudowoodo-stone-edge.webp', desc:['Ataque de área dirigido a la posición de nuestro Pokémon.','Ataque em área direcionado à posição do nosso Pokémon.'], tip:['Muévete cuando se marque tu posición y sal del área.','Mova-se quando sua posição for marcada e saia da área.']},
      {name:'Dash', image:'sudowoodo-dash.webp', desc:['Sudowoodo corre en línea recta y causa daño al pasar por la trayectoria marcada.','Sudowoodo corre em linha reta e causa dano ao passar pela trajetória marcada.'], tip:['Sal hacia uno de los lados de la trayectoria.','Saia por um dos lados da trajetória.']}
    ]}]
  },
  {
    id:'trapinch',
    entry: ["Sureste de Fallarbor Town (Hoenn)", "Sudeste de Fallarbor Town (Hoenn)"],
    route: ["Sal de la ciudad hacia el sureste y sigue la ruta marcada hasta la entrada.", "Saia da cidade em direção ao sudeste e siga a rota marcada até a entrada."],
    map: {"image": "locations/trapinch.webp", "width": 419, "height": 306},
    name:'Trapinch', recommended:['water','grass','ice'],
    summary:['Combate en arena con ataques que aparecen bajo el suelo, daño frontal y áreas grandes.', 'Combate na areia com ataques que surgem do chão, dano frontal e grandes áreas.'],
    bosses:[{name:'Trapinch', types:['ground'], image:'trapinch.webp', moves:[
      {name:'Trapinch Outbreak', image:'trapinch-outbreak.webp', desc:['Salen Trapinch de la arena en distintas áreas marcadas del mapa.','Trapinch saem da areia em diferentes áreas marcadas do mapa.'], tip:['Evita las zonas donde aparecerán los Trapinch.','Evite as zonas onde os Trapinch aparecerão.']},
      {name:'Sector Suction', image:'trapinch-sector-suction.webp', desc:['Daño sostenido en un sector frontal.','Dano contínuo em um setor frontal.'], tip:['Sal del sector y evita permanecer dentro del área.','Saia do setor e evite permanecer dentro da área.']},
      {name:'Vibrava', image:'trapinch-vibrava.webp', desc:['Un Vibrava cae del cielo y causa daño en un área grande.','Um Vibrava cai do céu e causa dano em uma área grande.'], tip:['Aléjate de la zona de caída indicada.','Afaste-se da zona de queda indicada.']},
      {name:'Earth Power', image:'trapinch-earth-power.webp', desc:['Ataque circular dirigido a la posición de nuestro Pokémon.','Ataque circular direcionado à posição do nosso Pokémon.'], tip:['Sal del círculo marcado antes del impacto.','Saia do círculo marcado antes do impacto.']}
    ]}]
  },
  {
    id:'politoed',
    entry: ["Isla al noroeste de Ecruteak City (Johto)", "Ilha a noroeste de Ecruteak City (Johto)"],
    route: ["Sal hacia el norte de Ecruteak City y cruza el agua siguiendo la ruta marcada hasta la isla.", "Saia pelo norte de Ecruteak City e atravesse a água seguindo a rota marcada até a ilha."],
    map: {"image": "locations/politoed.webp", "width": 541, "height": 560},
    name:'Politoed', recommended:['electric','grass'],
    summary:['El jefe utiliza ataques de sus preevoluciones, además de desplazamientos y ataques de agua.', 'O boss utiliza ataques de suas pré-evoluções, além de deslocamentos e ataques de água.'],
    bosses:[{name:'Politoed', types:['water'], image:'politoed.webp', moves:[
      {name:['Ataque de Poliwag','Ataque de Poliwag'], pending:true, image:'politoed-poliwag.webp', desc:['Ataque de Poliwag en línea frontal.','Ataque de Poliwag em linha frontal.'], tip:['Desplázate fuera de la línea frontal.','Desloque-se para fora da linha frontal.']},
      {name:['Ataque de lucha','Ataque lutador'], pending:true, image:'politoed-fighting.webp', desc:['Ataque de área de tipo Lucha en distintos puntos del mapa.','Ataque em área do tipo Lutador em diferentes pontos do mapa.'], tip:['Busca un espacio sin marcas de daño.','Procure um espaço sem marcações de dano.']},
      {name:'Dash', image:'politoed-dash.webp', desc:['Politoed se desplaza en línea recta haciendo daño en su trayectoria.','Politoed se desloca em linha reta causando dano em sua trajetória.'], tip:['Esquiva hacia los lados, fuera de la trayectoria.','Desvie para os lados, fora da trajetória.']},
      {name:'Whirlpool', image:'politoed-whirlpool.webp', desc:['Daño de tipo Agua en áreas de distintos puntos del mapa.','Dano do tipo Água em áreas de diferentes pontos do mapa.'], tip:['Evita las zonas marcadas y los remolinos.','Evite as zonas marcadas e os redemoinhos.']}
    ]}]
  },
  {
    id:'sharpedo-octillery',
    entry: ["Norte de Mahogany City (Johto)", "Norte de Mahogany City (Johto)"],
    route: ["Sal por el norte de Mahogany City y sigue el camino marcado hasta la entrada de la dungeon compartida.", "Saia pelo norte de Mahogany City e siga o caminho marcado até a entrada da dungeon compartilhada."],
    map: {"image": "locations/sharpedo-octillery.webp", "width": 496, "height": 620},
    name:'Sharpedo + Octillery', recommended:['electric','grass'],
    summary:['Dos jefes en una misma dungeon. Sharpedo se mueve por la arena; Octillery permanece fijo. Los tipos Eléctrico y Planta son efectivos contra ambos.', 'Dois bosses na mesma dungeon. Sharpedo se movimenta pela arena; Octillery permanece fixo. Os tipos Elétrico e Planta são eficazes contra ambos.'],
    bosses:[
      {name:'Sharpedo', types:['water','dark'], image:'sharpedo.webp', note:['Se mueve por la arena.', 'Movimenta-se pela arena.'], moves:[
        {name:'Bite', image:'sharpedo-bite.webp', desc:['Daño en área alrededor de Sharpedo.','Dano em área ao redor de Sharpedo.'], tip:['Mantén distancia del área que lo rodea.','Mantenha distância da área ao seu redor.']},
        {name:'Water Gun', image:'sharpedo-water-gun.webp', desc:['Daño de área frontal en línea recta.','Dano em área frontal em linha reta.'], tip:['Sal lateralmente de la línea marcada.','Saia lateralmente da linha marcada.']},
        {name:'Aqua Jet', image:'sharpedo-aqua-jet.webp', desc:['Desplazamiento rápido en línea recta que causa daño al pasar.','Deslocamento rápido em linha reta que causa dano ao passar.'], tip:['Esquiva fuera de la trayectoria.','Desvie para fora da trajetória.']}
      ]},
      {name:'Octillery', types:['water'], image:'octillery.webp', note:['Permanece en el mismo sitio.', 'Permanece no mesmo local.'], moves:[
        {name:'Shot', image:'octillery-shot.webp', desc:['Daño de tipo Agua en diferentes partes del mapa.','Dano do tipo Água em diferentes partes do mapa.'], tip:['Colócate en una zona que no esté marcada.','Posicione-se em uma zona que não esteja marcada.']},
        {name:'Cross Shot', image:'octillery-cross-shot.webp', desc:['Ataque dirigido a la ubicación de nuestro Pokémon. Causa daño en forma de cruz, dejando el centro libre de daño.','Ataque direcionado à posição do nosso Pokémon. Causa dano em forma de cruz, deixando o centro livre de dano.'], tip:['Identifica el centro seguro o sal de los brazos de la cruz.','Identifique o centro seguro ou saia dos braços da cruz.']},
        {name:['Ataque de agua en área','Ataque de água em área'], pending:true, image:'octillery-water-area.webp', desc:['Causa daño de tipo Agua en áreas grandes repartidas alrededor del mapa.','Causa dano do tipo Água em grandes áreas distribuídas pelo mapa.'], tip:['Busca los espacios libres entre las áreas.','Procure os espaços livres entre as áreas.']}
      ]}
    ]
  }
];
