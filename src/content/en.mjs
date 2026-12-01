/**
 * English content (en) — autocardour.com
 * In body text, {{key}} is replaced with the URL of the matching page.
 * Do not state anything here about the company that has not been confirmed
 * (address, prices, fleet, licences, opening hours, customer reviews).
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
    callUs: 'Bookings and quotes by phone',
    footerAbout: 'Coach hire with driver and group transport from Dour, Blaugies, Wihéries and Élouges in Hainaut, Belgium.',
  },

  nav: ['coach', 'groups', 'schools', 'airport', 'festival', 'contact'],

  footer: [
    ['Coach hire', ['coach', 'groups', 'schools', 'business', 'events', 'festival']],
    ['Transfers', ['airport', 'stations', 'mons', 'brussels', 'valenciennes', 'chauffeur']],
    ['Dour', ['hainaut', 'guide', 'contact', 'privacy']],
  ],

  form: {
    name: 'quote',
    title: 'Request your quote',
    intro: 'Tell us about your journey: date, pick-up point, destination and number of passengers. We will reply by email with a proposal that fits.',
    mailLabel: 'Prefer to call or write to us?',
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
      title: 'Coach Hire with Driver in Dour, Belgium – AutoCar Dour',
      desc: 'Coach hire with driver in Dour and Hainaut, Belgium: group tours, school trips, airport transfers for groups, festivals and corporate travel. Quotes by email.',
      eyebrow: 'Dour · Hainaut · Belgium',
      h1: 'Coach hire with driver in Dour, Belgium',
      lead: 'A tour group arriving in Belgium, a school visiting the Western Front, a team heading to a tournament or wedding guests who need getting home: AutoCar Dour moves your group, driver included, quoted individually.',
      img: 'coach',
      imgAlt: 'Coach on a country road in Hainaut, with a village and a wooded slag heap on the horizon',
      sections: [
        {
          h2: 'Group transport from the edge of Wallonia',
          html: `<p>Dour sits in the far west of Hainaut, in French-speaking Wallonia, right on the French border. It is well placed between Brussels, Lille and Charleroi — yet it has no passenger railway station, and moving a group here means road transport.</p>
<p>That is what we do. AutoCar Dour provides <a href="{{coach}}">coach hire with a professional driver</a> for groups starting in Dour and the surrounding area, or arriving from abroad and needing transport on the ground. Schools, sports clubs, associations, companies, tour organisers and wedding parties all use the same approach: you tell us the plan, and we come back with a clear proposal before you commit to anything.</p>
<p>Every request is handled individually. There is no automated price list: your quote reflects the group size, the distance, how long you need the coach and driver, and the times involved.</p>`,
        },
        {
          h2: 'What do groups hire a coach for?',
          lead: 'The requests we see most often.',
          cards: ['coach', 'groups', 'schools', 'airport', 'festival', 'business'],
        },
        {
          h2: 'How booking works',
          steps: [
            ['Describe your trip', 'Use the <a href="{{contact}}">quote form</a> or email us with the date, times, pick-up point, destination, number of passengers and the plan for the day.'],
            ['Receive a proposal', 'We reply by email with the details of the journey and its price. You are free to accept, adjust or decline.'],
            ['Get your confirmation', 'Once you accept, the pick-up time and place are confirmed in writing.'],
          ],
        },
        {
          h2: 'Dour, its villages and beyond',
          html: `<p>Our home area is the municipality of Dour (postcode 7370), which includes the villages of Blaugies, Wihéries and Élouges, together with the neighbouring towns of the Borinage and the Hauts-Pays. Destinations reach much further: <a href="{{mons}}">Mons</a>, <a href="{{brussels}}">Brussels</a>, the Belgian coast, theme parks and, just across the border, <a href="{{valenciennes}}">Valenciennes</a> and Lille.</p>
<p>To see which places we cover, visit <a href="{{hainaut}}">coach hire in Hainaut</a>. New to the area? Our <a href="{{guide}}">guide to Dour</a> introduces the slag heaps, greenways and countryside that surround the town.</p>`,
        },
        {
          h2: 'Only a few passengers?',
          html: `<p>Not every journey needs a coach. For one traveller or a small family heading to a station, an airport or an appointment, see our <a href="{{chauffeur}}">private chauffeur service in Dour</a>.</p>`,
        },
      ],
      faq: [
        ['How do I hire a coach with AutoCar Dour?', 'Send your request through the <a href="{{contact}}">quote form</a> or by email to info@autocardour.com. Include the date, times, pick-up point, destination and number of passengers, and you will receive a proposal by email.'],
        ['How much does coach hire with a driver cost?', 'We do not publish a fixed price list. The quote depends on group size, distance, how long the coach and driver are needed, and the times involved. You are told the price before anything is confirmed.'],
        ['How many people can travel?', 'Tell us the exact number of passengers, including group leaders, and the proposal will be based on the size of your group.'],
        ['Can I write to you in English?', 'Yes. Requests sent to info@autocardour.com are answered in English. French speakers can use our French website, autocardour.be.'],
      ],
    },

    /* ------------------------------------------------------------ */
    coach: {
      slug: 'coach-hire-with-driver',
      nav: 'Coach hire',
      card: 'Transfers, returns or the coach and driver for the whole day: how it works and what goes into the price.',
      service: 'Coach hire with driver',
      title: 'Coach Hire with Driver in Belgium – How It Works & Pricing',
      desc: 'How coach hire with a driver works in Belgium: transfer, return or full-day hire, what drives the price, EU driving-hour rules and how to request a quote.',
      eyebrow: 'Coach + professional driver',
      h1: 'Coach hire with driver: how it works',
      lead: 'You book the vehicle and its professional driver for your group. Here is what the hire includes, what determines the price and how to put together a quote request that gets a precise answer first time.',
      img: 'volvo',
      imgAlt: 'Modern Volvo coach with driver on a Brussels avenue, with the Grand-Place and the Atomium in the background',
      sections: [
        {
          h2: 'What the hire includes',
          html: `<p>Hiring a coach with a driver means booking both the vehicle and the professional who drives it. Route-finding, parking and compliance with rest periods are the driver’s job; yours is to set the programme and have the group ready on time.</p>
<p>Depending on your trip, there are several ways to book:</p>
<ul>
<li><strong>a one-way transfer</strong> from A to B — for example from an <a href="{{airport}}">airport</a> to your hotel near Dour;</li>
<li><strong>a return</strong>: drop-off in the morning, pick-up in the evening, with the coach leaving in between;</li>
<li><strong>full-day hire</strong>: the coach and driver stay with the group and handle every move between stops;</li>
<li><strong>a multi-day tour</strong>, looked at case by case.</li>
</ul>`,
        },
        {
          h2: 'What goes into the price',
          html: `<p>There is no single “price per kilometre”. A coach quote combines several elements:</p>
<ul>
<li><strong>total distance</strong>, including the empty positioning legs before and after the job;</li>
<li><strong>how long you need the coach</strong>: a drop-off and later pick-up is not the same as a full day with the driver on hand;</li>
<li><strong>timing</strong>: very early departures and late-night returns affect the planning;</li>
<li><strong>number of days</strong> and, for tours, the driver’s accommodation and meals;</li>
<li><strong>route-related costs</strong> such as tolls or paid parking, where they apply.</li>
</ul>
<p>Everything is set out in the quote you receive by email, so you know the price before you confirm.</p>`,
        },
        {
          h2: 'Driving hours: plan for them from the start',
          html: `<p>Coach drivers in Europe are bound by EU rules on driving time and rest. In short: after four and a half hours at the wheel, a 45-minute break is compulsory; daily driving is normally capped at nine hours; and a daily rest period must be taken between working days.</p>
<p>In practice this matters most for long days. A distant excursion out and back on the same day may need extra breaks, a second driver or an overnight stop. Send us your full programme with your request and we will tell you whether it works as planned or what needs adjusting. Tour operators used to UK rules should note that the EU regulations apply here.</p>`,
        },
        {
          h2: 'Putting together your request',
          html: `<ul>
<li>the <strong>date</strong> and <strong>times</strong>: departure, arrival, return;</li>
<li>the <strong>pick-up address</strong> — or each pick-up point;</li>
<li>the <strong>destination</strong> and any stops on the way;</li>
<li>the <strong>number of passengers</strong>, including leaders;</li>
<li>any <strong>special requirements</strong>: bulky luggage, equipment, passengers with reduced mobility.</li>
</ul>
<p>Planning for a school? See <a href="{{schools}}">school trips by coach</a>. For a club, society or tour group, see <a href="{{groups}}">group tours and day trips</a>.</p>`,
        },
      ],
      faq: [
        ['Can I hire a coach without a driver?', 'Our service is hire with a driver: the vehicle is always driven by a professional driver.'],
        ['Can the driver stay with the group all day?', 'Yes, that is what full-day hire is for. Describe the day’s programme so that the quote reflects it, including the driver’s rest breaks.'],
        ['Do you run multi-day tours?', 'These requests are considered case by case. The driver’s accommodation and meals are among the items set out in the quote.'],
        ['How far ahead should we book a coach?', 'As early as possible — especially for Saturdays, May and June, which are busy with school and club trips, and the week of Dour Festival in July.'],
      ],
      related: ['groups', 'schools', 'hainaut'],
    },

    /* ------------------------------------------------------------ */
    groups: {
      slug: 'group-tours-coach-belgium',
      nav: 'Group tours',
      card: 'Tour groups, clubs and societies: a coach and driver for day trips across Belgium and northern France.',
      service: 'Group tours and day trips by coach from Dour',
      title: 'Group Day Trips by Coach from Dour – Belgium & Northern France',
      desc: 'Coach and driver for group day trips from Dour, Belgium: tour groups, sports clubs, societies. Ideas for destinations in Hainaut, Belgium and northern France.',
      eyebrow: 'Tour groups · clubs · societies',
      h1: 'Group tours and day trips by coach',
      lead: 'A tour group based near Mons for a few days, a sports club over for a tournament, a society on its annual outing: everyone travels together, and nobody has to drive on the right-hand side of the road.',
      img: 'coach',
      imgAlt: 'Coach on a country road in Hainaut, with a village and a wooded slag heap on the horizon',
      sections: [
        {
          h2: 'Who books a coach with us?',
          html: `<ul>
<li><strong>Tour organisers and travel groups</strong> staying in the Mons area who need ground transport for excursions;</li>
<li><strong>sports clubs</strong> travelling to matches, tournaments and training camps;</li>
<li><strong>societies, associations and alumni groups</strong> on cultural visits or reunions;</li>
<li><strong>groups of older travellers</strong>, for whom comfort and no changes matter most;</li>
<li><strong>families and wedding parties</strong> bringing guests together — see also <a href="{{events}}">event transport</a>.</li>
</ul>`,
        },
        {
          h2: 'Day-trip ideas from Dour',
          html: `<p>From the western end of Hainaut, a great deal is within reach in a day. A few examples:</p>
<h3>In Hainaut</h3>
<p>Pairi Daiza, the large zoological park at Brugelette; the Grand-Hornu and Bois-du-Luc mining sites, both UNESCO World Heritage; the historic centre of <a href="{{mons}}">Mons</a>; and PASS, the science park at Frameries.</p>
<h3>Elsewhere in Belgium</h3>
<p><a href="{{brussels}}">Brussels</a> and its museums, Bruges and Ghent, the Belgian coast, the Ardennes — and the First World War sites around Ypres (Ieper), where the Last Post is sounded at the Menin Gate every evening.</p>
<h3>Northern France</h3>
<p><a href="{{valenciennes}}">Valenciennes</a>, Lille and its Christmas market, the Vimy and Somme battlefields, or the Opal Coast for groups happy to start early.</p>
<p>For the longest trips, factor in the driver’s hours, explained on the <a href="{{coach}}">coach hire with driver</a> page.</p>`,
        },
        {
          h2: 'Making the day run smoothly',
          html: `<ul>
<li><strong>One pick-up point or several?</strong> A single meeting point keeps things simple. If your group is spread across several hotels, list them in your request.</li>
<li><strong>A realistic timetable</strong> with time for boarding, breaks and a margin for the return.</li>
<li><strong>Final numbers</strong> confirmed a few days before the trip.</li>
<li><strong>A group leader</strong> reachable on the day, as the driver’s point of contact.</li>
</ul>
<p>Travelling with a school? <a href="{{schools}}">School trips by coach</a> covers the specific points.</p>`,
        },
      ],
      faq: [
        ['Can the coach collect from several hotels?', 'Yes. List the pick-up points and how many people are at each, and the route and departure time will be planned accordingly.'],
        ['Does the driver wait while we visit?', 'Depending on the type of hire, the coach can stay with the group or return at an agreed time. Include the day’s programme in your request.'],
        ['Are you partners of the parks and sites mentioned?', 'No — they are only examples. Entrance tickets and on-site bookings remain the organiser’s responsibility.'],
      ],
      related: ['coach', 'schools', 'airport'],
    },

    /* ------------------------------------------------------------ */
    schools: {
      slug: 'school-trips-coach-belgium',
      nav: 'School trips',
      card: 'Western Front visits, Brussels study trips and exchanges: local coach transport for school groups.',
      service: 'School trip coach transport in Belgium',
      title: 'School Trip Coach Hire in Belgium – Mons, Ypres, Brussels',
      desc: 'Coach and driver for school groups in Belgium: First World War trips around Mons and Ypres, Brussels study visits, exchanges. Airport and Eurostar pick-ups.',
      eyebrow: 'Schools · teachers · group leaders',
      h1: 'School trips by coach in Belgium',
      lead: 'Bringing pupils to Belgium by Eurostar or by air? You will still need a coach once you arrive. We provide local coach transport with a driver for school groups visiting Mons, the Western Front, Brussels and beyond.',
      sections: [
        {
          h2: 'Mons and the First World War',
          html: `<p>Mons holds a particular place in British history. On 23 August 1914 the British Expeditionary Force fought its first major battle of the war here, and on the morning of 11 November 1918, only hours before the Armistice, Canadian troops liberated the city.</p>
<p>Just east of Mons, the <strong>St Symphorien Military Cemetery</strong> brings both chapters together: British and German soldiers lie side by side, including graves believed to be those of the first and last British soldiers killed in action. For history teachers it is a powerful starting point — and it is a short drive from Dour.</p>
<p>From the area, the battlefields further afield are also within reach for a day: Ypres (Ieper) and the Menin Gate, or Vimy and the Somme in northern France, with the driving-hour rules factored in.</p>`,
        },
        {
          h2: 'Other study visits',
          html: `<ul>
<li><strong>Industrial heritage</strong>: the Grand-Hornu and Bois-du-Luc, two of Wallonia’s four UNESCO-listed mining sites;</li>
<li><strong>science</strong>: PASS at Frameries, a park devoted to science and technology;</li>
<li><strong>politics and citizenship</strong>: <a href="{{brussels}}">Brussels</a> and the European institutions;</li>
<li><strong>languages</strong>: a French-speaking region, ideal for immersion days and exchanges;</li>
<li><strong>outdoors</strong>: the Hauts-Pays Natural Park, introduced in our <a href="{{guide}}">guide to Dour</a>.</li>
</ul>`,
        },
        {
          h2: 'Getting your group here',
          html: `<p>Groups travelling from the UK by Eurostar usually arrive at <a href="{{stations}}">Brussels-Midi or Lille-Europe</a>; those flying tend to land at Brussels or Charleroi — see <a href="{{airport}}">airport transfers</a>. We can meet the group on arrival, run the excursions during the stay and take everyone back for departure.</p>
<p>For the quote, please send:</p>
<ul>
<li>the number of pupils and staff;</li>
<li>arrival and departure details (train or flight numbers and times);</li>
<li>where you are staying;</li>
<li>a draft itinerary for each day;</li>
<li>any accessibility needs.</li>
</ul>
<p>Seat belts must be worn on board wherever they are fitted, so a reminder to pupils before departure is always worthwhile. The general rules of hire — options, pricing, driving hours — are on the <a href="{{coach}}">coach hire with driver</a> page.</p>`,
        },
      ],
      faq: [
        ['Can you meet our group from the Eurostar?', 'Yes. Send us the train number, arrival time and station, together with your accommodation address. The meeting point is confirmed with the quote.'],
        ['Can the same coach and driver stay with us for the whole trip?', 'Multi-day programmes are considered case by case. Send the full itinerary so that driving hours, rest periods and the driver’s accommodation can be planned.'],
        ['Can the quote be addressed to the school?', 'Yes. Include the school’s invoicing details and any reference numbers it requires in your request.'],
      ],
      related: ['coach', 'groups', 'mons'],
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
          html: `<p>We collect from central Dour and from each of its villages: <strong>Élouges</strong>, near the festival grounds; <strong>Wihéries</strong>, towards Quiévrain and the border; and <strong>Blaugies</strong>, on the edge of the Hauts-Pays Natural Park. Neighbouring towns are listed on the <a href="{{hainaut}}">area served</a> page.</p>
<p>Travelling as a larger party? <a href="{{coach}}">Coach hire with a driver</a> is usually the better fit. Booking for a company? See <a href="{{business}}">corporate transport</a>.</p>`,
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
      card: 'Charleroi, Brussels Airport or Lille: the whole group and its luggage, straight from the terminal.',
      service: 'Group airport transfers by coach to and from Dour',
      title: 'Group Airport Transfers by Coach – Charleroi, Brussels, Lille',
      desc: 'Coach transfers for groups between Dour and Brussels South Charleroi, Brussels Airport (Zaventem) or Lille. Whole group and luggage together, quoted by email.',
      eyebrow: 'Charleroi · Brussels · Lille',
      h1: 'Airport transfers to and from Dour',
      lead: 'No airport has a direct public transport link to Dour. A pre-booked coach takes your whole group — tour party, team, wedding guests or school — from the arrivals hall to the door, or back in time for the flight.',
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
          h2: 'Groups, festival-goers and business visitors',
          html: `<p>For a group, one coach avoids splitting people across several cars and coordinating separate arrivals: everyone meets at one point in the terminal and travels together. In July, many groups fly in for Dour Festival with tents and rucksacks — our <a href="{{festival}}">Dour Festival transport</a> page has advice for that week. Companies welcoming delegations will find the practical details under <a href="{{business}}">corporate transport</a>.</p>
<p>Travelling alone or as a couple? A <a href="{{chauffeur}}">private chauffeur</a> is the better fit.</p>`,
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
      card: 'Weddings, celebrations, concerts and nights out: your guests travel together by coach, there and back.',
      service: 'Coach transport for events in the Dour area',
      title: 'Wedding & Event Coach Hire in Dour – Guest Transport',
      desc: 'Wedding, family celebration, concert or company evening near Dour? A coach with driver takes your guests there and back. Individual quotes by email.',
      eyebrow: 'Weddings · celebrations · concerts',
      h1: 'Event transport in Dour and the surrounding area',
      lead: 'Nobody should have to choose between enjoying the evening and driving home. Sort out the journeys beforehand and leave the car behind.',
      img: 'event',
      imgAlt: 'Audience gathered at an indoor event',
      sections: [
        {
          h2: 'What kind of events?',
          html: `<h3>Weddings and family occasions</h3>
<p>A Belgian wedding day typically moves between several places: the civil ceremony at the town hall, sometimes a religious ceremony, photographs, then the reception venue. A coach keeps the guests together between venues — and, above all, gets everyone home at the end of the night with nobody behind the wheel. It can also shuttle guests from abroad between their hotels and the venue. Christenings, communions and milestone birthdays raise the same questions on a smaller scale.</p>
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
      card: 'Festival groups: getting to the site from the airport, a station or your accommodation — and back again.',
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
<li><strong>you are travelling as a group</strong> — friends, a club, an organised trip — and would rather share one direct coach than queue for shuttles.</li>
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
      card: 'Teams, seminars, trade fairs and delegations: your company’s group travel by coach.',
      service: 'Corporate coach hire with driver in Dour',
      title: 'Corporate Coach Hire in Dour & the Borinage – Group Travel',
      desc: 'Coach hire with driver for companies in Dour and the Borinage: trade fairs, seminars, team days, staff shuttles and visiting delegations. Quotes by email.',
      eyebrow: 'Companies · institutions · organisers',
      h1: 'Corporate coach hire in Dour',
      lead: 'A team heading to a trade fair, an off-site seminar, a delegation arriving at the airport: your people travel together, and you concentrate on the meeting.',
      img: 'interior',
      imgAlt: 'Well-kept car interior',
      sections: [
        {
          h2: 'Visiting a company in the Dour area',
          html: `<p>Businesses in Dour, Élouges and the industrial estates of the Borinage regularly host people who do not know the region and have no vehicle here. If that is you, the practical picture is simple: the nearest airports are Charleroi, Brussels and Lille; the nearest mainline stations are Mons and Saint-Ghislain; and from any of them, the last leg to the site is by road.</p>
<p>The requests we see most often are:</p>
<ul>
<li><strong>trade fairs and seminars</strong>, with a shared outward and return journey for the whole team — to <a href="{{brussels}}">Brussels</a>, Lille or <a href="{{valenciennes}}">Valenciennes</a>, for instance;</li>
<li><strong>team days and company outings</strong>, with the coach on hand all day;</li>
<li><strong>staff shuttles</strong> during a site move, a construction project or a parking shortage;</li>
<li><strong>visiting delegations</strong> — clients, suppliers, auditors — met at the <a href="{{airport}}">airport</a> or <a href="{{stations}}">station</a> and driven to site;</li>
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
<p>For a single visitor or a two-person meeting, a <a href="{{chauffeur}}">private chauffeur</a> is often enough. The hire options and what goes into a coach price are explained under <a href="{{coach}}">coach hire with driver</a>.</p>`,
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
      slug: 'coach-hire-hainaut',
      nav: 'Area served',
      card: 'Dour and its villages, the Borinage and the Hauts-Pays: where we pick up.',
      service: 'Coach hire with driver in Hainaut',
      title: 'Coach Hire in Hainaut, Belgium – Dour, Borinage & Hauts-Pays',
      desc: 'Coach hire with driver in western Hainaut, Belgium: Dour, Élouges, Wihéries, Blaugies and neighbouring towns in the Borinage and the Hauts-Pays.',
      eyebrow: 'Hainaut · Wallonia · Belgium',
      h1: 'Coach hire in Hainaut: the area around Dour',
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
          cards: ['groups', 'schools', 'airport', 'mons', 'brussels', 'valenciennes'],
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
      related: ['coach', 'groups', 'guide'],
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
<p>To reach Dour from a <a href="{{stations}}">station</a> or an <a href="{{airport}}">airport</a>, or to move between the villages and sights without a vehicle, you can book a <a href="{{chauffeur}}">private chauffeur</a> or, for a group, <a href="{{coach}}">a coach with driver</a>. The <a href="{{hainaut}}">area served</a> page shows which places are covered.</p>`,
        },
      ],
      related: ['festival', 'hainaut', 'airport'],
    },

    /* ------------------------------------------------------------ */
    contact: {
      slug: 'contact',
      nav: 'Contact',
      card: 'Call us, or send your quote request by form or by email.',
      title: 'Contact & Quotes – AutoCar Dour, Belgium',
      desc: 'Contact AutoCar Dour for a coach hire quote to or from Dour, Belgium: phone +32 480 217 008, online form or email info@autocardour.com.',
      eyebrow: 'Phone, form or email',
      h1: 'Contact us and request a quote',
      lead: 'Call us on <a href="tel:+32480217008">+32 480 217 008</a>, use the form below or email us directly.',
      sections: [
        {
          h2: 'How to reach us',
          html: `<p>By phone: <a href="tel:+32480217008"><strong>+32 480 217 008</strong></a> (within Belgium: 0480 217 008). By email: <a href="mailto:info@autocardour.com">info@autocardour.com</a>. The form on this page sends your request to the same email address, and your quote is always confirmed in writing.</p>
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
<p>Some images are loaded from Unsplash’s and Cloudinary’s servers, in which case your browser sends them your IP address. The site sets no analytics or advertising cookies.</p>`,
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
