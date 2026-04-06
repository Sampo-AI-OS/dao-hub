# SAMPO AI OS
## Dao Governance Hub— White Paper v1.0

**Julkaisupäivä:** Huhtikuu 2026  
**Versio:** 1.0  
**Tekijä:** Sampo AI OS  
**Luokitus:** Julkinen

---

## Tiivistelmä

DAO Hub on avoin hajautettu ekosysteemi, joka toteuttaa ajatuksen siitä, miltä globaali päätöksenteko voisi näyttää kun se rakennetaan alusta asti läpinäkyvyys, avoimuus ja mitattava etiikka edellä — ei hallinnollisena tai poliittisena prosessina, vaan teknologisena infrastruktuurina yhteistä hyvää varten.

Ekosysteemi koostuu kymmenestä itsenäisestä mutta toisiinsa kytketystä solmusta. Jokainen solmu edustaa yhtä globaalisti relevanttia sektoria: energia, rahoitus, kaivostoiminta, ilmasto, toimitusketju, identiteetti, IoT-teollisuus, kultamarkkinat, kehittyvät markkinat ja moniagenttinen päätöksenteko. Yhdessä ne muodostavat infrastruktuurin, jossa tieto virtaa avoimesti, päätöslogiikka on julkisesti tarkastettavissa ja etiikan kynnysarvot ovat eksplisiittisiä — ei implisiittisiä.

---

## 1. Filosofinen lähtökohta

### 1.1 Avoimuus rakenteellisena valintana

Dao:n jokainen kerros — algoritmeista tietorakenteisiin, eettisistä kynnysarvoista API-dokumentaatioon — on suunniteltu niin, että kuka tahansa voi lukea, ymmärtää ja kyseenalaistaa sen toiminnan.

Tämä ei ole läpinäkyvyys pelkkänä periaatteena. Se on tekninen arkkitehtuuri:

- Päätöslogiikka on koodia, ei suljettujen kokouksien pöytäkirjoja
- Etiikan kynnysarvot ovat numeerisia vakioita, ei tulkinnanvaraisia ohjeita
- Jokainen tapahtuma kirjataan muuttumattomaan lokiin jota ei voi jälkikäteen muokata
- Kaikki solmut tarjoavat avoimen REST API:n ja OpenAPI-dokumentaation

### 1.2 Faktat päätösten perustana

Järjestelmä on rakennettu yhden keskeisen periaatteen ympärille:

> *Päätösten pitää perustua tilastoihin ja faktoihin. Ei politiikkaa, agendaa tai muuta kognitiivista vinoutumaa. Aina suuren yleisön hyötyä — ei muutaman suuren hyötyjän etua.*

Tämä tarkoittaa käytännössä:

**Gini-kerroin** mittaa hyötyjakauman tasa-arvoisuuden jokaisessa päätösehdotuksessa. Päätös, joka hyödyttää vain harvoja, ei läpäise etiikkasuodatinta riippumatta siitä kuinka hyvin se on perusteltu.

**Evidenssin laatu** pisteytetään algoritmisesti. Heikko näyttö tarkoittaa automaattista hylkäystä — ei keskustelua siitä onko näyttö "riittävää".

**Kognitiiviset vinoutumat** tunnistetaan koneellisesti: vahvistusharha, ankkurointiharha, status quo -harha, saatavuusharha ja auktoriteettiharha.

### 1.3 Rawlsilainen oikeudenmukaisuus algoritmina

John Rawlsin tietämättömyyden verhon ajatus — *"valitse yhteiskuntarakenne tietämättä omaa asemaasi siinä"* — on toteutettu matemaattisena funktiona:

$$\text{Oikeudenmukaisuusindeksi} = 1 - \text{Gini}(\text{hyötyjakauma})$$

Kynnysarvo: Gini ≤ 0.40. Tämän ylittävä päätösehdotus hylätään automaattisesti riippumatta muista ansioistaan. Heikoimmassa asemassa olevien suojelu ei ole harkintakysymys — se on sisäänrakennettu rajoite.

---

## 2. Ekosysteemin rakenne

Kymmenen solmua muodostavat yhden ekosysteemin. Jokainen solmu on itsenäinen palvelu, mutta niiden tuottama tieto ja analytiikka on suunniteltu virtaamaan solmujen välillä. DAO Hub toimii ekosysteemin orkestraattorina.

