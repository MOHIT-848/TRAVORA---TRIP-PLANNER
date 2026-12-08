/* =========================================================
   TRAVORA AI ASSISTANT
   Embedded hero conversation card -> full recommendation
   engine. Rule-based today; recommendation data is kept in
   a plain JSON-like structure (see DESTINATIONS + buildTripRequest)
   so the scoring function can be swapped for a real API call
   later without touching the UI code.
   ========================================================= */

(function(){

  /* ---------------- knowledge base ---------------- */
  const CITIES = ['Delhi','Mumbai','Bengaluru','Kolkata','Chennai','Chandigarh','Ludhiana','Ahmedabad','Jaipur','Pune','Hyderabad','Amritsar'];

  const DESTINATIONS = [
    {
      name:'Manali', img:'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800',
      moodTags:['Adventure','Nature','Peaceful','Relaxing'],
      destinationTypeTags:['Mountains','Snow','Hill Station'],
      companionTags:['Couple','Friends','Family'],
      baseCostPerDay:3500, bestTime:'Oct-Feb for snow, Mar-Jun for pleasant weather',
      highlightActivity:'mountain adventures and cozy mountainside cafes',
      eveningActivity:'Mall Road evening walk',
      distances:{Delhi:540,Chandigarh:310,Ludhiana:245,Jaipur:830,Mumbai:1670,Bengaluru:2350,Kolkata:1850,Chennai:2650,Ahmedabad:1300,Pune:1750,Hyderabad:2050,Amritsar:400},
      hotels:[
        {name:'Snow Peak Retreat', rating:4.3, price:2800, amenities:['WiFi','Mountain view','Breakfast'], bestValue:true},
        {name:'The Himalayan Village Homestay', rating:4.1, price:1400, amenities:['Home-cooked meals','Bonfire','WiFi']},
        {name:'Span Resort & Spa', rating:4.7, price:7200, amenities:['Spa','Pool','Riverside']}
      ],
      attractions:[
        {name:'Solang Valley', img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=500', desc:'Paragliding, zorbing and snow slopes framed by pine ridges.'},
        {name:'Rohtang Pass', img:'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=500', desc:'High-altitude mountain pass with sweeping valley views.'},
        {name:'Hidimba Temple', img:'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=500', desc:'A wooden cave temple set inside a quiet cedar forest.'},
        {name:'Old Manali', img:'https://images.unsplash.com/photo-1600100397608-f259aa969899?q=80&w=500', desc:'Cafe-lined lanes along the river, popular with backpackers.'},
        {name:'Jogini Falls', img:'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=500', desc:'An easy trek to a cool waterfall above Vashisht village.'},
        {name:'Vashisht Hot Springs', img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=500', desc:'Natural sulphur hot springs beside an old stone temple.'}
      ],
      packing:['Warm layers & thermals','Gloves & woolen cap','Trekking shoes','Power bank','Sunscreen (UV is strong at altitude)'],
      food:['Siddu','Trout fish fry','Chana Madra','Thukpa'],
      cafes:['Cafe 1947',"Johnson's Cafe",'Dylan\'s Toasted & Roasted'],
      shopping:['Mall Road handicrafts','Tibetan Market','Himachali shawls'],
      transportTip:'Local buses and taxis connect major spots; scooty rentals are popular in Old Manali.',
      safetyTip:'Carry warm layers even in summer evenings, and check road conditions before Rohtang/Atal Tunnel routes.'
    },
    {
      name:'Goa', img:'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800',
      moodTags:['Party','Relaxing','Romantic'],
      destinationTypeTags:['Beaches'],
      companionTags:['Friends','Couple','Solo'],
      baseCostPerDay:3000, bestTime:'Nov-Feb, cool and dry',
      highlightActivity:'beach parties and relaxed shoreline evenings',
      eveningActivity:'Sunset at Anjuna Beach',
      distances:{Delhi:1875,Mumbai:590,Bengaluru:560,Kolkata:2100,Chennai:920,Chandigarh:2150,Ludhiana:2080,Ahmedabad:1090,Jaipur:1370,Pune:450,Hyderabad:610,Amritsar:2200},
      hotels:[
        {name:'Casa Cottage Homestay', rating:4.2, price:2200, amenities:['WiFi','Breakfast','Bike rental'], bestValue:true},
        {name:'Zostel Goa', rating:4.0, price:900, amenities:['Dorms + private rooms','Pool','Cafe']},
        {name:'Taj Fort Aguada', rating:4.8, price:13500, amenities:['Beachfront','Spa','Pool']}
      ],
      attractions:[
        {name:'Baga & Anjuna Beach', img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=500', desc:'Classic beach strip with shacks, water sports and sunsets.'},
        {name:'Anjuna Flea Market', img:'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=500', desc:'Wednesday flea market with clothes, jewelry and street food.'},
        {name:'Fort Aguada', img:'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=500', desc:'17th-century Portuguese fort overlooking the Arabian Sea.'},
        {name:'Dudhsagar Falls', img:'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=500', desc:'A four-tiered waterfall deep inside the Western Ghats.'},
        {name:'Chapora Fort', img:'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=500', desc:'Hilltop fort ruins with a wide-angle coastal view.'},
        {name:'Palolem Beach', img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=500', desc:'A quieter, palm-fringed cove in South Goa.'}
      ],
      packing:['Swimwear','Sunscreen & sunglasses','Flip-flops','Light cotton clothes','Waterproof pouch for valuables'],
      food:['Goan fish curry','Bebinca','Pork vindaloo','Prawn balchao'],
      cafes:['Artjuna Cafe','Cafe Bodega','Black Sheep Bistro'],
      shopping:['Anjuna Flea Market','Mapusa Market','Saturday Night Market'],
      transportTip:'Rent a scooter for the most flexibility; buses connect North and South Goa.',
      safetyTip:'Swim only where flags mark it safe, and keep valuables secured on the beach.'
    },
    {
      name:'Munnar', img:'https://images.unsplash.com/photo-1600100397608-f259aa969899?q=80&w=800',
      moodTags:['Nature','Peaceful','Wellness','Relaxing'],
      destinationTypeTags:['Forest','Hill Station'],
      companionTags:['Couple','Family','Solo'],
      baseCostPerDay:3200, bestTime:'Sep-May, mild and green year-round',
      highlightActivity:'misty tea gardens and quiet nature trails',
      eveningActivity:'Sunset at a tea estate viewpoint',
      distances:{Delhi:2650,Mumbai:1370,Bengaluru:480,Kolkata:2400,Chennai:600,Chandigarh:2950,Ludhiana:2900,Ahmedabad:1900,Jaipur:2450,Pune:1150,Hyderabad:1250,Amritsar:3050},
      hotels:[
        {name:'Misty Hills Homestay', rating:4.4, price:2000, amenities:['Tea garden view','Breakfast','WiFi'], bestValue:true},
        {name:'Green Valley Cottages', rating:4.1, price:3200, amenities:['Fireplace','Nature trails']},
        {name:'Windermere Estate', rating:4.6, price:8500, amenities:['Plantation stay','Spa','Fine dining']}
      ],
      attractions:[
        {name:'Tea Museum', img:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=500', desc:"The story of Munnar's tea trade, with a working sample factory."},
        {name:'Eravikulam National Park', img:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=500', desc:'Rolling grasslands home to the endangered Nilgiri Tahr.'},
        {name:'Mattupetty Dam', img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=500', desc:'A scenic reservoir with boating against a hill backdrop.'},
        {name:'Top Station Viewpoint', img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=500', desc:'Panoramic views over the Western Ghats at sunrise.'},
        {name:'Attukad Waterfalls', img:'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=500', desc:'A three-stage cascade a short walk from the main road.'},
        {name:'Kolukkumalai Tea Estate', img:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=500', desc:"One of the world's highest tea plantations, best at dawn."}
      ],
      packing:['Light jacket for cool evenings','Comfortable walking shoes','Insect repellent','Compact raincoat','Camera'],
      food:['Kerala sadya','Appam with stew','Karimeen fry','Banana chips'],
      cafes:['Rapsy Restaurant','Sky Coffee','Green View Restaurant'],
      shopping:['Tea Museum shop','Spice plantations','Local handicrafts'],
      transportTip:'Auto-rickshaws and taxis are common; roads are winding, so book a driver for full-day tours.',
      safetyTip:'Roads can get foggy - avoid night driving in the monsoon season.'
    },
    {
      name:'Jaisalmer', img:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=800',
      moodTags:['Adventure','Explore culture'],
      destinationTypeTags:['Desert'],
      companionTags:['Friends','Family','Couple'],
      baseCostPerDay:3800, bestTime:'Oct-Mar, before the peak summer heat',
      highlightActivity:'desert safaris and royal Rajasthani culture',
      eveningActivity:'Camel safari at sunset with folk music',
      distances:{Delhi:780,Mumbai:1150,Bengaluru:1850,Kolkata:1950,Chennai:1900,Chandigarh:800,Ludhiana:700,Ahmedabad:620,Jaipur:570,Pune:1250,Hyderabad:1550,Amritsar:850},
      hotels:[
        {name:'Desert Haveli Homestay', rating:4.3, price:1800, amenities:['Rooftop','Cultural evenings','Breakfast'], bestValue:true},
        {name:'Golden Fort Guesthouse', rating:4.0, price:1200, amenities:['Fort-facing','WiFi','Breakfast']},
        {name:'Suryagarh Jaisalmer', rating:4.7, price:9500, amenities:['Pool','Fort view','Spa']}
      ],
      attractions:[
        {name:'Jaisalmer Fort', img:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=500', desc:'A living sandstone fort still home to shops and havelis.'},
        {name:'Sam Sand Dunes', img:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=500', desc:'Rolling desert dunes, best at sunset with a camel ride.'},
        {name:'Patwon Ki Haveli', img:'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=500', desc:'An intricately carved cluster of five merchant mansions.'},
        {name:'Gadisar Lake', img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=500', desc:'A calm rainwater lake ringed by small shrines and ghats.'},
        {name:'Bada Bagh', img:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=500', desc:'Royal cenotaphs set against open desert horizon.'},
        {name:'Desert National Park', img:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=500', desc:'Home to the endangered Great Indian Bustard and desert wildlife.'}
      ],
      packing:['Light, breathable cotton clothes','Sunglasses & scarf/turban','Sunscreen','Reusable water bottle','Closed shoes for dunes'],
      food:['Ker sangri','Dal baati churma','Gatte ki sabzi','Rajasthani thali'],
      cafes:["Desert Boy's Dhani view cafe",'8 July Cafe','Bhang Shop Cafe'],
      shopping:['Sadar Bazaar','Patwon Ki Haveli textile shops','Handicrafts & mirror-work'],
      transportTip:'Auto-rickshaws work for the city; camel or jeep safaris need a booked operator.',
      safetyTip:'Stay hydrated in desert heat and book safaris only through verified operators.'
    },
    {
      name:'Udaipur', img:'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=800',
      moodTags:['Romantic','Explore culture'],
      destinationTypeTags:['City'],
      companionTags:['Couple','Family'],
      baseCostPerDay:4200, bestTime:'Oct-Mar, pleasant lake-city weather',
      highlightActivity:'romantic lakes and royal heritage',
      eveningActivity:'Boat ride on Lake Pichola at sunset',
      distances:{Delhi:660,Mumbai:760,Bengaluru:1500,Kolkata:1700,Chennai:1650,Chandigarh:790,Ludhiana:720,Ahmedabad:260,Jaipur:400,Pune:900,Hyderabad:1300,Amritsar:840},
      hotels:[
        {name:'Kumbha Palace Homestay', rating:4.2, price:1900, amenities:['Lake view','Breakfast','WiFi'], bestValue:true},
        {name:'Trident Udaipur', rating:4.6, price:8200, amenities:['Lakefront','Pool','Spa']},
        {name:'Taj Lake Palace', rating:4.9, price:32000, amenities:['Iconic lake palace','Butler service']}
      ],
      attractions:[
        {name:'City Palace', img:'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=500', desc:'A sprawling palace complex overlooking Lake Pichola.'},
        {name:'Lake Pichola Boat Ride', img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=500', desc:'An evening cruise past Jag Mandir and the ghats.'},
        {name:'Jagdish Temple', img:'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=500', desc:'An ornately carved Indo-Aryan temple in the old city.'},
        {name:'Sajjangarh (Monsoon Palace)', img:'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=500', desc:'A hilltop palace with the best sunset view in Udaipur.'},
        {name:'Bagore Ki Haveli', img:'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=500', desc:'A restored haveli hosting nightly Rajasthani folk dance.'},
        {name:'Fateh Sagar Lake', img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=500', desc:'A quieter lake with a boat ride to Nehru Garden island.'}
      ],
      packing:['Comfortable walking shoes','Light layers for cool evenings','Modest clothing for temples','Camera'],
      food:['Dal baati churma','Laal maas','Mirchi bada','Ghevar'],
      cafes:['Cafe Edelweiss','Ambrai Restaurant','Millets of Mewar'],
      shopping:['Hathi Pol Market','Bapu Bazaar','Miniature paintings'],
      transportTip:'Auto-rickshaws and app cabs work well; book lake boat rides in advance.',
      safetyTip:'Boat rides depend on lake water levels - confirm operating hours before you go.'
    },
    {
      name:'Rishikesh', img:'https://images.unsplash.com/photo-1591019479261-1d6a9a2a5c9a?q=80&w=800',
      moodTags:['Adventure','Wellness','Peaceful','Nature'],
      destinationTypeTags:['Mountains','Forest'],
      companionTags:['Solo','Friends'],
      baseCostPerDay:2500, bestTime:'Sep-Apr, cool and clear',
      highlightActivity:'river adventures and yoga retreats',
      eveningActivity:'Ganga Aarti at Triveni Ghat',
      distances:{Delhi:240,Mumbai:1580,Bengaluru:2350,Kolkata:1500,Chennai:2500,Chandigarh:200,Ludhiana:260,Ahmedabad:1150,Jaipur:570,Pune:1700,Hyderabad:2000,Amritsar:430},
      hotels:[
        {name:'Ganga View Homestay', rating:4.1, price:1300, amenities:['River view','Yoga sessions','WiFi'], bestValue:true},
        {name:'Aloha on the Ganges', rating:4.4, price:4800, amenities:['Riverside','Cafe','Rafting desk']},
        {name:'Ananda in the Himalayas', rating:4.8, price:22000, amenities:['Luxury spa','Wellness retreat']}
      ],
      attractions:[
        {name:'Laxman Jhula', img:'https://images.unsplash.com/photo-1591019479261-1d6a9a2a5c9a?q=80&w=500', desc:'An iconic suspension bridge over the Ganges.'},
        {name:'Triveni Ghat Aarti', img:'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=500', desc:'A moving evening prayer ceremony on the riverbank.'},
        {name:'White-water Rafting', img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=500', desc:'Grade II-IV rapids along a scenic Himalayan stretch.'},
        {name:'Beatles Ashram', img:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=500', desc:'The overgrown ashram where the Beatles once stayed, now art-covered.'},
        {name:'Neer Garh Waterfall', img:'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=500', desc:'A short forest trek to a multi-tiered waterfall.'},
        {name:'Parmarth Niketan', img:'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=500', desc:'A large riverside ashram known for its evening aarti.'}
      ],
      packing:['Comfortable trekking shoes','Quick-dry clothes','Reusable water bottle','Light shawl for evenings','Yoga mat (optional)'],
      food:['Sattvic thali','Aloo puri','Herbal tea','Fresh juices'],
      cafes:['Beatles Cafe','Ganga Beach Cafe','Little Buddha Cafe'],
      shopping:['Laxman Jhula Market','Ayurvedic products','Rudraksha malas'],
      transportTip:'Walking covers most areas near the ghats; shared autos connect the outer attractions.',
      safetyTip:'Choose rafting grades suited to your experience, and swim only in permitted river zones.'
    }
  ];

  /* ---------------- conversation script ---------------- */
  const STEPS = [
    { key:'mood', bot:"Hi! I'm your Travora travel assistant. I'll create a personalized trip for you. What's your current mood?",
      type:'chips', options:[['Relaxing','Relaxing'],['Romantic','Romantic'],['Adventure','Adventure'],['Peaceful','Peaceful'],['Party','Party'],['Nature','Nature'],['Wellness','Wellness'],['Explore culture','Explore culture']] },
    { key:'budget', bot:"What's your total budget?",
      type:'budget', options:[['Rs 10,000-20,000','10000-20000'],['Rs 20,000-40,000','20000-40000'],['Rs 40,000-70,000','40000-70000'],['Rs 70,000+','70000-150000']] },
    { key:'days', bot:'How many days are you planning?',
      type:'chips', options:[['Weekend','Weekend'],['3-5 days','3-5 days'],['6-8 days','6-8 days'],['9+ days','9+ days']] },
    { key:'travelMode', bot:'How would you like to travel?',
      type:'chips', options:[['Flight','Flight'],['Train','Train'],['Road Trip','Road Trip'],['Bus','Bus'],['Bike','Bike']] },
    { key:'destinationType', bot:'What kind of destination do you want?',
      type:'chips', options:[['Mountains','Mountains'],['Beaches','Beaches'],['Forest','Forest'],['Desert','Desert'],['City','City'],['Snow','Snow'],['Hill Station','Hill Station']] },
    { key:'from', bot:'Which city are you travelling from?', type:'city' },
    { key:'companions', bot:'Who are you travelling with?',
      type:'chips', options:[['Solo','Solo'],['Couple','Couple'],['Friends','Friends'],['Family','Family']] }
  ];

  const state = { step:0, answers:{}, started:false, _citySubmit:null };

  /* ---------------- helpers ---------------- */
  function daysToNumber(label){
    return { 'Weekend':2, '3-5 days':4, '6-8 days':7, '9+ days':10 }[label] || 4;
  }
  function parseBudget(raw){
    if(/^\d+$/.test(String(raw).trim())){
      const n = Number(raw);
      return { min:Math.round(n*0.7), max:Math.round(n*1.3), display:'Rs '+n.toLocaleString('en-IN') };
    }
    const parts = String(raw).split('-').map(Number);
    const min = parts[0], max = parts[1];
    const display = max >= 150000 ? 'Rs 70,000+' : ('Rs '+min.toLocaleString('en-IN')+'-Rs '+max.toLocaleString('en-IN'));
    return { min:min, max:max, display:display };
  }
  function money(n){ return 'Rs ' + Math.round(n).toLocaleString('en-IN'); }

  /* build the plain-object trip request (future-API-ready shape) */
  function buildTripRequest(a){
    const budgetRange = parseBudget(a.budget);
    return {
      mood:a.mood,
      budget:Math.round((budgetRange.min+budgetRange.max)/2),
      budgetRange:budgetRange,
      days:daysToNumber(a.days),
      travelMode:a.travelMode,
      destinationType:a.destinationType,
      from:a.from,
      companions:a.companions
    };
  }

  function scoreDestination(d, req){
    let score = 0;
    if(d.moodTags.indexOf(req.mood) !== -1) score += 40;
    if(d.destinationTypeTags.indexOf(req.destinationType) !== -1) score += 30;
    if(d.companionTags.indexOf(req.companions) !== -1) score += 15;
    const estCost = d.baseCostPerDay * req.days;
    if(estCost >= req.budgetRange.min && estCost <= req.budgetRange.max) score += 15;
    else {
      const mid = (req.budgetRange.min + req.budgetRange.max)/2;
      if(Math.abs(estCost-mid)/mid <= 0.35) score += 8;
    }
    return { score:score, estCost:estCost };
  }

  function getRecommendations(req){
    return DESTINATIONS
      .map(function(d){ const r = scoreDestination(d, req); return { d:d, score:r.score, estCost:r.estCost }; })
      .sort(function(x,y){ return y.score - x.score; })
      .slice(0,3);
  }

  function distanceFor(d, city){
    if(d.distances && d.distances[city] != null) return d.distances[city] + ' km from ' + city + ' (approx. road distance)';
    return 'Distance varies by route - check with your travel operator';
  }

  function whyMatch(d, req){
    return 'Perfect for your ' + req.mood.toLowerCase() + ' mood - think ' + d.highlightActivity + ', comfortably within your ' + req.budgetRange.display + ' budget.';
  }

  function buildItinerary(d, days, from){
    const itinerary = [];
    itinerary.push({ day:1, title:'Arrival in ' + d.name, items:[
      'Travel from ' + from, 'Hotel check-in', d.eveningActivity, 'Dinner recommendation: try ' + d.cafes[0]
    ]});
    const midCount = Math.max(days-2, 0);
    for(let i=0;i<midCount;i++){
      const a1 = d.attractions[(i*2) % d.attractions.length];
      const a2 = d.attractions[(i*2+1) % d.attractions.length];
      itinerary.push({ day:i+2, title:'Explore ' + a1.name, items:[
        'Visit ' + a1.name, 'Visit ' + a2.name, 'Activity: ' + d.highlightActivity, 'Cafe stop: ' + d.cafes[(i+1)%d.cafes.length]
      ]});
    }
    if(days > 1){
      itinerary.push({ day:days, title:'Departure', items:[
        'Breakfast & leisure time', 'Last-minute shopping', 'Check-out & travel back to ' + from
      ]});
    }
    return itinerary;
  }

  function budgetBreakdown(estCost){
    const cats = [
      { label:'Transport', pct:.34 }, { label:'Hotel', pct:.36 }, { label:'Food', pct:.14 },
      { label:'Sightseeing', pct:.08 }, { label:'Shopping', pct:.08 }
    ];
    return cats.map(function(c){ return { label:c.label, amount: Math.round(estCost*c.pct), pct:c.pct }; });
  }

  /* ---------------- UI: conversation ---------------- */
  function scrollBottom(){
    const b = document.getElementById('aiBody');
    b.scrollTop = b.scrollHeight;
  }
  function addBotBubble(html){
    const b = document.getElementById('aiBody');
    const row = document.createElement('div');
    row.className = 'ai-row bot';
    row.innerHTML = '<div class="ai-bubble bot">' + html + '</div>';
    b.appendChild(row); scrollBottom();
  }
  function addUserBubble(text){
    const b = document.getElementById('aiBody');
    const row = document.createElement('div');
    row.className = 'ai-row user';
    row.innerHTML = '<div class="ai-bubble user">' + text + '</div>';
    b.appendChild(row); scrollBottom();
  }
  function clearOptions(){
    const nodes = document.querySelectorAll('.ai-options, .ai-budget-manual');
    nodes.forEach(function(e){ e.remove(); });
  }
  function typing(cb){
    const b = document.getElementById('aiBody');
    const row = document.createElement('div');
    row.className = 'ai-row bot'; row.id = 'aiTyping';
    row.innerHTML = '<div class="ai-bubble bot ai-typing"><span></span><span></span><span></span></div>';
    b.appendChild(row); scrollBottom();
    setTimeout(function(){
      const t = document.getElementById('aiTyping');
      if(t) t.remove();
      cb();
    }, 500);
  }
  function updateProgress(){
    const total = STEPS.length;
    const current = Math.min(state.step+1, total);
    document.getElementById('aiProgressLabel').textContent = 'Question ' + current + ' of ' + total;
    document.getElementById('aiProgressFill').style.width = (current/total*100)+'%';
  }

  function renderChips(options, onPick){
    clearOptions();
    const b = document.getElementById('aiBody');
    const row = document.createElement('div');
    row.className = 'ai-options';
    row.innerHTML = options.map(function(o,i){ return '<button class="ai-chip" style="animation-delay:'+(i*0.04)+'s" data-i="'+i+'">'+o[0]+'</button>'; }).join('');
    b.appendChild(row);
    row.querySelectorAll('.ai-chip').forEach(function(btn,i){
      btn.addEventListener('click', function(){ addUserBubble(options[i][0]); clearOptions(); onPick(options[i][1]); });
    });
    scrollBottom();
  }
  function renderBudgetStep(options, onPick){
    clearOptions();
    const b = document.getElementById('aiBody');
    const row = document.createElement('div');
    row.className = 'ai-options';
    row.innerHTML = options.map(function(o,i){ return '<button class="ai-chip" style="animation-delay:'+(i*0.04)+'s" data-i="'+i+'">'+o[0]+'</button>'; }).join('');
    b.appendChild(row);
    row.querySelectorAll('.ai-chip').forEach(function(btn,i){
      btn.addEventListener('click', function(){ addUserBubble(options[i][0]); clearOptions(); onPick(options[i][1]); });
    });
    const manual = document.createElement('div');
    manual.className = 'ai-budget-manual';
    manual.innerHTML = '<input type="number" id="aiBudgetManual" placeholder="Or enter an exact amount (Rs)"><button id="aiBudgetGo">Use this</button>';
    b.appendChild(manual);
    document.getElementById('aiBudgetGo').addEventListener('click', function(){
      const v = document.getElementById('aiBudgetManual').value;
      if(!v || v<=0) return;
      addUserBubble('Rs '+Number(v).toLocaleString('en-IN'));
      clearOptions();
      onPick(v);
    });
    scrollBottom();
  }
  function renderCityStep(onSubmit){
    clearOptions();
    if(!document.getElementById('cityList')){
      const dl = document.createElement('datalist');
      dl.id = 'cityList';
      dl.innerHTML = CITIES.map(function(c){ return '<option value="'+c+'">'; }).join('');
      document.body.appendChild(dl);
    }
    const textInput = document.getElementById('aiText');
    textInput.setAttribute('list','cityList');
    textInput.placeholder = 'e.g. Delhi, Mumbai, Chandigarh...';
    document.getElementById('aiInputRow').style.display = 'flex';
    textInput.focus();
    state._citySubmit = onSubmit;
  }

  function askStep(){
    const inputRow = document.getElementById('aiInputRow');
    inputRow.style.display = 'flex';
    if(STEPS[state.step] && STEPS[state.step].type !== 'city'){
      document.getElementById('aiText').placeholder = 'Type your answer, or tap an option above…';
    }
    if(state.step >= STEPS.length){
      showGenerating();
      return;
    }
    updateProgress();
    const s = STEPS[state.step];
    typing(function(){
      addBotBubble(s.bot);
      if(s.type==='chips'){
        renderChips(s.options, function(val){ state.answers[s.key]=val; state.step++; askStep(); });
      } else if(s.type==='budget'){
        renderBudgetStep(s.options, function(val){ state.answers[s.key]=val; state.step++; askStep(); });
      } else if(s.type==='city'){
        renderCityStep(function(val){ addUserBubble(val); state.answers[s.key]=val; state.step++; askStep(); });
      }
    });
  }

  function showGenerating(){
    clearOptions();
    document.getElementById('aiProgressRow').style.display='none';
    const b = document.getElementById('aiBody');
    const row = document.createElement('div');
    row.className = 'ai-status-cycle';
    row.id = 'aiGenerating';
    b.appendChild(row); scrollBottom();
    const msgs = ['Analyzing your preferences...','Matching destinations...','Building your itinerary...','Finalizing your trip plan...'];
    let i = 0;
    row.textContent = msgs[0];
    const iv = setInterval(function(){
      i++;
      if(i < msgs.length){ row.textContent = msgs[i]; }
      else {
        clearInterval(iv);
        revealResults();
      }
    }, 550);
  }

  function revealResults(){
    const g = document.getElementById('aiGenerating');
    if(g) g.remove();
    addBotBubble("Done! I found 3 great matches for you - scroll down to explore each one in full detail.");
    document.getElementById('aiCard').classList.add('started');

    const req = buildTripRequest(state.answers);
    window.travoraLastRequest = req; /* exposed for a future API swap */
    const recs = getRecommendations(req);
    window.travoraLastRecs = recs; /* so free-text chat can reference "which is cheapest" etc. */
    renderResultsSection(recs, req);

    setTimeout(function(){
      document.getElementById('ai-results-mount').scrollIntoView({ behavior:'smooth', block:'start' });
    }, 400);
  }

  /* ---------------- UI: results section ---------------- */
  function renderResultsSection(recs, req){
    const mount = document.getElementById('ai-results-mount');
    mount.innerHTML =
      '<section class="ai-results-section"><div class="container">' +
      '<div class="ai-results-head"><span class="eyebrow">Matched to your answers</span>' +
      '<h2 style="margin-top:10px; font-size:28px;">Your top 3 personalized destinations</h2>' +
      '<p class="text-muted mt-8">Ranked by mood, budget, trip length and destination type. Tap any card for the full plan.</p></div>' +
      '<div class="ai-results-grid" id="matchGrid"></div></div></section>';

    const grid = document.getElementById('matchGrid');
    grid.innerHTML = recs.map(function(r,i){
      return '<div class="match-card" data-aos>' +
        '<div class="match-card-img" style="background-image:url(\'' + r.d.img + '\')">' +
        '<span class="match-badge">' + Math.min(r.score,99) + '% Match</span></div>' +
        '<div class="match-card-body">' +
        '<div class="match-card-name">' + r.d.name + '</div>' +
        '<div class="match-card-why">' + whyMatch(r.d, req) + '</div>' +
        '<div class="match-meta-row"><label>Estimated cost</label><span>' + money(r.estCost) + '</span></div>' +
        '<div class="match-meta-row"><label>Best time to visit</label><span style="font-family:inherit; font-weight:600;">' + r.d.bestTime.split(',')[0] + '</span></div>' +
        '<div class="match-meta-row"><label>Distance</label><span style="font-family:inherit; font-weight:600; text-align:right;">' + distanceFor(r.d, req.from) + '</span></div>' +
        '<button class="btn btn-primary w-full" data-open="' + i + '">View full plan</button>' +
        '</div></div>';
    }).join('');

    if(typeof initReveal === 'function') initReveal();

    grid.querySelectorAll('[data-open]').forEach(function(btn){
      btn.addEventListener('click', function(){ openTripModal(recs[Number(btn.dataset.open)], req); });
    });
  }

  /* ---------------- UI: full trip modal ---------------- */
  function ensureModalShell(){
    if(document.getElementById('tripDetailModal')) return;
    const div = document.createElement('div');
    div.className = 'modal-overlay';
    div.id = 'tripDetailModal';
    div.innerHTML =
      '<div class="modal modal-lg">' +
        '<div class="trip-modal-hero" id="tmHero">' +
          '<button class="modal-close-lg" id="tmClose">&times;</button>' +
          '<div class="trip-modal-hero-overlay"><div>' +
            '<span class="match-badge" id="tmBadge"></span><h2 id="tmName"></h2>' +
          '</div></div>' +
        '</div>' +
        '<div class="trip-tabs" id="tmTabs">' +
          '<button class="trip-tab active" data-tab="overview">Overview</button>' +
          '<button class="trip-tab" data-tab="hotels">Hotels</button>' +
          '<button class="trip-tab" data-tab="attractions">Attractions</button>' +
          '<button class="trip-tab" data-tab="itinerary">Itinerary</button>' +
          '<button class="trip-tab" data-tab="budget">Budget</button>' +
          '<button class="trip-tab" data-tab="extras">Extras</button>' +
        '</div>' +
        '<div class="trip-tab-content">' +
          '<div class="trip-tab-panel active" data-panel="overview"></div>' +
          '<div class="trip-tab-panel" data-panel="hotels"></div>' +
          '<div class="trip-tab-panel" data-panel="attractions"></div>' +
          '<div class="trip-tab-panel" data-panel="itinerary"></div>' +
          '<div class="trip-tab-panel" data-panel="budget"></div>' +
          '<div class="trip-tab-panel" data-panel="extras"></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(div);
    div.querySelector('#tmClose').addEventListener('click', function(){ div.classList.remove('open'); });
    div.addEventListener('click', function(e){ if(e.target===div) div.classList.remove('open'); });
    div.querySelectorAll('.trip-tab').forEach(function(tab){
      tab.addEventListener('click', function(){
        div.querySelectorAll('.trip-tab').forEach(function(t){ t.classList.remove('active'); });
        div.querySelectorAll('.trip-tab-panel').forEach(function(p){ p.classList.remove('active'); });
        tab.classList.add('active');
        div.querySelector('[data-panel="'+tab.dataset.tab+'"]').classList.add('active');
      });
    });
  }

  function openTripModal(rec, req){
    ensureModalShell();
    const d = rec.d;
    const modal = document.getElementById('tripDetailModal');
    modal.querySelector('#tmHero').style.backgroundImage = "url('" + d.img + "')";
    modal.querySelector('#tmBadge').textContent = Math.min(rec.score,99) + '% Match';
    modal.querySelector('#tmName').textContent = d.name;

    modal.querySelector('[data-panel="overview"]').innerHTML =
      '<p style="font-size:14px; color:var(--ink-soft); line-height:1.6; margin-bottom:16px;">' + whyMatch(d, req) + '</p>' +
      '<div class="overview-grid">' +
        '<div class="stat-card"><label>Estimated cost</label><div class="val" style="font-size:20px;">' + money(rec.estCost) + '</div></div>' +
        '<div class="stat-card"><label>Best time to visit</label><div class="val" style="font-size:15px;">' + d.bestTime + '</div></div>' +
        '<div class="stat-card"><label>Distance</label><div class="val" style="font-size:14px;">' + distanceFor(d, req.from) + '</div></div>' +
        '<div class="stat-card"><label>Ideal for</label><div class="val" style="font-size:15px;">' + d.companionTags.join(', ') + '</div></div>' +
      '</div>' +
      '<button class="btn btn-teal w-full" id="tmSaveTrip">+ Save this trip idea</button>';

    modal.querySelector('#tmSaveTrip').addEventListener('click', function(){
      if(typeof DB === 'undefined') return;
      const trips = DB.trips();
      trips.push({
        id:(window.uid?uid():Math.random().toString(36).slice(2,10)),
        name:d.name+' Trip', destination:d.name, start:'', end:'',
        budget:rec.estCost, travelers:1, status:'planning', progress:5,
        cover:d.img, transport:req.travelMode, accommodation:'', notes:'Added from Travora AI Assistant.'
      });
      DB.saveTrips(trips);
      this.textContent = 'Saved to My Trips';
      this.disabled = true;
      if(typeof toast==='function') toast('Saved - open My Trips to add exact dates.');
    });

    modal.querySelector('[data-panel="hotels"]').innerHTML = d.hotels.map(function(h){
      return '<div class="hotel-card">' +
        '<div class="hotel-img" style="background-image:url(\'' + d.img + '\')"></div>' +
        '<div class="hotel-info"><div class="hotel-top"><div>' +
        '<div class="hotel-name">' + h.name + '</div><div class="hotel-rating">Rated ' + h.rating + '</div></div>' +
        '<div class="hotel-price">' + money(h.price) + '<div style="font-size:10px; color:var(--muted); font-weight:400;">per night</div></div>' +
        '</div><div class="hotel-amenities">' + h.amenities.map(function(a){ return '<span>'+a+'</span>'; }).join('') + '</div>' +
        (h.bestValue ? '<span class="best-value-badge">Best Value</span>' : '') +
        '</div></div>';
    }).join('');

    modal.querySelector('[data-panel="attractions"]').innerHTML = '<div class="attraction-grid">' +
      d.attractions.map(function(a){
        return '<div class="attraction-card"><div class="attraction-img" style="background-image:url(\'' + a.img + '\')"></div>' +
          '<div class="attraction-body"><div class="attraction-name">' + a.name + '</div>' +
          '<div class="attraction-desc">' + a.desc + '</div></div></div>';
      }).join('') + '</div>';

    const itin = buildItinerary(d, req.days, req.from);
    modal.querySelector('[data-panel="itinerary"]').innerHTML = itin.map(function(day,i){
      return '<div class="itinerary-day"><div class="itinerary-marker">' +
        '<div class="itinerary-dot">D' + day.day + '</div>' +
        (i<itin.length-1 ? '<div class="itinerary-line"></div>' : '') +
        '</div><div class="itinerary-content"><div class="itinerary-title">Day ' + day.day + ' - ' + day.title + '</div>' +
        '<ul>' + day.items.map(function(it){ return '<li>'+it+'</li>'; }).join('') + '</ul></div></div>';
    }).join('');

    const breakdown = budgetBreakdown(rec.estCost);
    modal.querySelector('[data-panel="budget"]').innerHTML = breakdown.map(function(b){
      return '<div class="budget-row"><div class="budget-row-top"><strong>' + b.label + '</strong><span>' + money(b.amount) + '</span></div>' +
        '<div class="budget-bar-track"><div class="budget-bar-fill" style="width:' + (b.pct*100) + '%"></div></div></div>';
    }).join('') + '<div class="budget-total-row"><span>Total</span><span>' + money(rec.estCost) + '</span></div>';

    modal.querySelector('[data-panel="extras"]').innerHTML =
      '<div class="extras-grid">' +
      '<div class="extras-block"><h4>Packing list</h4><ul>' + d.packing.map(function(p){ return '<li>'+p+'</li>'; }).join('') + '</ul></div>' +
      '<div class="extras-block"><h4>Weather</h4><ul><li>Live weather integration coming soon - typical conditions around ' + d.bestTime.toLowerCase() + '.</li></ul></div>' +
      '<div class="extras-block"><h4>Must-try local food</h4><ul>' + d.food.map(function(f){ return '<li>'+f+'</li>'; }).join('') + '</ul></div>' +
      '<div class="extras-block"><h4>Best cafes</h4><ul>' + d.cafes.map(function(c){ return '<li>'+c+'</li>'; }).join('') + '</ul></div>' +
      '<div class="extras-block"><h4>Local shopping</h4><ul>' + d.shopping.map(function(s){ return '<li>'+s+'</li>'; }).join('') + '</ul></div>' +
      '<div class="extras-block"><h4>Local transport tips</h4><ul><li>' + d.transportTip + '</li></ul></div>' +
      '<div class="extras-block full"><h4>Safety tips</h4><ul><li>' + d.safetyTip + '</li></ul></div>' +
      '</div>';

    modal.querySelectorAll('.trip-tab').forEach(function(t){ t.classList.remove('active'); });
    modal.querySelectorAll('.trip-tab-panel').forEach(function(p){ p.classList.remove('active'); });
    modal.querySelector('.trip-tab[data-tab="overview"]').classList.add('active');
    modal.querySelector('[data-panel="overview"]').classList.add('active');

    modal.classList.add('open');
  }

  /* ---------------- free-text chat ----------------
     Lets the user type instead of only tapping chips/buttons,
     at any point: before starting, mid-question, or after
     results are shown. Purely additive — the guided chip flow
     above is untouched and still works exactly as before.
  --------------------------------------------------- */
  function extractNumber(text){
    const kMatch = text.match(/(\d+(\.\d+)?)\s*k\b/i);
    if(kMatch) return Math.round(parseFloat(kMatch[1])*1000);
    const m = text.match(/\d[\d,]*/);
    return m ? Number(m[0].replace(/,/g,'')) : null;
  }
  function extractFirstInt(text){
    const m = text.match(/\d+/);
    return m ? Number(m[0]) : null;
  }
  function matchChipOption(text, options){
    const low = text.toLowerCase();
    for(let i=0;i<options.length;i++){
      const o = options[i];
      const cleanLabel = o[0].toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();
      const firstWord = cleanLabel.split(' ')[0];
      if(firstWord.length > 2 && low.indexOf(firstWord) !== -1) return o;
      if(low.indexOf(String(o[1]).toLowerCase()) !== -1) return o;
    }
    return null;
  }
  function tryAutoAnswerCurrentStep(text){
    const s = STEPS[state.step];
    if(!s) return false;
    if(s.type === 'budget'){
      const n = extractNumber(text);
      if(n && n > 0){
        state.answers[s.key] = String(n); clearOptions(); state.step++; askStep(); return true;
      }
    }
    if(s.key === 'days'){
      const n = extractFirstInt(text);
      if(n){
        let label;
        if(n <= 2) label = 'Weekend';
        else if(n <= 5) label = '3-5 days';
        else if(n <= 8) label = '6-8 days';
        else label = '9+ days';
        state.answers[s.key] = label; clearOptions(); state.step++; askStep(); return true;
      }
    }
    if(s.type === 'chips'){
      const match = matchChipOption(text, s.options);
      if(match){
        state.answers[s.key] = match[1]; clearOptions(); state.step++; askStep(); return true;
      }
    }
    return false;
  }
  function resetAndRestart(){
    state.step = 0; state.answers = {}; state.started = false;
    document.getElementById('aiBody').innerHTML = '';
    document.getElementById('ai-results-mount').innerHTML = '';
    document.getElementById('aiProgressRow').style.display = 'none';
    startConversation();
  }
  function handlePostResultsChat(val){
    const low = val.toLowerCase();
    typing(function(){
      if(low.indexOf('restart') !== -1 || low.indexOf('start over') !== -1 || low.indexOf('new trip') !== -1){
        addBotBubble("Sure — let's plan a fresh trip!");
        resetAndRestart();
        return;
      }
      const recs = window.travoraLastRecs;
      const req = window.travoraLastRequest;
      if(!recs){ addBotBubble('Tap "Start planning" above to get your first set of recommendations!'); return; }
      const mentioned = recs.find(function(r){ return low.indexOf(r.d.name.toLowerCase()) !== -1; });
      if(mentioned){
        addBotBubble('Here\'s the full plan for ' + mentioned.d.name + ':');
        openTripModal(mentioned, req);
        return;
      }
      if(low.indexOf('cheap') !== -1 || low.indexOf('budget') !== -1 || low.indexOf('afford') !== -1){
        const cheapest = recs.slice().sort(function(a,b){ return a.estCost-b.estCost; })[0];
        addBotBubble('Your most budget-friendly match is <strong>' + cheapest.d.name + '</strong> at around ' + money(cheapest.estCost) + '. Tap its card above to see the full plan.');
        return;
      }
      addBotBubble('I can tell you more about any of your 3 matches above — just mention a destination name, ask which is cheapest, or type "restart" for a new trip.');
    });
  }
  function handleUserChatInput(val){
    addUserBubble(val);
    if(typeof state._citySubmit === 'function'){
      const submit = state._citySubmit;
      state._citySubmit = null;
      submit(val);
      return;
    }
    if(!state.started){
      startConversation();
      return;
    }
    if(state.step < STEPS.length){
      const handled = tryAutoAnswerCurrentStep(val);
      if(!handled){
        typing(function(){
          addBotBubble("I didn't quite catch that — you can type an answer or tap one of the options above.");
        });
      }
      return;
    }
    handlePostResultsChat(val);
  }

  /* ---------------- init ---------------- */
  function startConversation(){
    if(state.started) return;
    state.started = true;
    document.getElementById('aiCard').classList.add('started');
    document.getElementById('aiProgressRow').style.display = 'block';
    askStep();
  }

  document.addEventListener('DOMContentLoaded', function(){
    const startBtn = document.getElementById('aiStartBtn');
    if(!startBtn) return; /* assistant markup only exists on the landing page */
    startBtn.addEventListener('click', startConversation);

    /* chat input is available from the start — typing works just like tapping "Start planning" */
    const inputRow = document.getElementById('aiInputRow');
    inputRow.style.display = 'flex';
    document.getElementById('aiText').placeholder = 'Say hi, or tap "Start planning"…';

    document.getElementById('aiSend').addEventListener('click', function(){
      const input = document.getElementById('aiText');
      const val = input.value.trim();
      if(!val) return;
      input.value = '';
      handleUserChatInput(val);
    });
    document.getElementById('aiText').addEventListener('keydown', function(e){
      if(e.key==='Enter') document.getElementById('aiSend').click();
    });
  });

})();
