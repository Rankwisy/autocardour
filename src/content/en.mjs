/**
 * English content (en) — autocardour.com
 * In body text, {{key}} is replaced with the URL of the matching page.
 * Do not state anything here about the company that has not been confirmed
 * (phone, address, prices, fleet, licences, opening hours, customer reviews).
 */
export default {
  code: 'en',
  lang: 'en',
  ogLocale: 'en_GB',
  domain: 'https://autocardour.com',
  email: 'info@autocardour.com',

  ui: {
    langName: 'English',
    home: 'Home',
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    breadcrumb: 'Breadcrumb',
    quote: 'Request a quote',
    more: 'Learn more',
    faq: 'Frequently asked questions',
    related: 'Related pages',
    footerAbout: 'Private chauffeur and passenger transport from Dour, Blaugies, Wihéries and Élouges in Hainaut, Belgium.',
  },

  nav: ['chauffeur', 'airport', 'festival', 'business', 'hainaut', 'contact'],

  footer: [
    ['Services', ['chauffeur', 'airport', 'stations', 'events', 'festival', 'business']],
    ['Routes', ['mons', 'brussels', 'valenciennes', 'hainaut']],
    ['Dour', ['guide', 'contact', 'privacy']],
  ],

  form: {
    name: 'quote',
    title: 'Request your quote',
    intro: 'Tell us about your journey: date, pick-up point, destination and number of passengers. We will reply by email with a proposal that fits.',
    mailLabel: 'Prefer to write to us directly?',
    hp: 'Leave this field empty',
    submit: 'Send my request',
    note: 'The details you send are used only to answer your request. See our <a href="{{privacy}}">privacy policy</a>.',
    fields: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone (optional)',
      date: 'Date of travel',
      from: 'Pick-up location',
      fromPh: 'e.g. Charleroi Airport',
      to: 'Destination',
      toPh: 'e.g. Dour, Rue d’Élouges',
      pax: 'Number of passengers',
      message: 'Anything else we should know (times, luggage, return…)',
    },
  },

  pages: {
    /* ------------------------------------------------------------ */
    home: {
      slug: '',
      nav: 'Home',
      title: 'AutoCar Dour – Private Chauffeur & Transfers in Dour, Belgium',
      desc: 'Private chauffeur, airport transfers and passenger transport to and from Dour in Hainaut, Belgium. Tell us your journey and get a quote by email.',
      eyebrow: 'Dour · Hainaut · Belgium',
      h1: 'Private chauffeur and transfers in Dour, Belgium',
      lead: 'Flying into Belgium, arriving by train or already staying in the area? AutoCar Dour arranges pre-booked journeys to and from Dour and the Hauts-Pays, quoted individually.',
      img: 'hero',
      imgAlt: 'Chauffeur-driven car on the road at night',
      sections: [
        {
          h2: 'Getting to Dour is harder than it looks on a map',
          html: `<p>Dour sits in the far west of Hainaut, in French-speaking Wallonia, right on the French border. It is well placed between Brussels, Lille and Charleroi — yet it has no passenger railway station, and the last stretch of any journey here means a local bus or a car.</p>
<p>That is where a <a href="{{chauffeur}}">private chauffeur in Dour</a> helps. Whether you are a visitor arriving for the first time, a business traveller with a site meeting, or a resident heading to the airport, you tell us where and when, and we come back to you with a clear proposal before you commit to anything.</p>
<p>Every request is handled individually. There is no automated price list: your quote reflects the distance, the time of day, the number of passengers and anything specific you need.</p>`,
        },
        {
          h2: 'What can we help with?',
          lead: 'The journeys people ask us about most often.',
          cards: ['airport', 'stations', 'festival', 'chauffeur', 'events', 'business'],
        },
        {
          h2: 'How booking works',
          steps: [
            ['Describe your journey', 'Use the <a href="{{contact}}">quote form</a> or email us with the date, time, pick-up and drop-off addresses, passenger numbers and luggage.'],
            ['Receive a proposal', 'We reply by email with the details of the journey and its price. You are free to accept, adjust or decline.'],
            ['Get your confirmation', 'Once you accept, the pick-up time and place are confirmed in writing.'],
          ],
        },
        {
          h2: 'Dour, its villages and beyond',
          html: `<p>Our home area is the municipality of Dour (postcode 7370), which includes the villages of Blaugies, Wihéries and Élouges, together with the neighbouring towns of the Borinage and the Hauts-Pays. The most requested destinations are <a href="{{mons}}">Mons</a>, <a href="{{brussels}}">Brussels</a> and, just across the border, <a href="{{valenciennes}}">Valenciennes</a>.</p>
<p>To see which places we cover, visit <a href="{{hainaut}}">private chauffeur in Hainaut</a>. New to the area? Our <a href="{{guide}}">guide to Dour</a> introduces the slag heaps, greenways and countryside that surround the town.</p>`,
        },
      ],
      faq: [
        ['How do I book a journey with AutoCar Dour?', 'Send your request through the <a href="{{contact}}">quote form</a> or by email to info@autocardour.com. Include the date, time, addresses and number of passengers, and you will receive a proposal by email.'],
        ['How much does it cost?', 'We do not publish a fixed price list. Each journey is quoted according to distance, time of day and passenger numbers, and you are told the price before anything is confirmed.'],
        ['Can I write to you in English?', 'Yes. Requests sent to info@autocardour.com are answered in English. French speakers can use our French website, autocardour.be.'],
        ['Can I book on behalf of someone else?', 'Yes. Just give us the passenger’s name and a way to reach them on the day.'],
      ],
    },

    /* ------------------------------------------------------------ */
    chauffeur: {
      slug: 'private-chauffeur-dour',
      nav: 'Private chauffeur',
      card: 'Door-to-door journeys arranged in advance, for appointments, visits, evenings out and late returns.',
      service: 'Private chauffeur in Dour',
      title: 'Private Chauffeur in Dour, Belgium – Pre-Booked Car Service',
      desc: 'Need a private driver in Dour, Élouges, Wihéries or Blaugies? Door-to-door journeys booked in advance for visitors and residents. Quote by email.',
      eyebrow: 'Private transport · 7370 Dour',
      h1: 'Private chauffeur in Dour',
      lead: 'A pre-booked car and driver for the journey you actually need to make — from your door to your destination, at the time you choose.',
      img: 'chauffeur',
      imgAlt: 'Chauffeur at the wheel of a car',
      sections: [
        {
          h2: 'What a private chauffeur service means here',
          html: `<p>A private chauffeur service is a journey reserved ahead of time, for you or your group only, with pick-up at the address you give. There are no shared stops and no timetable to fit around: the route and the schedule are yours.</p>
<p>In a place like Dour — four villages spread across open countryside, with few buses in the evening — that matters. Typical requests include:</p>
<ul>
<li>getting to a <a href="{{stations}}">railway station</a> or an <a href="{{airport}}">airport</a> with luggage;</li>
<li>travelling to a medical appointment in Mons or the Borinage;</li>
<li>going out for dinner or to a family celebration without worrying about the drive home;</li>
<li>collecting a relative or friend arriving from abroad and bringing them to Wihéries or Élouges;</li>
<li>arranging transport for an older family member who no longer drives.</li>
</ul>`,
        },
        {
          h2: 'Visiting Dour without a car',
          html: `<p>Many English-speaking visitors come to Dour for a specific reason: family, work at a local company, the summer festival, or a walking break in the Hauts-Pays. Hiring a car for a short stay is not always worth it, and local taxis cannot simply be hailed in the street.</p>
<p>Booking individual journeys in advance is often the simpler option. You know before you travel who is collecting you, where and when — useful when you do not speak French and your phone is roaming.</p>
<p>To make your first quote accurate, tell us:</p>
<ul>
<li>the date and time you need, outbound and return;</li>
<li>full pick-up and drop-off addresses;</li>
<li>the number of passengers and how much luggage you have;</li>
<li>anything specific: a child seat, help getting in and out, a stop on the way.</li>
</ul>
<p>If something is not possible, we will say so plainly in our reply.</p>`,
        },
        {
          h2: 'Pick-up anywhere in the municipality',
          html: `<p>We collect from central Dour and from each of its villages: <strong>Élouges</strong>, near the festival grounds; <strong>Wihéries</strong>, towards Quiévrain and the border; and <strong>Blaugies</strong>, on the edge of the Hauts-Pays Natural Park. Requests from neighbouring towns are covered on the <a href="{{hainaut}}">private chauffeur in Hainaut</a> page.</p>
<p>Booking for a company rather than for yourself? See <a href="{{business}}">corporate transport</a>.</p>`,
        },
      ],
      faq: [
        ['How far ahead should I book?', 'As early as you can, particularly for very early departures, weekends and busy periods such as July. Short-notice requests are considered subject to availability.'],
        ['Can the driver wait during my appointment?', 'Waiting can be arranged on request. Tell us roughly how long you expect to be so that the quote takes it into account.'],
        ['Can I book a one-way journey?', 'Yes. One way, a same-day return or a return on a different date — just tell us what you need.'],
      ],
      related: ['airport', 'stations', 'hainaut'],
    },

    /* ------------------------------------------------------------ */
    airport: {
      slug: 'airport-transfer-dour',
      nav: 'Airport transfers',
      card: 'Charleroi, Brussels Airport or Lille: a direct transfer between the terminal and your address in Dour.',
      service: 'Airport transfer to and from Dour',
      title: 'Airport Transfers to Dour – Charleroi, Brussels & Lille',
      desc: 'Private airport transfers between Dour and Brussels South Charleroi, Brussels Airport (Zaventem) or Lille. Door-to-terminal, booked in advance, quoted by email.',
      eyebrow: 'Charleroi · Brussels · Lille',
      h1: 'Airport transfers to and from Dour',
      lead: 'No airport has a direct public transport link to Dour. A pre-booked transfer takes you straight from the arrivals hall to your door — or back again in time for your flight.',
      img: 'airport',
      imgAlt: 'Airport departure hall',
      sections: [
        {
          h2: 'Which airport should you fly into?',
          html: `<p>Three airports are realistic choices for Dour. The best one depends on where you are flying from as much as on distance.</p>
<h3>Brussels South Charleroi Airport (CRL)</h3>
<p>The closest Belgian airport to Dour and a major base for low-cost airlines, with routes across Europe. The drive is almost entirely by motorway via Mons. Despite the name, it is around 60 km south of Brussels — and considerably closer to Dour than the capital’s main airport.</p>
<h3>Brussels Airport (BRU), Zaventem</h3>
<p>Belgium’s main international airport, north-east of Brussels, handles long-haul flights and most full-service carriers. The route follows the motorway to Brussels and then the ring road, which is heavily congested at peak times; we allow for that when proposing a pick-up time.</p>
<h3>Lille Airport (LIL), France</h3>
<p>Often overlooked, Lille Airport lies just over the French border. For some routes it is a convenient alternative, and crossing the border by road involves no routine checks.</p>
<p>Other airports can be considered on request — mention it in your message.</p>`,
        },
        {
          h2: 'What we need to arrange your transfer',
          html: `<ul>
<li>the airport, the date and your <strong>flight time</strong>;</li>
<li>your <strong>flight number</strong>, so that the actual arrival time can be followed if there is a delay;</li>
<li>the number of travellers, suitcases and any outsize items (pushchair, bicycle, camping gear);</li>
<li>the full address in Dour, Élouges, Wihéries, Blaugies or nearby.</li>
</ul>
<p>For departures, we suggest a pick-up time based on the airport, your flight time and expected traffic. For arrivals, the meeting point at the terminal is confirmed in writing with your quote.</p>
<p>Arriving by Eurostar or another high-speed train instead? See <a href="{{stations}}">train station transfers</a>.</p>`,
        },
        {
          h2: 'Arriving for the festival or for work',
          html: `<p>In July, many travellers fly in for the Dour Festival with tents and rucksacks; our <a href="{{festival}}">Dour Festival transport</a> page has specific advice for that week. Companies welcoming visitors from abroad will find the practical details under <a href="{{business}}">corporate transport</a>.</p>`,
        },
      ],
      faq: [
        ['Do you do very early or late-night transfers?', 'Early departures are common for flights from Charleroi. Give us your flight time and we will confirm in the quote whether it can be done and when you would be collected.'],
        ['What happens if my flight is delayed?', 'Give us your flight number when you book so the real arrival time can be followed. The terms that apply to long delays are set out in your quote.'],
        ['How much is a transfer from Charleroi Airport to Dour?', 'The price depends on the airport, the time of day and the number of passengers. You will receive it by email before anything is confirmed.'],
        ['Is Brussels South Charleroi Airport in Brussels?', 'No. It is at Gosselies, near Charleroi, roughly 60 km south of Brussels. For Dour it is usually the nearest Belgian airport.'],
      ],
      related: ['stations', 'festival', 'chauffeur'],
    },

    /* ------------------------------------------------------------ */
    stations: {
      slug: 'train-station-transfers-dour',
      nav: 'Train station transfers',
      card: 'Brussels-Midi (Eurostar), Mons, Saint-Ghislain, Valenciennes or Lille: the missing link to Dour.',
      service: 'Train station transfers to and from Dour',
      title: 'Train Station Transfers to Dour – Brussels-Midi, Mons, Lille',
      desc: 'Dour has no passenger railway station. Book a private transfer from Brussels-Midi (Eurostar), Mons, Saint-Ghislain, Valenciennes or Lille to your address.',
      eyebrow: 'Belgian and French stations',
      h1: 'Train station transfers to and from Dour',
      lead: 'You can reach this corner of Belgium quickly by train — but not all the way. Dour has no passenger station, so the final leg needs planning.',
      sections: [
        {
          h2: 'Which station is best for Dour?',
          html: `<p>It depends on where you are coming from. These are the stations travellers to Dour use most.</p>
<h3>Brussels-Midi / Brussel-Zuid</h3>
<p>The terminus for Eurostar services from London, Paris, Amsterdam and Cologne. From here you can continue by Belgian train to Mons, or be driven directly to Dour — worth considering with luggage, late in the evening, or when a tight connection would add stress. Note that the station has two official names, French and Dutch; they are the same place.</p>
<h3>Mons and Saint-Ghislain</h3>
<p><a href="{{mons}}">Mons</a> is the main regional station, with frequent direct trains from Brussels. Saint-Ghislain, one stop further west on some services, is the closest major station to Dour. Either makes a sensible meeting point if you would rather do most of the journey by rail.</p>
<h3>Valenciennes and Lille, France</h3>
<p>Coming from Paris or elsewhere in France, <a href="{{valenciennes}}">Valenciennes</a> station is very close to the border and to Dour. Lille, with its two neighbouring stations (Lille-Europe for most high-speed trains, Lille-Flandres for regional ones), is a major hub a little further away.</p>`,
        },
        {
          h2: 'Planning the connection',
          html: `<p>Send us:</p>
<ul>
<li>the station and your train’s <strong>scheduled arrival or departure time</strong>;</li>
<li>the train number for international services;</li>
<li>the number of passengers and bags;</li>
<li>your address in Dour or the surrounding villages.</li>
</ul>
<p>For departures we propose a pick-up time with a sensible margin, especially for international trains, where check-in closes well before departure. For arrivals, the exact meeting point at the station is confirmed with your quote.</p>
<p>Flying rather than taking the train? See <a href="{{airport}}">airport transfers</a>.</p>`,
        },
      ],
      faq: [
        ['Is there a train station in Dour?', 'No passenger trains serve Dour today. The nearest stations in regular use are Saint-Ghislain and Mons.'],
        ['Can I be collected from the Eurostar at Brussels-Midi?', 'Yes. Give us your train number and arrival time, and the meeting point will be confirmed with your quote.'],
        ['Can I combine a station and an airport in one booking?', 'Yes — for example, arriving at Brussels-Midi and leaving from Charleroi Airport. Describe both journeys in the same request.'],
      ],
      related: ['airport', 'brussels', 'mons'],
    },

    /* ------------------------------------------------------------ */
    mons: {
      slug: 'dour-to-mons-transport',
      nav: 'Dour – Mons',
      card: 'Station, hospitals, university, historic centre and nearby SHAPE: the most frequent local journey.',
      service: 'Private transport between Dour and Mons',
      title: 'Dour to Mons Private Transfer – Car with Driver',
      desc: 'Private transfers between Dour and Mons: railway station, hospitals, university, the historic centre and SHAPE. One-way or return, quoted by email.',
      eyebrow: 'Dour ⇄ Mons',
      h1: 'Private transport between Dour and Mons',
      lead: 'Mons, the capital of Hainaut province, is about 20 km from Dour. It is where the region goes for trains, healthcare, study and a good evening out.',
      sections: [
        {
          h2: 'Why travel between Dour and Mons?',
          html: `<p>Mons is a compact university city with a remarkable old centre, and it acts as the gateway to the whole area. People travel there from Dour for very different reasons:</p>
<ul>
<li><strong>Mons station</strong>, for direct trains to Brussels and connections beyond — see <a href="{{stations}}">train station transfers</a>;</li>
<li><strong>hospitals and clinics</strong>, when driving yourself is not advisable;</li>
<li><strong>the university and colleges</strong>, at the start and end of term or the week;</li>
<li><strong>the historic centre</strong>: the Grand-Place, the UNESCO-listed belfry, museums and restaurants;</li>
<li><strong>SHAPE</strong>, NATO’s military headquarters at Casteau just north of the city, whose international community is one reason English is widely heard around Mons.</li>
</ul>`,
        },
        {
          h2: 'A short trip that is awkward without a car',
          html: `<p>The two towns are close, but public transport between them usually involves a change, and services thin out in the evening and on Sundays. Parking in the centre of Mons, parts of which are pedestrianised, can also make a fixed-time appointment stressful.</p>
<p>With a <a href="{{chauffeur}}">private chauffeur</a> you are dropped at the exact address — the hospital entrance, the station forecourt or as close to the Grand-Place as vehicles can go. For a return trip, the pick-up time can be fixed in advance or, if agreed in the quote, adjusted to how long your appointment really takes.</p>`,
        },
        {
          h2: 'Visiting during the Doudou',
          html: `<p>Each year around Trinity Sunday, Mons celebrates the Ducasse — known locally as the Doudou — a centuries-old festival recognised by UNESCO. The crowds are enormous and much of the centre is closed to traffic. If you plan to go, book early and agree a precise meeting point for the journey back. Our <a href="{{events}}">event transport</a> page explains how to prepare.</p>`,
        },
      ],
      faq: [
        ['How long does the journey from Dour to Mons take?', 'It depends on the exact addresses at each end and on traffic, which is heavier at peak times. You will be given an estimate with your quote.'],
        ['Can I book a return trip around a medical appointment?', 'Yes. Tell us the appointment time and roughly how long it will last; waiting on site or a return at an agreed time can be included in the quote.'],
        ['Do you also go to places around Mons?', 'Requests for towns and villages in the Mons area are handled in the same way. Just give us the destination address.'],
      ],
      related: ['stations', 'brussels', 'hainaut'],
    },

    /* ------------------------------------------------------------ */
    brussels: {
      slug: 'dour-to-brussels-transport',
      nav: 'Dour – Brussels',
      card: 'Brussels-Midi, the EU quarter, Brussels Expo or the airport: a direct run with no changes.',
      service: 'Private transport between Dour and Brussels',
      title: 'Brussels to Dour Private Transfer – Chauffeur Service',
      desc: 'Direct private transfers between Brussels and Dour: Brussels-Midi station, the EU quarter, Brussels Expo and Brussels Airport. For visitors and businesses.',
      eyebrow: 'Dour ⇄ Brussels',
      h1: 'Private transport between Dour and Brussels',
      lead: 'By public transport, Brussels to Dour means a train and then a bus. By car with a driver, it is a single motorway journey from door to door.',
      sections: [
        {
          h2: 'Where in Brussels?',
          html: `<p>Brussels is a large city, and your exact start or end point changes the journey noticeably.</p>
<ul>
<li><strong>Brussels-Midi station</strong> — Eurostar and other high-speed services from London, Paris, Amsterdam and Germany;</li>
<li><strong>the European quarter</strong> and business district, for meetings at the EU institutions, embassies or company offices;</li>
<li><strong>Brussels Expo</strong> at Heysel, for trade fairs and large exhibitions;</li>
<li><strong>the city centre</strong> — the Grand-Place, theatres, concert halls and hotels;</li>
<li><strong>Brussels Airport</strong> at Zaventem, covered in detail under <a href="{{airport}}">airport transfers</a>.</li>
</ul>`,
        },
        {
          h2: 'Allowing for traffic',
          html: `<p>The route runs along the motorway between Brussels and the Mons area. Outside peak hours it flows well. On weekday mornings, however, the approach to the capital and its ring road slow down considerably, and the same applies leaving the city in the late afternoon.</p>
<p>That is why we always ask what time you need to <em>be there</em>, not just when you would like to leave. The pick-up time is then proposed with a margin suited to the day and the hour.</p>
<p>Worth knowing: the whole Brussels-Capital Region is a low-emission zone, and foreign-registered vehicles generally have to be registered before entering. Travelling with a driver means that is one less thing for a visitor to arrange — and there is no parking to find.</p>`,
        },
        {
          h2: 'Day trips and same-day returns',
          html: `<p>For a trade fair, a run of meetings or an evening performance, the simplest approach is to request both legs together. The return can be set for a fixed time or, where the quote provides for it, adjusted at the end of the day.</p>
<p>Companies that regularly send staff or visitors between Dour and the capital can read more under <a href="{{business}}">corporate transport</a>.</p>`,
        },
      ],
      faq: [
        ['When is the best time to travel between Dour and Brussels?', 'On weekdays, traffic into Brussels is heaviest early in the morning and outbound in the late afternoon. Tell us when you need to arrive and the departure time will be worked out accordingly.'],
        ['Can you drop me at a specific address in Brussels?', 'Yes, the journey is door to door. If the address is in a pedestrian zone, we will tell you the nearest drop-off point.'],
        ['Is a late-night return possible?', 'Yes, if booked in advance. Tell us the time and place you would like to be collected — after a concert, for example.'],
      ],
      related: ['airport', 'stations', 'business'],
    },

    /* ------------------------------------------------------------ */
    valenciennes: {
      slug: 'dour-to-valenciennes-transport',
      nav: 'Dour – Valenciennes',
      card: 'Across the French border: the station, the town centre and the industrial sites of the Valenciennes area.',
      service: 'Private transport between Dour and Valenciennes',
      title: 'Dour to Valenciennes Transfer – Cross-Border Car Service',
      desc: 'Private cross-border transfers between Dour (Belgium) and Valenciennes (France): railway station, town centre and business parks. Quoted individually by email.',
      eyebrow: 'Dour ⇄ Valenciennes (France)',
      h1: 'Private transport between Dour and Valenciennes',
      lead: 'Dour lies right on the French border. Valenciennes is only about 30 km away — as near as many Belgian towns, yet almost impossible to reach by public transport.',
      sections: [
        {
          h2: 'Two neighbours on separate networks',
          html: `<p>From Wihéries or Élouges, France is minutes away. Even so, there is no simple scheduled service between Dour and Valenciennes: the Belgian and French networks each stop at, or just short of, the border. For anyone without a car, a private transfer is usually the only direct option.</p>
<p>People contact us about:</p>
<ul>
<li><strong>Valenciennes station</strong>, with trains to Paris and Lille — an alternative to Brussels-Midi discussed under <a href="{{stations}}">train station transfers</a>;</li>
<li><strong>the town centre</strong>, with its shops, restaurants and fine arts museum;</li>
<li><strong>the business parks of the Valenciennes area</strong>, home to large manufacturing sites in the automotive and rail industries;</li>
<li><strong>sports fixtures and shows</strong> held in and around the town.</li>
</ul>`,
        },
        {
          h2: 'Cross-border business travel',
          html: `<p>This is a region of cross-border commuters and suppliers working on both sides. A one-off transfer is useful when a visitor arrives by train in Valenciennes and is expected at a site in the Borinage, or the other way round.</p>
<p>For recurring needs — visitors, auditors, engineers on assignment — see <a href="{{business}}">corporate transport</a>.</p>`,
        },
        {
          h2: 'Crossing the border: what to expect',
          html: `<p>Belgium and France are both in the Schengen area, so there are no routine border checks on this route. Every passenger should nonetheless carry a valid passport or national identity card, as spot checks can take place. Travellers from outside the EU should make sure their visa or entry conditions cover both countries.</p>
<p>When you write to us, give the full French address including the postcode: several communes in the area have similar names.</p>
<p>Looking for a Belgian destination instead? See <a href="{{mons}}">Dour – Mons</a>.</p>`,
        },
      ],
      faq: [
        ['Do you go to other French towns near the border?', 'Requests for places in the Valenciennes area and the wider Nord department are considered case by case. Give us the exact destination address.'],
        ['Do I need my passport to travel between Dour and Valenciennes?', 'There are no systematic checks, but you should always carry a valid passport or national ID card when crossing the border.'],
        ['Can I be collected from Valenciennes station and taken to Dour?', 'Yes. Send us your train’s arrival time and your destination address in Dour, Blaugies, Wihéries or Élouges.'],
      ],
      related: ['stations', 'mons', 'business'],
    },

    /* ------------------------------------------------------------ */
    events: {
      slug: 'event-transport-dour',
      nav: 'Event transport',
      card: 'Weddings, family celebrations, concerts and nights out, with the journey home arranged in advance.',
      service: 'Event transport in the Dour area',
      title: 'Event Transport in Dour – Weddings, Parties & Concerts',
      desc: 'Wedding, family celebration, concert or company evening near Dour? Arrange transport there and back for you and your guests. Individual quotes by email.',
      eyebrow: 'Weddings · celebrations · concerts',
      h1: 'Event transport in Dour and the surrounding area',
      lead: 'Nobody should have to choose between enjoying the evening and driving home. Sort out the journeys beforehand and leave the car behind.',
      img: 'event',
      imgAlt: 'Audience gathered at an indoor event',
      sections: [
        {
          h2: 'What kind of events?',
          html: `<h3>Weddings and family occasions</h3>
<p>A Belgian wedding day typically moves between several places: the civil ceremony at the town hall, sometimes a religious ceremony, photographs, then the reception venue. Dedicated transport can be arranged for the couple, for older relatives, or for guests who have travelled from abroad and are staying locally. Christenings, communions and milestone birthdays raise the same questions on a smaller scale.</p>
<h3>Concerts, festivals and evenings out</h3>
<p>A concert in Mons, a show in Brussels, a match in Valenciennes: getting there is rarely the problem — it is the late journey back. Booking both legs means not searching for a ride at midnight. For the big event in July, see <a href="{{festival}}">Dour Festival transport</a>.</p>
<h3>Company events</h3>
<p>Seminars, staff dinners and openings are covered under <a href="{{business}}">corporate transport</a>.</p>`,
        },
        {
          h2: 'Planning transport for your event',
          html: `<p>The more precise your request, the more precise our proposal. Ideally, tell us:</p>
<ul>
<li>the date, the venue or venues, and the <strong>running order</strong> of the day;</li>
<li>how many people need transport and where they are starting from;</li>
<li>the expected finishing time — and whether it might overrun;</li>
<li>any particular needs: reduced mobility, a wedding dress, equipment.</li>
</ul>
<p>For popular dates — Saturdays from May to September, the end-of-year season — it is wise to write several weeks ahead. We will tell you clearly what can be done for the size of your group.</p>`,
        },
        {
          h2: 'Guests coming from abroad',
          html: `<p>If family or friends are flying in for the occasion, their journeys can be planned alongside the event itself: an <a href="{{airport}}">airport transfer</a> on arrival, transport on the day, and a return to the airport or <a href="{{stations}}">station</a> afterwards. Many reception venues in the countryside around Blaugies and the Honnelles are well away from main roads and have no public transport at night, so it pays to plan.</p>`,
        },
      ],
      faq: [
        ['Can you transport a group of guests?', 'Tell us the number of people and the pick-up points, and we will explain what is possible for your group — in more than one trip if necessary.'],
        ['Can the return time be left open?', 'A return window can be agreed in advance. The details — waiting, latest pick-up time — are set out in the quote.'],
        ['Do you work with particular venues or planners?', 'We do not claim any partnerships. An organiser is nevertheless welcome to contact us directly to plan transport for their guests.'],
      ],
      related: ['festival', 'airport', 'chauffeur'],
    },

    /* ------------------------------------------------------------ */
    festival: {
      slug: 'dour-festival-transport',
      nav: 'Dour Festival transport',
      card: 'Getting to the festival site from the airport, a station or your accommodation — and back again.',
      service: 'Private transport for the Dour Festival',
      title: 'Dour Festival Transport 2027 – Airport & Station Transfers',
      desc: 'How to get to Dour Festival: private transfers from Charleroi, Brussels or Lille airports and nearby stations to the festival site. Independent service.',
      eyebrow: 'July · Plaine de la Machine à Feu',
      h1: 'Dour Festival transport',
      lead: 'Every summer the festival brings visitors to Dour from across Europe. Here is how to plan your arrival and departure with a private transfer.',
      sections: [
        {
          h2: 'The festival at a glance',
          html: `<p>Dour Festival is one of Belgium’s biggest alternative music festivals, held over several days with on-site camping. The site is the <strong>Plaine de la Machine à Feu</strong>, Rue d’Élouges, 7370 Dour.</p>
<p>The 2027 edition is announced for <strong>7–11 July 2027</strong>. Dates, opening times, access routes and car parks are set by the organisers and can change: always check the latest information on the <a href="https://www.dourfestival.eu/" rel="noopener">official festival website</a> before you book anything.</p>
<p><em>AutoCar Dour is an independent transport service. We are not a partner or official supplier of Dour Festival.</em></p>`,
        },
        {
          h2: 'How do you get to Dour Festival?',
          html: `<p>Dour has no railway station and no airport, so every festival-goer faces the same last-mile question. A private transfer is worth considering if:</p>
<ul>
<li><strong>you are flying in</strong> to Charleroi, Brussels or Lille with a tent and rucksack — an <a href="{{airport}}">airport transfer</a> replaces a chain of shuttles and trains;</li>
<li><strong>you are arriving by train</strong> at Brussels-Midi, Mons, Saint-Ghislain or Valenciennes — see <a href="{{stations}}">train station transfers</a>;</li>
<li><strong>you are staying off site</strong>, in a hotel, B&amp;B or rented house in the area, and want daily runs without anyone having to drive;</li>
<li><strong>you are leaving at an awkward hour</strong> — early on the last morning or in the middle of the night, when shared options are full or not running;</li>
<li><strong>you are travelling as a small group</strong> and would rather share one direct ride.</li>
</ul>`,
        },
        {
          h2: 'Booking for festival week',
          html: `<p>During those five days, demand for transport around Dour bears no comparison with the rest of the year, and some roads near the site are restricted. A few suggestions:</p>
<ul>
<li><strong>Book early.</strong> Do not leave it until the week of the festival.</li>
<li><strong>Agree an exact meeting point</strong> for your return. The area around the site is very busy, and the precise pick-up location depends on that year’s traffic plan.</li>
<li><strong>Tell us how much you are carrying</strong>, camping equipment included.</li>
<li><strong>Leave a margin</strong> if you are connecting with a train or flight.</li>
</ul>
<p>Your drop-off and pick-up points are confirmed in the quote, according to the access arrangements in force during the festival.</p>`,
        },
        {
          h2: 'Make time for the area',
          html: `<p>Between days of music, the surroundings are worth exploring: the Saint-Antoine slag heap and its viewpoint, the Hauts-Pays greenway, the villages of the natural park and the brewery at Blaugies. Our <a href="{{guide}}">guide to Dour</a> gives an overview.</p>`,
        },
      ],
      faq: [
        ['Is AutoCar Dour the official festival shuttle?', 'No. AutoCar Dour is an independent service with no connection to the festival’s organisers. For official shuttles, see the festival website.'],
        ['Which airport is closest to Dour Festival?', 'Brussels South Charleroi is generally the nearest Belgian airport. Lille, in France, and Brussels Airport at Zaventem are the other usual options.'],
        ['Can you drop me at the festival entrance?', 'The drop-off point depends on the traffic plan put in place by the organisers and the authorities. It will be specified in your quote, as close as permitted access allows.'],
        ['Can I book daily transfers between my accommodation and the festival?', 'Yes. Give us your accommodation address, the days and the times you have in mind. We will confirm what is feasible, particularly for night-time returns.'],
        ['When is Dour Festival 2027?', 'The 2027 edition is announced for 7–11 July 2027 at the Plaine de la Machine à Feu. Check the official website for confirmed dates.'],
      ],
      related: ['airport', 'stations', 'guide'],
    },

    /* ------------------------------------------------------------ */
    business: {
      slug: 'corporate-transport-dour',
      nav: 'Corporate transport',
      card: 'Visitors, staff and seminars: business journeys arranged and confirmed in writing.',
      service: 'Corporate transport in Dour',
      title: 'Corporate Transport in Dour & the Borinage – Business Travel',
      desc: 'Business transfers for companies in Dour and the Borinage: airport and station pick-ups for visitors, meetings in Brussels or Mons, seminars. Quote by email.',
      eyebrow: 'Companies · consultants · institutions',
      h1: 'Corporate transport in Dour',
      lead: 'A client to meet at the airport, an auditor expected on site, a team heading to a trade fair: hand over the journey and concentrate on the meeting.',
      img: 'interior',
      imgAlt: 'Well-kept car interior',
      sections: [
        {
          h2: 'Visiting a company in the Dour area',
          html: `<p>Businesses in Dour, Élouges and the industrial estates of the Borinage regularly host people who do not know the region and have no vehicle here. If that is you, the practical picture is simple: the nearest airports are Charleroi, Brussels and Lille; the nearest mainline stations are Mons and Saint-Ghislain; and from any of them, the last leg to the site is by road.</p>
<p>The requests we see most often are:</p>
<ul>
<li><strong>meeting visitors</strong> — clients, suppliers, auditors, engineers — at the <a href="{{airport}}">airport</a> or <a href="{{stations}}">station</a> and driving them to site;</li>
<li><strong>staff travel</strong> to meetings in <a href="{{brussels}}">Brussels</a>, <a href="{{mons}}">Mons</a> or <a href="{{valenciennes}}">Valenciennes</a>;</li>
<li><strong>trade fairs and seminars</strong>, with a shared outward and return journey for the team;</li>
<li><strong>internal events</strong> such as staff dinners and openings — see also <a href="{{events}}">event transport</a>.</li>
</ul>`,
        },
        {
          h2: 'Straightforward for whoever makes the booking',
          html: `<p>Whether you are a travel coordinator abroad or an office manager in Dour, the process is deliberately simple:</p>
<ul>
<li>one <strong>email request</strong> with passenger names, times and addresses;</li>
<li>a <strong>written reply</strong> setting out the journey and the price, which you can have approved internally;</li>
<li>a <strong>confirmation</strong> you can forward as it stands to the traveller.</li>
</ul>
<p>For an arriving visitor, include the flight or train number and a mobile number. If you have invoicing requirements — a purchase order, an internal reference, specific wording — say so in your first message. Requests sent to our English address are answered in English.</p>`,
        },
        {
          h2: 'One-off or recurring',
          html: `<p>Some companies write to us once a year; others have visitors every month. Either way, each journey is requested and confirmed in writing. If your needs are recurring, describe them in your first email and we will look at how best to handle them.</p>
<p>Self-employed professionals can of course use the service in the same way — see <a href="{{chauffeur}}">private chauffeur in Dour</a>.</p>`,
        },
      ],
      faq: [
        ['Can we get an invoice?', 'Include your invoicing details and any internal references in your request; the arrangements are confirmed with the quote.'],
        ['Can you meet an overseas visitor at the airport?', 'Yes. Send us their name, flight number and the address they need to reach. The airport transfers page lists the details we need.'],
        ['Can several journeys be booked in one request?', 'Yes. Simply list them, giving the date, time, addresses and number of passengers for each.'],
      ],
      related: ['airport', 'brussels', 'valenciennes'],
    },

    /* ------------------------------------------------------------ */
    hainaut: {
      slug: 'private-chauffeur-hainaut',
      nav: 'Area served',
      card: 'Dour and its villages, the Borinage and the Hauts-Pays: where we pick up.',
      service: 'Private chauffeur in Hainaut',
      title: 'Private Chauffeur in Hainaut – Dour, Borinage & Hauts-Pays',
      desc: 'Private chauffeur service in western Hainaut, Belgium: Dour, Élouges, Wihéries, Blaugies and neighbouring towns in the Borinage and Hauts-Pays.',
      eyebrow: 'Hainaut · Wallonia · Belgium',
      h1: 'Private chauffeur in Hainaut: the area around Dour',
      lead: 'AutoCar Dour is rooted in Dour, at the western end of Hainaut province, between the Borinage, the Hauts-Pays and the French border.',
      sections: [
        {
          h2: 'Where exactly is Dour?',
          html: `<p>Hainaut is one of the five provinces of Wallonia, the French-speaking southern half of Belgium. It stretches from Tournai in the west to Charleroi in the east, with Mons as its capital. Dour lies south-west of Mons, a few kilometres from France.</p>
<p>The municipality (postcode 7370) is made up of four former communes, which form the core of our pick-up area:</p>
<ul>
<li><strong>Dour</strong> — the centre, with shops, schools and services, below the Saint-Antoine slag heap;</li>
<li><strong>Élouges</strong> — to the north, near the roads to Mons and the <a href="{{festival}}">festival</a> grounds;</li>
<li><strong>Wihéries</strong> — to the west, facing Quiévrain and France;</li>
<li><strong>Blaugies</strong> — to the south, the most rural of the four, on the edge of the Hauts-Pays Natural Park.</li>
</ul>
<p>Read more about these places in our <a href="{{guide}}">guide to Dour</a>.</p>`,
        },
        {
          h2: 'Neighbouring towns and villages',
          html: `<p>Dour sits where two very different landscapes meet, and requests naturally come from both.</p>
<h3>The Borinage</h3>
<p>To the north and east lies the former coalfield: Boussu and Hornu — home to the UNESCO-listed Grand-Hornu site — Colfontaine, Saint-Ghislain with its station, and Frameries. It is a densely built area, well connected to Mons.</p>
<h3>The Hauts-Pays and the border</h3>
<p>To the south and west, hedged farmland and small villages: Honnelles, Quiévrain, Hensies. Distances are short here, but public transport is sparse, particularly in the evening and at weekends.</p>
<p>If you are staying in or travelling to one of these places, your request is treated just like one for Dour. Simply give us the full address.</p>`,
        },
        {
          h2: 'Where can you go?',
          lead: 'Pick-ups are local; destinations reach well beyond Hainaut.',
          cards: ['mons', 'brussels', 'valenciennes', 'airport', 'stations'],
        },
        {
          h2: 'A local service, on request',
          html: `<p>We do not claim to cover the whole province. What we know is its western end — the streets, the short cuts, the motorway junctions — and that local knowledge is what makes a realistic pick-up time possible. For a journey starting somewhere else, write to us and we will tell you frankly whether we can help.</p>`,
        },
      ],
      faq: [
        ['My town is not listed — can I still ask?', 'Yes. The places mentioned are those closest to Dour, but the list is not exhaustive. Send us the address and we will tell you whether it is feasible.'],
        ['Do you pick up in Mons itself?', 'Mons is first and foremost a frequent destination from Dour. For a journey starting in Mons, send your request and it will be considered subject to availability.'],
        ['Do you travel into France?', 'Yes, particularly to Valenciennes and the Nord department. See the Dour – Valenciennes page.'],
      ],
      related: ['chauffeur', 'guide', 'mons'],
    },

    /* ------------------------------------------------------------ */
    guide: {
      slug: 'visit-dour',
      nav: 'Guide to Dour',
      card: 'Slag heaps turned green, a railway greenway, a natural park and a village brewery: what to see.',
      title: 'Visiting Dour, Belgium: What to See and How to Get Around',
      desc: 'A visitor’s guide to Dour in Hainaut: the Saint-Antoine slag heap, Hauts-Pays greenway and natural park, Blaugies brewery, mining heritage and getting there.',
      eyebrow: 'Local guide',
      h1: 'Visiting Dour and the Hauts-Pays',
      lead: 'Known across Europe for its festival, Dour is also a place of wooded slag heaps, quiet lanes and villages on the edge of a natural park.',
      sections: [
        {
          h2: 'Dour in brief',
          html: `<p>Dour is a French-speaking municipality in Wallonia, in the province of Hainaut, right against the French border. It has around 16,600 inhabitants and covers a little over 33 km², spread across four localities: Dour, Élouges, Wihéries and Blaugies.</p>
<p>Its story is that of the Borinage coalfield. For more than a century, coal shaped the landscape, the neighbourhoods and local life. The pits have closed, but they left behind slag heaps, disused railway lines and rows of miners’ houses that give the town its character today — and some of its best walks.</p>`,
        },
        {
          h2: 'The Saint-Antoine slag heap and the Belvédère',
          html: `<p>A <em>terril</em> is a hill made of the waste rock brought up from a coal mine. The Terril Saint-Antoine rises above the centre of Dour and, like many in the region, has been reclaimed by trees and wildlife. The Belvédère site beside it is a popular spot for walking and outdoor sport, with open views over the Borinage.</p>
<p>It is a good place to get your bearings: the town at the foot of the hill, the plain towards Élouges, the wooded hills to the south.</p>`,
        },
        {
          h2: 'The Hauts-Pays greenway (RAVeL)',
          html: `<p>RAVeL is Wallonia’s network of traffic-free paths, many of them laid on old railway lines. The RAVeL des Hauts-Pays leaves Dour heading south and runs through open country towards the Honnelles. Being a former railway, it has gentle gradients, which makes it suitable for families on foot or by bike.</p>
<p>Several waymarked loops branch off it towards villages, woods and small valleys.</p>`,
        },
        {
          h2: 'The Hauts-Pays Natural Park',
          html: `<p>Dour is one of the gateways to the Parc naturel des Hauts-Pays, which extends south of the town to the border. The scenery here surprises visitors who associate the area only with industry: hedged meadows, streams, woodland, and farmhouses in brick and stone.</p>
<p>The village of <strong>Blaugies</strong> offers a first taste. Beer lovers will know the name from the Brasserie de Blaugies, a small family-run farmhouse brewery whose saisons are exported far beyond Belgium.</p>`,
        },
        {
          h2: 'Dour Festival',
          html: `<p>Each summer the Plaine de la Machine à Feu, between Dour and Élouges, hosts one of the country’s largest music festivals, and for a few days the local population multiplies. If you are coming, our <a href="{{festival}}">Dour Festival transport</a> page brings the practical advice together.</p>`,
        },
        {
          h2: 'Getting to Dour and getting around',
          html: `<p>Dour is close to the motorway linking Mons with Valenciennes, which puts Mons, Brussels and northern France within easy driving distance. There is, however, no passenger railway station: trains stop at Saint-Ghislain or Mons, and the rest of the journey is by bus or car.</p>
<p>To reach Dour from a <a href="{{stations}}">station</a> or an <a href="{{airport}}">airport</a>, or to move between the villages and sights without a vehicle, you can book a <a href="{{chauffeur}}">private chauffeur</a>. The <a href="{{hainaut}}">area served</a> page shows which places are covered.</p>`,
        },
      ],
      related: ['festival', 'hainaut', 'airport'],
    },

    /* ------------------------------------------------------------ */
    contact: {
      slug: 'contact',
      nav: 'Contact',
      card: 'Send your quote request by form or by email.',
      title: 'Contact & Quotes – AutoCar Dour, Belgium',
      desc: 'Contact AutoCar Dour for a private transport quote to or from Dour, Belgium: online form or email info@autocardour.com.',
      eyebrow: 'Quotes by email',
      h1: 'Contact us and request a quote',
      lead: 'All requests are handled in writing. Use the form below or email us directly.',
      sections: [
        {
          h2: 'How to reach us',
          html: `<p>For the time being, AutoCar Dour answers requests <strong>by email only</strong>: <a href="mailto:info@autocardour.com">info@autocardour.com</a>. The form on this page sends your request to the same address.</p>
<p>To get a useful answer first time, give us the date, the time, the pick-up and drop-off addresses and the number of passengers. For an <a href="{{airport}}">airport transfer</a>, add your flight number.</p>
<p>Vous préférez le français ? Rendez-vous sur <a href="https://autocardour.be/contact/" hreflang="fr-BE" lang="fr">autocardour.be</a>.</p>`,
        },
      ],
    },

    /* ------------------------------------------------------------ */
    thanks: {
      slug: 'thank-you',
      nav: 'Thank you',
      noindex: true,
      plain: true,
      title: 'Request Sent – AutoCar Dour',
      desc: 'Your quote request has been sent to AutoCar Dour.',
      eyebrow: 'Request sent',
      h1: 'Thank you — your request is on its way',
      lead: 'We will reply by email. If you need to add anything, write to <a href="mailto:info@autocardour.com">info@autocardour.com</a>. <a href="{{home}}">Back to the home page</a>.',
    },

    /* ------------------------------------------------------------ */
    privacy: {
      slug: 'privacy-policy',
      nav: 'Privacy',
      plain: true,
      title: 'Privacy Policy – AutoCar Dour',
      desc: 'What data does autocardour.com collect, why, and how can you exercise your rights? The AutoCar Dour privacy policy.',
      eyebrow: 'Your data',
      h1: 'Privacy policy',
      lead: 'This website collects only what is needed to answer your quote requests. It uses no advertising cookies and no tracking tools.',
      sections: [
        {
          h2: 'Data we collect',
          html: `<p>When you submit the quote form or send us an email, we receive the information you choose to give us: name, email address, phone number if provided, and journey details (date, addresses, number of passengers, message).</p>
<p>This information is used solely to answer your request and, where applicable, to organise the journey. It is not sold or used for advertising.</p>`,
        },
        {
          h2: 'Hosting and third-party services',
          html: `<p>The website is hosted by Netlify, which also processes form submissions. Like any host, Netlify records technical connection data, including IP addresses.</p>
<p>Some photographs are loaded from Unsplash’s servers, in which case your browser sends them your IP address. The site sets no analytics or advertising cookies.</p>`,
        },
        {
          h2: 'Your rights',
          html: `<p>Under the General Data Protection Regulation (GDPR), you may ask to access, correct or delete your data by writing to <a href="mailto:info@autocardour.com">info@autocardour.com</a>.</p>
<p>If you believe your rights have not been respected, you may lodge a complaint with the Belgian Data Protection Authority.</p>`,
        },
      ],
    },
  },
};