```
                    ┌─────────────────────────────────┐
                    │         DAO HUB  #1              │
                    │   Ekosysteemin ohjauskeskus      │
                    │   Governance · Token Vesting     │
                    │   Audit Log · Webhook · WS       │
                    └──────────────┬──────────────────┘
                                   │
     ┌──────────┬──────────┬───────┴────────┬──────────┬──────────┐
     │          │          │                │          │          │
  Node #2    Node #3    Node #4          Node #5    Node #6    Node #7
  Multi-     Financial  Gold Market     Supply     Climate    Mining
  Agent AI   Analytics  Intelligence    Chain      Governance ESG
  Consensus             Port 8005       Audit      AI         Monitor
  Port 8006  Port 8002                  Port 8003  Port 8004  Port 8007
     │          │          │                │          │          │
     └──────────┴──────────┴───────┬────────┴──────────┴──────────┘
                                   │
                    ┌──────────────┼─────────────┐
                    │              │             │
                 Node #8        Node #9       Node #10
                 Renewable      Digital       Quantum
                 Energy         Twin IoT      Identity
                 Trading        Bridge        Protocol
                 Port 8001      Port 8008     Port 8009
```

---

## 3. Solmujen kuvaukset

### 3.1 DAO Hub — Governance-infrastruktuuri (Node #1)

DAO Hub on ekosysteemin hallinnollinen ydin. Se ei tee päätöksiä itse — se tarjoaa infrastruktuurin, jonka päällä päätöksiä tehdään avoimesti ja jäljitettävästi.

**Token Vesting -automaatio**  
Ehtoihin perustuva token-vapautuslogiikka. Ehdot määritetään eksplisiittisesti: *"Kun TVL ylittää 5M, vapauta 10 000 DGT-tokenia"*. Logiikka suoritetaan tausta-ajastimella — ilman ihmiskäden väliintuloa.

**Governance-elinkaari**  
Ehdotukset, äänestäminen, kvorumilogiikka ja automaattinen tilan ratkaisu. Kaikki vaiheet kirjataan muuttumattomaan `GovernanceEvent`-tapahtumalokiin.

**Reaaliaikainen ekosysteeminäkymä**  
WebSocket-pohjainen metriikavirta kaikista kymmenestä solmusta. Prometheus-metriikat ja Grafana-visualisointi.

**HMAC-allekirjoitetut webhookit**  
Ulkoiset järjestelmät voivat vastaanottaa HMAC-SHA256-allekirjoitettuja tapahtumailmoituksia. Jokainen webhook on kryptografisesti todennettavissa — vastaanottaja voi aina varmistaa tapahtuman aitouden.

---

### 3.2 Multi-Agent AI Consensus + Ethics Engine (Node #2)

Tämä solmu on ekosysteemin eettinen selkäranka. Se toteuttaa ajatuksen siitä, miltä algoritminen päätösetiikka näyttää käytännössä.

**Ethics Engine -prosessi:**

```
Ehdotus saapuu
    │
    ▼
Evidenssin laadun arviointi          → hylkää jos laatu < 0.60
    │
    ▼
Kognitiivisten vinoutumien tunnistus → merkitsee löydetyt vinoutumat
    │
    ▼
Gini-kertoimen laskenta              → hylkää jos Gini > 0.40
    │
    ▼
Julkisen hyödyn pisteytys            → hylkää jos hyöty < 0.50
    │
    ▼
PÄÄTÖS: HYVÄKSYTTY / HYLÄTTY + perustelut
```

**Käytännön esimerkit:**

| Ehdotus | Gini | Julk. hyöty | Evidenssi | Päätös |
|---------|------|-------------|-----------|--------|
| Yritysveronalennus 15→5% | 0.59 | 0.21 | 0.45 | ❌ Hylätty |
| Universaali terveydenhuolto | 0.04 | 0.96 | 0.88 | ✅ Hyväksytty |

**Konsensusalgoritmit:** Belief Propagation, RAFT, Byzantine Fault Tolerant (BFT)

