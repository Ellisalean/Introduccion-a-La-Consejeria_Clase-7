
import { Lesson } from '../types';

export const COUNSELING_LESSON: Lesson = {
  id: 'clase-7-problemas-2',
  title: 'Consejería Cristiana - Clase 7',
  subtitle: 'Cómo se producen los problemas II y El Cambio',
  totalSlides: 11,
  slides: [
    {
      id: 'c7-s1-intro',
      type: 'intro',
      title: 'El Diagnóstico',
      subtitle: 'Obstáculos y Frustración',
      visual: {
        type: 'image',
        source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/f3028127-b198-4692-9c0f-c770c9e032d5_rw_1920.jpg?h=3f447481ba91cd39dd43c9aea1fd65e4',
        position: 'background',
        effect: 'overlay-dark'
      },
      content: 'Diagnosticar significa entender qué causó el problema y qué lo mantiene. El elemento clave detrás de la mayoría de los síntomas es un obstáculo que estorba la meta elegida para satisfacer nuestras necesidades.'
    },
    {
      id: 'c7-s2-obstacles',
      type: 'keynote-cards',
      title: 'La Raíz de las Emociones',
      subtitle: 'Tres categorías de obstáculos',
      visual: { type: 'icon', source: 'AlertTriangle' },
      interaction: {
        type: 'grid-cards',
        revealItems: [
          {
            title: 'METAS INALCANZABLES',
            text: 'Produce Culpa',
            icon: 'Target',
            longContent: 'Cuando la meta es imposible (ej. perfección absoluta), el fracaso es inevitable y la persona asume la culpa, sintiéndose inútil.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/6b0cf813-5e24-4117-8d6c-728148a5b773_rw_600.png?h=a35ea115ae3cd1da619666852c1e2209'
          },
          {
            title: 'CIRCUNSTANCIAS EXTERNAS',
            text: 'Produce Resentimiento',
            icon: 'Barrier',
            longContent: 'La meta parece alcanzable, pero algo o alguien bloquea el camino. Genera amargura y agresión contra el impedimento.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/3d8d563f-8bc5-4d96-8baa-8f4bfd812874_rw_600.png?h=63f8916cf7618e864a54df33bc894a9d'
          },
          {
            title: 'TEMOR AL FRACASO',
            text: 'Produce Ansiedad',
            icon: 'CloudLightning',
            longContent: 'La meta es posible, pero el miedo a fracasar paraliza. La persona queda atrapada en una indecisión ansiosa.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/f872120c-f1f9-4c12-abdd-0ce840d07ee4_rw_600.png?h=d89274a07e7f7d44002fd17f213c797b'
          }
        ]
      }
    },
    {
      id: 'c7-s3-unreachable',
      type: 'split-visual',
      title: 'Categoría 1: Metas Inalcanzables',
      subtitle: 'La trampa del perfeccionismo',
      visual: {
        type: 'image',
        source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/dce07e09-d213-4654-852c-47ecabdc46a2_rw_600.png?h=86400dbcf503e5dfe06d33496d990e52',
        position: 'right'
      },
      content: 'Si una persona cree que su seguridad depende de "nunca ser criticada", se fija una meta inalcanzable. Al fallar, experimenta una culpa aplastante.',
      bullets: [
        'La persona asume toda la responsabilidad por no alcanzar el estándar.',
        'Resultado: Autodesprecio, remordimiento y pérdida de motivación.',
        'El apoyo externo a veces empeora la culpa ("soy yo la imperfecta").',
        'Solución: Cambiar el supuesto básico, no intentar esforzarse más.'
      ]
    },
    {
      id: 'c7-s4-external',
      type: 'split-visual',
      title: 'Categoría 2: Circunstancias Externas',
      subtitle: 'La barrera del resentimiento',
      visual: {
        type: 'image',
        source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/aeea13af-00a1-4d3d-9a21-521d88beaa26_rw_600.png?h=d52138f71aed94b19bfd0c4018afadc5',
        position: 'left'
      },
      content: 'Cuando percibimos que podríamos alcanzar nuestra meta si no fuera por un impedimento externo, sentimos un resentimiento agresivo.',
      bullets: [
        'Ejemplo bíblico: Israel murmurando contra Moisés en el desierto.',
        'Intentar cambiar a otros (esposo, madre) para satisfacer necesidades propias siempre fracasa.',
        'El resentimiento reprimido puede causar síntomas psicosomáticos (ej. dolores de cabeza).',
        'Solución: Renunciar a la necesidad de cambiar al otro y encontrar seguridad en Dios.'
      ]
    },
    {
      id: 'c7-s5-fear',
      type: 'tabs-reveal',
      title: 'Categoría 3: Temor al Fracaso',
      subtitle: 'Indecisión ansiosa',
      visual: { type: 'icon', source: 'Activity' },
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'El Conflicto',
            text: 'Deseo vs Temor',
            icon: 'GitPullRequest',
            longContent: 'La meta es razonable (ej. mejorar el matrimonio), pero la persona teme hacer un desastre y confirmar que es un "fracasado".',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/262c7b96-8704-40c9-9847-5ed83c8e8f91_rw_600.png?h=1875159347adfce5df4fb2585cb8555a'
          },
          {
            title: 'Gradientes',
            text: 'Aproximación y Evitación',
            icon: 'TrendingUp',
            longContent: 'Al acercarse a la meta, el deseo aumenta, pero el temor al fracaso aumenta aún más rápido. Se detienen en el punto donde el miedo supera al deseo.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/fa4457d3-3612-432a-a49d-4aef13702e0b_rw_600.png?h=48f689d017bf43a6a45dbaaa64910c0d'
          },
          {
            title: 'El Resultado',
            text: 'Ansiedad Paralizante',
            icon: 'PauseCircle',
            longContent: 'La persona queda suspendida en la indecisión. Nunca prueba para evitar el fracaso a corto plazo, garantizando el fracaso a largo plazo.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/67d0c63a-875c-4172-a287-010e14d0bd48_rw_600.png?h=94a0f838ccd82d1a2e8774435b8b423b'
          }
        ]
      }
    },
    {
      id: 'c7-s6-neurosis',
      type: 'timeline',
      title: 'El Camino a la Neurosis',
      subtitle: 'Reacciones ante la frustración',
      visual: { type: 'icon', source: 'Route' },
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'Preneurosis',
            text: 'Lucha constante',
            icon: 'Swords',
            longContent: 'La persona sigue intentando superar el obstáculo. Vive con culpa, resentimiento o ansiedad, soportando una vida escasa y frustrante.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/801fd1af-1db8-4a9c-b194-89a21a7ad618_rw_1920.png?h=1ac1d1ce88524097bc482bb520ff9f22'
          },
          {
            title: 'Neurosis',
            text: 'Búsqueda de seguridad',
            icon: 'ShieldAlert',
            longContent: 'Renuncia a la meta. Desarrolla síntomas (fobias, compulsiones) para proteger la poca autoestima que le queda y evitar más sufrimiento.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/21c376cc-62f9-4bef-8775-eb8a53eac440_rw_600.png?h=bc5fbd29a48214d7742d676666c99c8e'
          },
          {
            title: 'Psicosis',
            text: 'Retraimiento total',
            icon: 'EyeOff',
            longContent: 'En casos extremos donde no queda autoestima, la persona se retira totalmente al único lugar seguro: la no realidad.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/b0adfc36-ebe7-4c09-be0b-01a21518ccf9_rw_1920.png?h=ed4db5c8ecf0569d718539be63db6b11'
          }
        ]
      }
    },
    {
      id: 'c7-s7-what-to-change',
      type: 'intro',
      title: '¿Qué procuramos cambiar?',
      subtitle: 'La Meta del Consejero',
      visual: {
        type: 'image',
        source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/626a06cd-db47-4ef9-8d20-c26f19fce3aa_rw_1920.jpg?h=a7868c38b7d35a521214601b78373e97',
        position: 'background',
        effect: 'overlay-dark'
      },
      content: 'El humanismo busca que el sujeto "se sienta bien". El consejero cristiano busca el bienestar basado en la relación con Cristo, aunque implique lucha y dolor, porque produce una persona verdaderamente viva e integrada.'
    },
    {
      id: 'c7-s8-evaluate-model',
      type: 'hotspot-reveal',
      title: 'Evaluando el Modelo',
      subtitle: '¿Dónde intervenimos?',
      visual: {
        type: 'image',
        source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/5cf718d5-9046-4777-a4ca-9dfbaac360fe_rw_1920.png?h=81453335584887a8049679cd5239f360',
        position: 'background'
      },
      interaction: {

        type: 'hotspots',
        revealItems: [
          {
            title: 'Necesidades Personales',
            text: 'Inalterables',
            longContent: 'La necesidad de significancia y seguridad no se puede cambiar. Fuimos creados con ellas.',
            icon: 'Lock',
            x: 20,
            y: 50
          },
          {
            title: 'Motivación',
            text: 'Impulso normal',
            longContent: 'El deseo de satisfacer nuestras necesidades es natural y no debe ser reprimido.',
            icon: 'Zap',
            x: 40,
            y: 30
          },
          {
            title: 'Supuesto Básico',
            text: '¡EL PUNTO DE CAMBIO!',
            longContent: 'Aquí intervenimos. Debemos cambiar la idea de que necesitamos algo fuera de Dios para tener valor.',
            icon: 'RefreshCw',
            x: 60,
            y: 62
          },
          {
            title: 'Metas y Conducta',
            text: 'Resultados',
            longContent: 'Cambiarán naturalmente cuando el supuesto básico sea bíblico. Conducta correcta con pensamiento correcto = obediencia gozosa.',
            icon: 'Target',
            x: 80,
            y: 39
          }
        ]
      }
    },
    {
      id: 'c7-s9-responsibility',
      type: 'responsibility-circle',
      title: 'El Círculo de la Responsabilidad',
      subtitle: 'Ansiedad Básica vs Culpa Real',
      visual: { type: 'icon', source: 'Target' },
      content: 'Nuestras metas deben estar dentro de los límites de lo que podemos lograr con nuestro esfuerzo responsable bajo Dios.',
      interaction: {
        type: 'click-reveal',
        revealItems: [
          {
            title: 'DENTRO DEL CÍRCULO',
            text: 'Bajo nuestro control',
            icon: 'CheckCircle2',
            longContent: 'Metas de obediencia personal. Si fracasamos aquí, experimentamos culpa real (no neurótica), la cual se cura asumiendo responsabilidad y arrepintiéndonos.',
            color: '#16a34a'
          },
          {
            title: 'FUERA DEL CÍRCULO',
            text: 'Fuera de nuestro control',
            icon: 'AlertCircle',
            longContent: 'Metas de resultados externos (ej. cambiar a otros, que nos amen). Generan Ansiedad Básica porque no están garantizadas por nuestro esfuerzo.',
            color: '#dc2626'
          }
        ]
      }
    },
    {
      id: 'c7-s10-trivia',
      type: 'trivia-quiz',
      title: 'Repaso de la Lección',
      subtitle: 'Pon a prueba tu conocimiento',
      visual: { type: 'icon', source: 'BrainCircuit' },
      trivia: [
        {
          question: '¿Qué emoción se produce principalmente cuando nos fijamos una meta inalcanzable (perfeccionismo)?',
          options: [
            'Resentimiento',
            'Culpa',
            'Ansiedad Paralizante',
            'Alegría'
          ],
          correctAnswerIndex: 1,
          explanation: 'Cuando la meta es imposible de alcanzar, el fracaso es inevitable. La persona asume la culpa y se siente inútil.'
        },
        {
          question: 'En el modelo bíblico, ¿cuál es el verdadero problema subyacente que debemos cambiar en la consejería?',
          options: [
            'La motivación de la persona',
            'Las circunstancias externas',
            'El Supuesto Básico (creencias)',
            'Las necesidades básicas'
          ],
          correctAnswerIndex: 2,
          explanation: 'La clave del cambio está en el Supuesto Básico. Debemos cambiar la idea de que necesitamos algo fuera de Dios para tener valor.'
        },
        {
          question: '¿Qué sucede cuando fijamos metas que están fuera de nuestro "Círculo de Responsabilidad" (ej. cambiar a otros)?',
          options: [
            'Generan Ansiedad Básica porque no están garantizadas',
            'Producen culpa real que se cura con arrepentimiento',
            'Nos ayudan a ser más empáticos',
            'Garantizan el éxito a largo plazo'
          ],
          correctAnswerIndex: 0,
          explanation: 'Las metas de resultados externos (fuera de nuestro control) generan Ansiedad Básica porque no podemos garantizarlas con nuestro esfuerzo.'
        },
        {
          question: 'En el camino a la neurosis, ¿qué etapa se caracteriza por renunciar a la meta y desarrollar síntomas para proteger la autoestima?',
          options: [
            'Preneurosis',
            'Psicosis',
            'Neurosis',
            'Lucha constante'
          ],
          correctAnswerIndex: 2,
          explanation: 'En la etapa de Neurosis, la persona renuncia a la meta y desarrolla síntomas (fobias, compulsiones) para proteger la poca autoestima que le queda.'
        }
      ]
    },
    {
      id: 'c7-s11-completion',
      type: 'completion',
      title: 'Clase 7 Concluida',
      subtitle: '¡Excelente Trabajo!',
      visual: {
        type: 'image',
        source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/f3028127-b198-4692-9c0f-c770c9e032d5_rw_1920.jpg?h=3f447481ba91cd39dd43c9aea1fd65e4',
        position: 'background'
      },
      content: '“La transformación no depende de renovar nuestros sentimientos, ni nuestra conducta, ni nuestras circunstancias, sino nuestra mente.”'
    }
  ]
};
