
import maize from '../../assets/imgs/maize.png'
import oat from '../../assets/imgs/oat.png'
import wheat from '../../assets/imgs/wheat.png'
import prod1 from '../../assets/imgs/Titus-Frozen-Fish-Gsf-1Kg 1.png'

export const productList = [
  {
    image: maize,
    name: "Maize",
  },
  {
    image: oat,
    name: "Oat",
  },
  {
    image: wheat,
    name: "Wheat",
  },
  {
    image: prod1,
    name: "Fish",
  },
  {
    image: prod1,
    name: "Fish",
  },
  {
    image: prod1,
    name: "Fish",
  },
  {
    image: prod1,
    name: "Fish",
  },
];

export type ProductList = (typeof productList)[number];