Useat agentit päättelevät itsenäisesti ja konsensus muodostuu algoritmisesti — ei äänienemmistöllä vaan matemaattisesti todistettuna sopimuksena.

---

### 3.3 Emerging Market Analytics (Node #3)

Kehittyvien markkinoiden reaaliaikainen analytiikka. Portfolioriskimalli, maantieteellinen kattavuus 6 alueella. Tieto tästä solmusta syöttää Ethics Engineä kun arvioidaan globaalisti epätasa-arvoisia rahoitusehdotuksia.

---

### 3.4 Gold Market Intelligence (Node #4)

Kullan markkinatiedustelu geopoliittisen riskikontekstin kanssa. Markkinatunnelman analyysi yhdistettynä geopoliittiseen riskimalliin tuottaa kontekstualisoitua tietoa, joka muuten jää yksittäisissä markkina-analyyseissä katvealueille.

---

### 3.5 Supply Chain Audit Ledger (Node #5)

Toimitusketjun tapahtumien muuttumaton kirjaus. Jokainen toimittaja-arviointi ja compliance-tarkistus jää pysyvään lokiin. Järjestelmä tunnistaa automaattisesti poikkeamat ja voi käynnistää auditointiprosessin.

---

### 3.6 Climate Governance AI (Node #6)

Ilmastodatan analysointi politiikkapäätösten tueksi. Päästövähennysehdotuksia evaluoidaan tieteellisen evidenssin pohjalta — ei poliittisen prioriteetin. Solmu tuottaa skenaarioanalyysiä, joka näyttää mitattavat vaikutukset eri politiikkavalinnoille ennen päätöstä.

---

### 3.7 EITN Mining ESG Monitor (Node #7)

Kaivostoiminnan ympäristö-, sosiaali- ja hallintovastuu (ESG) -seuranta. Tässä solmussa tieto ei ole vain raportteja — se on kryptografisesti varmennettu datavirta suoraan sensoreilta.

**ESG-painotukset:**
$$\text{ESG} = \text{Ympäristö} \times 0.50 + \text{Sosiaalinen} \times 0.30 + \text{Hallinto} \times 0.20$$

**CDP-vaatimustenmukaisuus:** 18 tarkistuskohtaa. Ei subjektiivista arviointia — jokainen kohta on binäärinen tarkistus mitattaviin kynnysarvoihin.

**Blockchain-hashiketju sensoreille:**  
Jokainen sensorilukema tallennetaan SHA-256-hashiketjuun. Yksittäistä lukemaa ei voi muuttaa rikkomatta koko ketjua. Tämä tekee ESG-raportoinnista kryptografisesti auditoitavaa — ei vain hallinnollisesti.

**Ennakoiva kunnossapito:**  
Lineaarinen regressioanalyysi havaitsee trendejä sensoridatassa ja ennustaa kriittiset kynnysarvorikkomukset ennen niiden tapahtumista. Kittilä-pilotissa ennuste: rikkoutuminen 8.3 tunnin päässä.

**Pilottikohteet (Suomi):**
- Kittilä Gold Mine — ESG: 64.28 / 100 (Hyvä), CDP: 88.89%
- Kevitsa Nickel-Copper — ESG: 59.17 / 100 (Tyydyttävä)
- Hannukainen Iron — ESG: 72.10 / 100 (Hyvä)

---

### 3.8 Renewable Energy Trading (Node #8)

Uusiutuvan energian kaupankäynnin automatisointi. Tuotannon ja kulutuksen reaaliaikainen tasapaino, automaattinen kaupankäyntilogiikka ja verkkovakauden seuranta.

---

### 3.9 Digital Twin IoT Bridge (Node #9)

Teollisten laitteiden digitaaliset kaksoset IEC CDD / AAS (Asset Administration Shell) IDTA-standardin mukaisesti. Tämä ei ole vain IoT-datankeruu — se on semanttisesti standardoitu teollinen malli jossa jokainen mittauspiste on kytketty kansainvälisesti tunnistettuun käsitemääritelmään.

**Semanttiset IEC CDD -koodit:**
- Lämpötila: `0173-1#02-AAV232#002`
- Tärinä: `0173-1#02-AAV330#002`
- 13 semanttista käsitettä yhteensä

