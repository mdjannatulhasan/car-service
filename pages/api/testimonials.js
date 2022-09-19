export default function handler(req, res) {
    res.status(200).json([
        { id: 0, name: 'Gaute Nordvik', review: '“Tusen takk for god hjelp, Fixbil Fana! Uten rask håndtering fra dere hadde sommerferien vår fått en dårlig start. Strålende service”' },
        { id: 1, name: 'Per Einar', review: '“Svært hyggelige og profesjonelle ansatte. Holder akkurat det de lover. Arbeidet er av god kvalitet. Mye for pengene. Anbefales på det varmeste.”' },
        { id: 2, name: 'Geir Arne Giseth', review: '“Fornøyd med jobben, utført ihht avtalt tid og pris. Forsøkte ikke å selge inn annet unødvendig arbeid selv om de påpekte ting som kunne vurderes på sikt.”' },
        { id: 3, name: 'Tine-I. D. Andersen', review: '“De ansatte har et hjerte av gull og har gitt service langt ut over det en kan forvente, gang på gang! Tusen takk!”' },
        { id: 4, name: 'Gunnar Schjenken', review: '“Veldig hyggelige folk,forstår problemet,lett å ha med å gjøre, kjenner bil,er ærlige med hva som må gjøres.”' },
        { id: 5, name: 'Torbjørn Staff', review: '“Knall service hos FixBil! Veldig hyggelige karer som er meget effektive og seriøse! 10/10 kan anbefales!”' },
        { id: 6, name: 'Anders Inge Mjånes', review: '“Veldig fornøyd med arbeidet de gjorde på bilen ved EU godkjenning. Fikk time fort og prisen var bra. Kommer til å bruke dette verkstedet igjen.”' },
        { id: 7, name: 'Tom Cato Rygh', review: '“Servicen her er selve definisjonen på ordre service! Billig og bra! Flinke folk og alltid imøtekommende folk som arbeider her”' },
    ])
}
