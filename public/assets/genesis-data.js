/* Instituto Genesis: añade una entrada al array para cada nueva dungeon.
   Cada jefe mantiene su propia imagen, tipos y lista de mecánicas ES/PT-BR. */
window.PKA_GENESIS = [
  {
    id: 'raticate',
    entry: ["Alcantarillas de Saffron City (Kanto)", "Esgotos de Saffron City (Kanto)"],
    route: ["Dentro de las alcantarillas, sigue el camino marcado hacia el sureste.", "Dentro dos esgotos, siga o caminho marcado em direção ao sudeste."],
    map: {"image": "locations/raticate.webp", "width": 691, "height": 525},
    name: 'Raticate', recommended: ['fighting'],
    suggestedPokemon: {"name": "Machamp", "type": "fighting", "icon": "assets/pokelog-icons/machamp.webp"},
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
        {name:'Tail Swipe', image:'raticate-tail-swipe.webp', phase:2, desc:['Ataque frontal en línea de tres cuadros de ancho.','Ataque frontal em linha com três quadrados de largura.'], tip:['Sal lateralmente de la franja marcada.','Saia pela lateral da faixa marcada.']},
        {name:['Lluvia de Rattata','Chuva de Rattata'], pending:true, image:'raticate-rain.webp', phase:2, desc:['En su forma transformada, Raticate lanza Rattata en puntos aleatorios de la arena. Cada caída causa daño en área.','Na forma transformada, Raticate lança Rattata em pontos aleatórios da arena. Cada queda causa dano em área.'],tip:['Sal de las áreas de impacto marcadas.','Saia das áreas de impacto marcadas.']},
        {name:'Bite', image:'raticate-bite-wave.webp', phase:2, desc:['Raticate causa daño alrededor de sí mismo en forma de cruz. La captura también muestra la mecánica de la ola de Rattata.','Raticate causa dano ao seu redor em forma de cruz. A captura também mostra a mecânica da onda de Rattata.'],tip:['Aléjate de los brazos de la cruz.','Afaste-se dos braços da cruz.']},
        {name:['Ola de Rattata','Onda de Rattata'], pending:true, image:'raticate-bite-wave.webp', phase:2, desc:['Varios Rattata atraviesan la arena de un extremo al otro en línea recta, causando daño a su paso. Comparte captura con Bite.','Vários Rattata atravessam a arena de uma extremidade à outra em linha reta, causando dano por onde passam. Compartilha a captura com Bite.'],tip:['Sal lateralmente de sus trayectorias.','Saia pela lateral de suas trajetórias.']}
      ]
    }]
  },
  {
    id:'sudowoodo',
    entry: ["Suroeste de Ecruteak City (Johto)", "Sudoeste de Ecruteak City (Johto)"],
    route: ["Sal por el sur de la ciudad y continúa hacia el oeste, siguiendo el camino marcado.", "Saia pelo sul da cidade e continue para oeste, seguindo o caminho marcado."],
    map: {"image": "locations/sudowoodo.webp", "width": 631, "height": 469},
    name:'Sudowoodo', recommended:['water','grass','fighting','ground','steel'],
    suggestedPokemon: {"name": "Donphan", "type": "ground", "icon": "assets/pokelog-icons/donphan.webp"},
    summary:['Ataques de roca en diferentes áreas, desplazamientos en línea recta y una mecánica de clones.','Ataques de pedra em diferentes áreas, deslocamentos em linha reta e uma mecânica de clones.'],
    strategy:['Importante: lleva una habilidad física para golpear al Sudowoodo real durante la mecánica de los clones.','Importante: leve uma habilidade física para acertar o Sudowoodo verdadeiro durante a mecânica dos clones.'],
    bosses:[{name:'Sudowoodo', types:['rock'], image:'sudowoodo.webp', moves:[
      {name:'Rock Wrecker', image:'sudowoodo-rock-wrecker.webp', desc:['Ataque de área alrededor del jefe y en diferentes puntos del mapa.','Ataque em área ao redor do boss e em diferentes pontos do mapa.'], tip:['Busca una zona libre de marcas, lejos de las áreas de impacto.','Procure uma zona livre de marcações, longe das áreas de impacto.']},
      {name:'Stone Edge', image:'sudowoodo-stone-edge.webp', desc:['Ataque de área dirigido a la posición de nuestro Pokémon.','Ataque em área direcionado à posição do nosso Pokémon.'], tip:['Muévete cuando se marque tu posición y sal del área.','Mova-se quando sua posição for marcada e saia da área.']},
      {name:'Dash', image:'sudowoodo-dash.webp', desc:['Sudowoodo corre en línea recta y causa daño al pasar por la trayectoria marcada.','Sudowoodo corre em linha reta e causa dano ao passar pela trajetória marcada.'], tip:['Sal hacia uno de los lados de la trayectoria.','Saia por um dos lados da trajetória.']},
      {name:['Clones de Sudowoodo','Clones de Sudowoodo'], mechanic:true, image:'sudowoodo-clones.webp', desc:['Sudowoodo se divide en varias copias llamadas Genesis Tree. Tienes 30 segundos para golpear al Sudowoodo verdadero con una habilidad física. Es el único que tiene una roca gris en la cabeza (en la captura está abajo a la izquierda). Si no lo golpeas a tiempo, recibirás daño y la mecánica se repetirá.','Sudowoodo se divide em várias cópias chamadas Genesis Tree. Você tem 30 segundos para acertar o Sudowoodo verdadeiro com uma habilidade física. É o único que tem uma pedra cinza na cabeça (na captura está embaixo à esquerda). Se não acertá-lo a tempo, você receberá dano e a mecânica será repetida.'],tip:['Identifica la roca en la cabeza y usa una habilidad física sobre ese clon antes de que terminen los 30 segundos.','Identifique a pedra na cabeça e use uma habilidade física nesse clone antes de acabar o prazo de 30 segundos.']}
    ]}]
  },
  {
    id:'trapinch',
    entry: ["Sureste de Fallarbor Town (Hoenn)", "Sudeste de Fallarbor Town (Hoenn)"],
    route: ["Sal de la ciudad hacia el sureste y sigue la ruta marcada hasta la entrada.", "Saia da cidade em direção ao sudeste e siga a rota marcada até a entrada."],
    map: {"image": "locations/trapinch.webp", "width": 419, "height": 306},
    name:'Trapinch', recommended:['water','grass','ice'],
    suggestedPokemon: {"name": "Glaceon", "type": "ice", "icon": "assets/pokelog-icons/glaceon.webp"},
    summary:['Combate en arena con ataques que aparecen bajo el suelo, daño frontal y áreas grandes.','Combate na areia com ataques que surgem do chão, dano frontal e grandes áreas.'],
    strategy:['¡Muerte instantánea! Trapinch succiona constantemente hacia el centro. Mantén cierta distancia y usa ataques a distancia; acércate con cuidado para los ataques de área. Llegar al centro por la succión permanente o ser succionado por Sector Suction provoca muerte instantánea.','Morte instantânea! Trapinch suga constantemente em direção ao centro. Mantenha certa distância e use golpes à distância; aproxime-se com cuidado para os golpes em área. Chegar ao centro pela sucção permanente ou ser sugado por Sector Suction provoca morte instantânea.'],
    bosses:[{name:'Trapinch', types:['ground'], image:'trapinch.webp', moves:[
      {name:'Trapinch Outbreak', image:'trapinch-outbreak.webp', desc:['Salen Trapinch de la arena en distintas áreas marcadas del mapa.','Trapinch saem da areia em diferentes áreas marcadas do mapa.'], tip:['Evita las zonas donde aparecerán los Trapinch.','Evite as zonas onde os Trapinch aparecerão.']},
      {name:'Sector Suction', image:'trapinch-sector-suction.webp', desc:['Daño sostenido y succión en un sector de la arena. Los cuatro sectores se ubican al norte, sur, este y oeste de Trapinch. Cuando el jefe tiene poca vida, la succión afecta a tres de los cuatro sectores al mismo tiempo, dejando solo uno seguro. Si la habilidad te succiona, morirás instantáneamente.','Dano contínuo e sucção em um setor da arena. Os quatro setores ficam ao norte, sul, leste e oeste de Trapinch. Quando o boss está com pouca vida, a sucção atinge três dos quatro setores ao mesmo tempo, deixando apenas um seguro. Se a habilidade sugar você, você morrerá instantaneamente.'], tip:['Mantén distancia del centro, observa los sectores marcados y muévete al sector seguro antes de ser succionado.','Mantenha distância do centro, observe os setores marcados e mova-se para o setor seguro antes de ser sugado.']},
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
    suggestedPokemon: {"name": "Leafeon", "type": "grass", "icon": "assets/pokelog-icons/leafeon.webp"},
    summary:['Politoed utiliza habilidades de la familia evolutiva de Poliwag: Poliwag, Poliwhirl y Poliwrath, incluidas variantes Shiny. Sus ataques presentan áreas de Agua y Lucha.','Politoed usa habilidades da família evolutiva de Poliwag: Poliwag, Poliwhirl e Poliwrath, incluindo variantes Shiny. Seus golpes apresentam áreas de Água e Lutador.'],
    strategy:['Cuando su barra de vida llega a rojo, Politoed entra en frenesí y lanza habilidades con mucha mayor frecuencia. Prioriza esquivar las áreas de daño.','Quando sua barra de vida chega ao vermelho, Politoed entra em frenesi e usa habilidades com muito mais frequência. Priorize desviar das áreas de dano.'],
    bosses:[{name:'Politoed', types:['water'], image:'politoed.webp', moves:[
      {name:['Ataque de Poliwag','Ataque de Poliwag'], pending:true, image:'politoed-poliwag.webp', desc:['Ataque de Poliwag en línea frontal.','Ataque de Poliwag em linha frontal.'], tip:['Desplázate fuera de la línea frontal.','Desloque-se para fora da linha frontal.']},
      {name:['Ataque de lucha','Ataque lutador'], pending:true, image:'politoed-fighting.webp', desc:['Ataque de área de tipo Lucha en distintos puntos del mapa.','Ataque em área do tipo Lutador em diferentes pontos do mapa.'], tip:['Busca un espacio sin marcas de daño.','Procure um espaço sem marcações de dano.']},
      {name:'Dash', image:'politoed-dash.webp', desc:['Politoed se desplaza en línea recta haciendo daño en su trayectoria.','Politoed se desloca em linha reta causando dano em sua trajetória.'], tip:['Esquiva hacia los lados, fuera de la trayectoria.','Desvie para os lados, fora da trajetória.']},
      {name:'Whirlpool', image:'politoed-whirlpool.webp', desc:['Daño de tipo Agua en áreas de distintos puntos del mapa.','Dano do tipo Água em áreas de diferentes pontos do mapa.'], tip:['Evita las zonas marcadas y los remolinos.','Evite as zonas marcadas e os redemoinhos.']},
      {name:['Área circular','Área circular'], pending:true, image:'politoed-circle.webp', desc:['Los Pokémon de la familia de Poliwag generan áreas circulares de daño, que pueden ser de tipo Agua o Lucha. La captura muestra un círculo alrededor de Shiny Poliwhirl.','Os Pokémon da família de Poliwag geram áreas circulares de dano, que podem ser do tipo Água ou Lutador. A captura mostra um círculo ao redor de Shiny Poliwhirl.'],tip:['Apártate del área roja antes de que se active el ataque.','Afaste-se da área vermelha antes que o golpe seja ativado.']},
      {name:['Anillos de daño','Anéis de dano'], pending:true, image:'politoed-rings.webp', desc:['Aparecen anillos concéntricos alrededor de un Pokémon de la familia de Poliwag. Las variantes de ataques circulares pueden ser de Agua o Lucha; los tipos concretos de estas dos capturas no están confirmados.','Surgem anéis concêntricos ao redor de um Pokémon da família de Poliwag. As variantes de golpes circulares podem ser de Água ou Lutador; os tipos específicos destas duas capturas não foram confirmados.'],tip:['Evita las franjas rojas y aprovecha los espacios libres entre los anillos o fuera de ellos.','Evite as faixas vermelhas e aproveite os espaços livres entre os anéis ou fora deles.']},
      {name:['Fase de frenesí','Fase de frenesi'], mechanic:true, image:'politoed-rings.webp',desc:['Cuando la barra de vida llega a rojo, Politoed empieza a lanzar habilidades con mucha más frecuencia.','Quando a barra de vida chega ao vermelho, Politoed começa a usar habilidades com muito mais frequência.'],tip:['Concéntrate en esquivar y aprovecha los intervalos seguros para atacar.','Concentre-se em desviar e aproveite os intervalos seguros para atacar.']}
    ]}]
  },
  {
    id:'sharpedo-octillery',
    entry: ["Norte de Mahogany City (Johto)", "Norte de Mahogany City (Johto)"],
    route: ["Sal por el norte de Mahogany City y sigue el camino marcado hasta la entrada de la dungeon compartida.", "Saia pelo norte de Mahogany City e siga o caminho marcado até a entrada da dungeon compartilhada."],
    map: {"image": "locations/sharpedo-octillery.webp", "width": 496, "height": 620},
    name:'Sharpedo + Octillery', recommended:['electric','grass'],
    suggestedPokemon: {"name": "Jolteon", "type": "electric", "icon": "assets/pokelog-icons/jolteon.webp"},
    summary:['Dos jefes en una misma dungeon. Sharpedo se mueve por la arena; Octillery permanece fijo. Los tipos Eléctrico y Planta son efectivos contra ambos.', 'Dois bosses na mesma dungeon. Sharpedo se movimenta pela arena; Octillery permanece fixo. Os tipos Elétrico e Planta são eficazes contra ambos.'],
    strategy:['Usa ataques de área que golpeen a Sharpedo y Octillery al mismo tiempo. Así reduces el tiempo necesario para derrotarlos antes de que termine el combate.','Use golpes em área que acertem Sharpedo e Octillery ao mesmo tempo. Assim você reduz o tempo necessário para derrotá-los antes que o combate termine.'],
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