**Z-score anomaliatunnistus:**
$$z = \frac{x - \mu}{\sigma}$$

Kynnysarvot: z > 2.0 = medium, z > 2.5 = high, z > 3.0 = kriittinen

**OPC-UA → AAS -semanttinen käännös:**  
Teollisuuden OPC-UA -protokollalla saapuva data käännetään automaattisesti AAS-standardin mukaisiksi semanttisiksi entiteeteiksi. Sama sensoriarvo on sekä reaaliaikaisesti käyttökelpoinen että standardinmukainen pitkäaikaissäilytykseen.

**Tilan versiointi:**  
Jokainen tilan muutos tallennetaan SHA-256-tiivisteellä. Laitteen koko historian voi todentaa kryptografisesti.

**Pilottilaitteet:** KUKA-teollisuusrobotti, Vestas-tuuliturbiini, Carrier HVAC, Siemens-kuljetin

---

### 3.10 Quantum Identity Protocol (Node #10)

Identiteettisolmu ratkaisee kaksi perustavanlaatuista ongelmaa tulevaisuuden kannalta: kvanttiturvallinen kryptografia ja yksityisyydensuojaa kunnioittava identiteetin todentaminen.

**Post-kvanttikryptografia:**  
NIST on julkaissut standardit kvanttiturvallisille algoritmeille. SAMPO AI OS toteuttaa ne kaikki:

| Algoritmi | Standardi | Taso |
|-----------|----------|------|
| Dilithium5 | NIST FIPS 204 (ML-DSA) | Level 5 |
| FALCON1024 | NIST PQC Round 3 | Level 5 |
| SPHINCS+-SHA256-256f | NIST FIPS 205 (SLH-DSA) | Level 5 |
| KYBER1024 | NIST PQC Round 3 | Level 5 |

Kaikki neljä on integroitu W3C DID (Decentralized Identifiers) -standardiin.

**Zero-Knowledge Selective Disclosure:**  
Henkilö voi todistaa identiteettinsä paljastamatta kaikkia tietojaan. Tämä on Pedersen-sitoumusten sovellus:

$$C = H(\text{arvo} \parallel \text{suola})$$

- Paljastettu: `nimi`, `kansalaisuus`, `yli_18` ✓
- Piilotettu: `syntymäaika`, `osoite`, `henkilötunnus` → vain sitoumusarvo

Todentaja saa riittävästi tietoa päätöksen tekemiseen ilman että henkilön yksityisyys vaarantuu.

**Sigma-protokolla haaste-vastausmenetelmällä:**  
ZK-todistuksen voimassaolo varmistetaan kryptografisella haaste-vastauksella. Verifier ei opi mitään piilotetusta datasta mutta voi olla varma että se on olemassa ja oikein.

**Blockchain-ankkurointi:**  
Kaikki DID-dokumentit ja Verifiable Credentials ankkuroidaan SHA-256-lohkoketjuun. Identiteetin historia on muuttumaton.

---

## 4. Tekninen avoimuus

### 4.1 Avoin API kaikille solmuille

Jokainen solmu tarjoaa:
- **REST API** kaikkiin toimintoihin
- **OpenAPI/Swagger -dokumentaatio** selaimessa
- **WebSocket** reaaliaikadataan
- **Prometheus-metriikat** solmukohtaiseen monitorointiin

Kaikki päätökset, pisteet ja tapahtumat ovat haettavissa API:n kautta. Mikään tieto ei ole piilotettu järjestelmän sisälle.

### 4.2 Muuttumaton tapahtumaloki

```
GovernanceEvent {
  id:          yksilöivä tunniste
  entity_type: tapahtumatyyppi  (ei voi muuttaa)
  entity_id:   kohteen tunniste
  action:      toimenpide
  payload:     JSON-tieto       (ei voi muuttaa)
  timestamp:   luomisaika       (ei voi muuttaa)
}
```

Loki on append-only. Ei DELETE-, ei UPDATE-operaatioita. Historia on pysyvä.

### 4.3 Kryptografinen eheys kerros kerrokselta

