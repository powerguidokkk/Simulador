const cars = [
  {
    id: 'mobi',
    name: 'Fiat Mobi',
    category: 'básico',
    price: 68000,
    image: require('../assets/imagens/mobi.webp'),
  },
  {
    id: 'kwid',
    name: 'Renault Kwid',
    category: 'básico',
    price: 72000,
    image: require('../assets/imagens/kuidi.jpg'),
  },
  {
    id: 'corolla',
    name: 'Toyota Corolla',
    category: 'intermediário',
    price: 150000,
    image: require('../assets/imagens/kroula.png'),
  },
  {
    id: 'civic',
    name: 'Honda Civic',
    category: 'intermediário',
    price: 160000,
    image: require('../assets/imagens/civicudo.webp'),
  },
  {
    id: 'bmw3',
    name: 'BMW Série 3',
    category: 'luxo',
    price: 300000,
    image: require('../assets/imagens/bemedablio.png'),
  },
  {
    id: 'classec',
    name: 'Mercedes-Benz Classe C',
    category: 'luxo',
    price: 320000,
    image: require('../assets/imagens/merssedes.webp'),
  },
];

export default cars;