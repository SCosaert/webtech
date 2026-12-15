// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.
    
// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)
    const naam = "Simon C";
    const woonplaats = "Stabroek";
    const hallo = `Hallo, ik ben ${naam} en ik woon in ${woonplaats}.`;
    console.log(hallo);

// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.
    const urenInEenDag = 24;
    const dagenInEenJaar = 365;
    const urenInEenJaar = (24*365);
    console.log(`in een jaar zijn er ${urenInEenJaar} uren`);

// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.
    const minInDecennium = 10*(urenInEenJaar*60);
    console.log(`in een decennium ${minInDecennium}`);

// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.
    const leeftijd= 35;
    const secOude = 35*(60*(60*urenInEenJaar));
    console.log(`ik ben ongeveer ${secOude} seconden`);
// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.
    const leefTijdSec= 912000000;
    const leefSec = 365/(60/(60/912000000));
    console.log(`wie 912000000 seconden oud is, is ${leefSec} jaar`)

// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.


// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro


// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
//     Toon alleen het stuk "French artist" (slice).
//     Toon de zin met "famous" vervangen door "known".
//     Toon de zin in hoofdletters.
//     Toon of het woord "dance" in de zin staat.

