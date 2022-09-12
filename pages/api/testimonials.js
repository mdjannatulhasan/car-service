export default function handler(req, res) {
    res.status(200).json([
        { id: 0, name: 'Håkon Mjøs', review: '“Veldig fornøyd! Flinke folk og alt som avtalt 🙌”' },
        { id: 1, name: 'Joakim Birkeland', review: '“Veldig god service, dyktige mekanikere, og meget hyggelig kundemottak.””' },
        { id: 2, name: 'Trude Vatne', review: '“Veldig hyggelige, hjelpsomme, effektive og dyktige ansatte. Anbefales👍”' },
        { id: 3, name: 'Geir Arne Giseth', review: '“Fornøyd med jobben, utført ihht avtalt tid og pris. Forsøkte ikke å selge inn annet unødvendig arbeid selv om de påpekte ting som kunne vurderes på sikt.”' },
        { id: 4, name: 'Tine-I. D. Andersen', review: '“De ansatte har et hjerte av gull og har gitt service langt ut over det en kan forvente, gang på gang! Tusen takk! 💛”' },
        { id: 5, name: 'Bengt Hammer', review: '“God service og positivt personell.”' },
        { id: 6, name: 'Ole Bjørn Rekdal', review: '“Fantastisk service gjennom flere år! Anbefales på det sterkeste.”' },
        { id: 7, name: 'Asle Toftum', review: '“Hyggelige folk med stor kunnskap.”' },
    ])
}