| Mekanismi | Käyttökohde |
|-----------|------------|
| SHA-256 hashiketju | ESG-sensoridatan eheys (Node #7) |
| SHA-256 tilaversiointi | IoT-kaksosen tila (Node #9) |
| SHA-256 blockchain-ankkuri | DID:t ja Verifiable Credentials (Node #10) |
| HMAC-SHA256 | Webhook-allekirjoitukset (Node #1) |
| bcrypt | Salasanatiivisteet (kaikki solmut) |
| JWT + RBAC | API-autentikaatio (kaikki solmut) |

### 4.4 Eksplisiittiset etiikan parametrit

Ethics Enginen kynnysarvot eivät ole piilossa. Ne ovat koodimuuttujia jotka voidaan tarkastaa ja joiden muutokset näkyvät versionhallinnassa:

```python
ETHICS_THRESHOLDS = {
    "max_gini":              0.40,   # yli tämän = epätasa-arvoinen
    "min_public_benefit":    0.50,   # alle tämän = ei yleistä etua
    "min_evidence_quality":  0.60,   # alle tämän = heikko näyttö
}
```

Nämä arvot ovat julkisia. Niihin voi ottaa kantaa. Ne voidaan muuttaa — mutta muutos on näkyvä, jäljitettävä ja perusteltava.

---

## 5. Tietoturva ja yksityisyys

### 5.1 Kvanttiturvallinen tulevaisuus

Nykyinen PKI-infrastruktuuri perustuu matemaattisiin ongelmiin joiden ratkaiseminen klassisilla tietokoneilla on käytännössä mahdotonta. Kvanttitietokoneet muuttavat tämän tilanteen. SAMPO AI OS on rakennettu kestämään tämä murros — kvanttiturvallinen kryptografia on ekosysteemin peruskerros, ei myöhemmin lisätty ominaisuus.

### 5.2 Yksityisyys oletuksena

Zero-Knowledge Proofs mahdollistavat identiteetin todentamisen ilman henkilötietojen luovuttamista. Tämä on rakenteellinen valinta — ei lisäominaisuus. Järjestelmä on suunniteltu niin, että minimaalinen tietojen jakaminen on oletusarvo, ei poikkeus.

### 5.3 Hajautettu identiteetti

W3C DID -standardi tarkoittaa, että käyttäjä omistaa oman identiteettinsä. Identiteetti ei ole sidottu yhteen palveluntarjoajaan tai rekisteriin. `did:sampo:user001` on käyttäjän oma tunniste — ei palvelun myöntämä.

---

## 6. Infrastruktuuri

### 6.1 Teknologiastack

| Kerros | Teknologia | Perustelu |
|--------|-----------|----------|
| API-palvelin | FastAPI + Python 3.11 | Asynkroninen, OpenAPI automaattisesti |
| Tietokanta | PostgreSQL 15 / SQLite | Täysi ACID, SQLAlchemy 2.0 ORM |
| Cache & Pub/Sub | Redis 7 | Reaaliaikainen viestinvälitys |
| Reverse proxy | nginx | HTTP/1.1 keepalive, proxy_buffering off |
| Kontittaminen | Docker + Compose | Toistettava ympäristö |
| Monitorointi | Prometheus + Grafana | Avoin metriikastandardi |
| Skedulointi | APScheduler | Taustaprosessit |

### 6.2 Kaikki 10 solmua

| Solmu | Port | Node ID | Erikoisteknologia |
|-------|------|---------|------------------|
| DAO Hub | 3080/8000 | #1 | PostgreSQL, Redis, Grafana, APScheduler |
| Multi-Agent AI | 8006 | #2 | Ethics Engine, BFT, Belief Propagation |
| Financial Analytics | 8002 | #3 | Portfolioanalyysi |
| Gold Intelligence | 8005 | #4 | Geopoliittinen riskimalli |
| Supply Chain | 8003 | #5 | Audit Ledger |
| Climate Governance | 8004 | #6 | Ilmastopoliittinen skenaarioanalyysi |
| EITN Mining ESG | 8007 | #7 | SHA-256 hashiketju, CDP 18-kohta, linreg |
| Energy Trading | 8001 | #8 | Automaattikaupankäynti |
| Digital Twin IoT | 8008 | #9 | AAS/IEC CDD, OPC-UA, Z-score, SHA-256 |
| Quantum Identity | 8009 | #10 | Dilithium5, KYBER1024, ZKP, W3C DID |

---

## 7. Kehityspolku

### 7.1 Solmujen välinen suora integraatio

Nykyiset solmut toimivat itsenäisesti yhteisen DAO Hub -rekisterin kautta. Seuraava askel on suorat data-integraatiot:

- **ESG-data → Energy Trading:** Kaivoksen energiankulutus vaikuttaa suoraan energiakaupan optimointiin
- **Quantum Identity → kaikki solmut:** Kaikki API-pyynnöt todennettavissa kvanttiturvallisesti
- **Digital Twin anomaliat → Supply Chain:** IoT-poikkeamat laukaisevat automaattisen toimitusketjuauditoinnin
- **Ethics Engine → DAO-äänestys:** Multi-Agent päätökset syötetään suoraan governance-prosessiin

### 7.2 On-chain -ankkurointi

Nykyinen blockchain-toteutus on solmukohtainen SHA-256-lohkosetti. Tulevaisuudessa ankkurointi ulottuu julkisiin lohkoketjuihin — jolloin ekosysteemin historia on todennettavissa globaalisti ilman luottamusta yksittäiseen operaattoriin.

### 7.3 ZK-laajennukset kaikkiin solmuihin

Zero-Knowledge Proofs laajenevat Quantum Identity -solmusta koko ekosysteemiin. ESG-raportti voidaan todistaa CDP-vaatimustenmukaiseksi paljastamatta yrityksen sisäistä raakadataa. Ilmastopäätös voidaan todistaa tieteeseen perustuvaksi paljastamatta proprietary malleja.

---

## 8. Yhteenveto

SAMPO AI OS on rakennelma siitä, mitä avoin ja edistyksellinen globaali infrastruktuuri voi olla.

**Avoin** tarkoittaa tässä:
- Päätöslogiikka on koodia — ei suljettu musta laatikko
- Etiikan parametrit ovat eksplisiittisiä lukuja — ei tulkinnanvaraisia periaatteita
- Kaikki tapahtumat ovat julkisesti haettavissa API:n kautta
- Kryptografinen eheys tarkoittaa että historia ei voi muuttua jälkikäteen

**Edistyksellinen** tarkoittaa:
- Kvanttiturvallinen identiteetti jo nyt, ennen kuin kvanttiuhka on käytännöllinen
- Semanttisesti standardoitu teollinen IoT IEC CDD -koodeilla
- Zero-Knowledge Proofs yksityisyyden ja todentamisen yhdistämiseen
- Byzantine Fault Tolerant konsensus joka kestää vihamielisiä toimijoita
- Rawlsilainen oikeudenmukaisuus matemaattisena rajoitteena — ei retorisena periaatteena

Kymmenen toimivaa solmua, yhteinen ethos, yksi infrastruktuuri.

---

## Liitteet

### A. API-dokumentaatio (Swagger UI)

| Solmu | Osoite |
|-------|--------|
| DAO Hub | `http://localhost:8000/api/v1/docs` |
| Multi-Agent AI | `http://localhost:8006/api/v1/docs` |
| EITN Mining ESG | `http://localhost:8007/api/v1/docs` |
| Digital Twin IoT | `http://localhost:8008/api/v1/docs` |
| Quantum Identity | `http://localhost:8009/api/v1/docs` |

### B. Keskeisiä lähteitä

1. Rawls, J. (1971). *A Theory of Justice.* Harvard University Press.
2. NIST (2024). *FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA).*
3. NIST (2024). *FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA).*
4. W3C (2022). *Decentralized Identifiers (DIDs) v1.0.*
5. IDTA (2023). *Asset Administration Shell Specification Part 1 & 2.*
6. IEC Common Data Dictionary. `https://cdd.iec.ch/`
7. CDP (2023). *CDP Technical Note: Guidance for Companies Reporting on Climate.*
8. Goldwasser, S., Micali, S., Rackoff, C. (1989). *The Knowledge Complexity of Interactive Proof Systems.* SIAM Journal on Computing.

---

*SAMPO AI OS — Avoin infrastruktuuri yhteistä hyvää varten*

| Versio | Päivämäärä | Muutos |
|--------|-----------|--------|
| 1.0 | Huhtikuu 2026 | Ensijulkaisu |
