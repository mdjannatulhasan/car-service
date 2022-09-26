export default function handler(req, res) {
    res.status(200).json([
        { id: 1, imageIcon: '../images/cog.svg', name: 'Bestill Time', slug: '/bestill-time', description: '', shortDescription: 'Bestill time hos ditt verksted', linkName: 'Bestill her' },
        { id: 2, imageIcon: '../images/discount.svg', name: 'Pristilbud', slug: '/pristilbud', description: '', shortDescription: 'Få tilbud på jobben', linkName: 'Få tillbud' },
        { id: 3, imageIcon: '../images/search.svg', name: 'Sjekk EU-Kontroll', slug: 'https://www.vegvesen.no/kjoretoy/eie-og-vedlikeholde/eu-kontroll/kontrollfrist/', description: '', shortDescription: 'Sjekk når bilen skal inn på EU-kontroll', linkName: 'Sjekk her' },
        { id: 4, imageIcon: '../images/car-range.svg', name: 'Finn verskted', slug: '/verksteder', description: '', shortDescription: 'Finn nærmeste verksted', linkName: 'Finn verskted' },
    ])
}
