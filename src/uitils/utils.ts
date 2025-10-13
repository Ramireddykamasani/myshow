import hyderabad from '../assets/cities/charminar.png'
import delhi from '../assets/cities/ncr.png'
import pune from '../assets/cities/pune.png'
import kolkata from '../assets/cities/kolkatta.png'
import kerela from '../assets/cities/monument.png'
import kochi from '../assets/cities/city.png'
import ahmabad from '../assets/cities/ahmabad.png'
import chandhigar from '../assets/cities/chandhigar.png'
import benguluru from '../assets/cities/benguluru.png'
import mumbai from '../assets/cities/mumbai.png'
import rm5 from "../assets/recommandedMOvies/kiskinda.avif"
import rm1 from "../assets/recommandedMOvies/sunny.avif"
import rm2 from "../assets/recommandedMOvies/idlikottu.avif"
import rm3 from "../assets/recommandedMOvies/jolly.avif"
import rm4 from "../assets/recommandedMOvies/kantara.avif"
import rm6 from "../assets/recommandedMOvies/mirai.avif"
import rm7 from "../assets/recommandedMOvies/og.avif"
import rm8 from "../assets/recommandedMOvies/shinchan.avif"
import type { Icards } from '../ui/cards/Cards'

export interface Area {
  popularCities: PopularCities[],
  otherCities: string[]
}
export interface PopularCities {
  icon: string,
  name: string
}
const citiesNames = [
  "Aizawl",
  "Agra",
  "Alappuzha",
  "Anantapur",
  "Asansol",
  "Aurangabad",
  "Bhubaneswar",
  "Coimbatore",
  "Guwahati",
  "Indore",
  "Jaipur",
  "Lucknow",
  "Mangalore",
  "Mysore",
  "Nagpur",
  "Patna",
  "Rajahmundry",
  "Surat",
  "Visakhapatnam",
];
const citiesIcons = [{
  icon: hyderabad,
  name: "hyderabad"
}, {
  icon: delhi,
  name: "delhi"
}, {
  icon: pune,
  name: "pune"
}, {
  icon: kolkata,
  name: "kolkata"
}, {
  icon: kerela,
  name: "kerela"
}, {
  name: "kochi",
  icon: kochi
}, {
  name: "ahmabad",
  icon: ahmabad
}, {
  name: "chandhigar",
  icon: chandhigar
}, {
  name: "benguluru",
  icon: benguluru
}, {
  name: "mumbai",
  icon: mumbai
},];
export const recommandedMovies : Icards[]= [{
  image:rm1,
  movieType:"Comedy/Romantic",
  name:"Sunny Sanskari Ki Tulasi Kumari"
},{
  image:rm2,
  movieType:"Action/Comedy/Drama",
  name:"Idli Kottu"
},{
  image:rm5,
  movieType:"Horror/Mystery/Thriller",
  name:"kiskindapuri"
},{
  image:rm3,
  movieType:"Comedy/Drama",
  name:"Jolly LLB3"
},{
  image:rm4,
  movieType:"Advanture/Drama/Thriller",
  name:"Kantara : A Lengand Chapter -1"
},{
  image:rm6,
  movieType:"Advanture/Fantacy/Thriller/Action",
  name:"Mirai"
},{
  image:rm7,
  movieType:"Action/Thriller/Drama/Crime",
  name:"They Call Him OG"
},{
  image:rm8,
  movieType:"/Action/Anime/Comedy/Drama",
  name:"Shin Chan"
},];
export const area: Area = {
  otherCities: citiesNames,
  popularCities: citiesIcons
}


export { citiesIcons, citiesNames }