import { ImageSourcePropType } from "react-native";

export interface Team {
  id: string;
  name: string;
  city: string;
  logo: ImageSourcePropType;
  titles: number;
  stadium: string;
}

export const teams: Team[] = [
  {
    id: "1",
    name: "Barcelona SC",
    city: "Guayaquil",
    logo: require("../assets/images/barcelona-sc.jpeg"),
    titles: 16,
    stadium: "Estadio Monumental",
  },
  {
    id: "2",
    name: "LDU",
    city: "Quito",
    logo: require("../assets/images/ldu.jpeg"),
    titles: 12,
    stadium: "Estadio Rodrigo Paz",
  },
  {
    id: "3",
    name: "Emelec",
    city: "Guayaquil",
    logo: require("../assets/images/emelec.jpeg"),
    titles: 14,
    stadium: "Estadio George Capwell",
  },
];