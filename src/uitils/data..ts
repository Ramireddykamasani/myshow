import rushab from '../assets/movies/kantara/rishab.jpg'
import rukmini from '../assets/movies/kantara/actor.avif'
import gulshan from '../assets/movies/kantara/gulshan.jpg'
import jayaram from '../assets/movies/kantara/jayaram.avif'
import loknath from '../assets/movies/kantara/loak.avif'
import arvind from '../assets/movies/kantara/aravind.avif'
import vijay from '../assets/movies/kantara/vijay.avif'
import homble from '../assets/movies/kantara/logohomble.jpg'
import kantaraBanner from '../assets/movies/kantara/kanatarachapter1.avif'
import kantara from '../assets/movies/kantara/kantara.avif'




export const moviesData = {
    kantara: {
        title: "Kantara",
        subTitle: "a legend chapter-1",
        image: kantara,
        banner: kantaraBanner,
        rating: 9,
        votes: 216,
        varients: ['2d', 'ice', 'imax 2d', 'dolby cinema 2d'],
        languages: ["kanada", "english", "hindhi", "telugu", "tamil", "malayalam"],
        duration: "2h 48m",
        type: ["adventure", "drama", "thriller"],
        releaseDate: "2 oct, 2025",
        age: "ua16+",
        cast: [
            {
                image: rushab,
                name: "rishab shetty",
                title: "actor"
            },
            {
                image: rukmini,
                name: "rukmini vasanth",
                title: "as kanakavathi"
            },
            {
                image: gulshan,
                name: "gulshan devaiah",
                title: "as kulashekar"
            },
            {
                image: jayaram,
                name: "jayaram subramaniam",
                title: "actor"
            },

        ],
        crew: [
            {
                image: rushab,
                name: "rishab shetty",
                title: "actor"
            },
            {
                image: vijay,
                name: "vijay kiragandur",
                title: "producer"
            },
            {
                image: arvind,
                name: "arvind kasyap",
                title: "cinematographer"
            },
            {
                image: loknath,
                name: "ajaneesh loknath ",
                title: "musician"
            },

            {
                image: homble,
                name: "hombale films ",
                title: "production house"
            },

        ]
    }
}
