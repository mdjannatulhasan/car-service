export default function handler(req, res) {
    res.status(200).json([
        { id: 1, imageIcon: 'images/services/AirCon.svg', name: 'Aircondition', slug: 'aircondition', description: '', shortDescription: '', featured: '' },
        { id: 2, imageIcon: 'images/services/elbil.svg', name: 'Bilelektronisk', slug: 'bilelektronisk', description: '', shortDescription: '', featured: '' },
        { id: 3, imageIcon: 'images/services/bilReparasjon.svg', name: 'Bilreparasjon', slug: 'bilreparasjon', description: '', shortDescription: '', featured: 4 },
        { id: 4, imageIcon: 'images/services/Bremser.svg', name: 'Bremser', slug: 'bremser', description: '', shortDescription: '', featured: '' },
        { id: 5, imageIcon: 'images/services/Clutc.svg', name: 'Clutch', slug: 'Clutch', description: '', shortDescription: '', featured: '' },
        { id: 6, imageIcon: 'images/services/Dekk og felg.svg', name: 'Dekk og felg', slug: 'dekk-og-felg', description: '', shortDescription: '', featured: '' },
        { id: 7, imageIcon: 'images/services/Diagnostic.svg', name: 'Diagnose', slug: 'diagnose', description: '', shortDescription: '', featured: '' },
        { id: 8, imageIcon: 'images/services/Eksos.svg', name: 'Eksos', slug: 'eksos', description: '', shortDescription: '', featured: '' },
        { id: 9, imageIcon: 'images/services/elbil.svg', name: 'El-Bil', slug: 'el-bil', description: '', shortDescription: '', featured: 3 },
        { id: 10, imageIcon: 'images/services/EU-kontroll.svg', name: 'EU-kontroll', slug: 'eu-kontroll', description: '', shortDescription: '', featured: 2 },
        { id: 11, imageIcon: 'images/services/Hjulstilling.svg', name: 'Hjulstilling', slug: 'hjulstilling', description: '', shortDescription: '', featured: '' },
        { id: 12, imageIcon: 'images/services/Karosseri.svg', name: 'Karosseri', slug: 'karosseri', description: '', shortDescription: '', featured: '' },
        { id: 13, imageIcon: 'images/services/Lakkering.svg', name: 'Lakkering', slug: 'lakkering', description: '', shortDescription: '', featured: '' },
        { id: 14, imageIcon: 'images/services/Mekanisk.svg', name: 'Mekanisk', slug: 'mekanisk', description: '', shortDescription: '', featured: '' },
        { id: 15, imageIcon: 'images/services/Service.svg', name: 'Service', slug: 'service', description: '', shortDescription: '', featured: 1 },
        { id: 16, imageIcon: 'images/services/Støtdempere.svg', name: 'Støtdempere', slug: 'stotdempere', description: '', shortDescription: '', featured: '' },
        { id: 17, imageIcon: 'images/services/Understellsbehandling.svg', name: 'Understellsbehandling', slug: 'understellsbehandling', description: '', shortDescription: '', featured: '' },
    ])
}
