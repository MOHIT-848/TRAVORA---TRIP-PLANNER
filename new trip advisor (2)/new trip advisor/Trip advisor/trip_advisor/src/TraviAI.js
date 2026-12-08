/* =========================================================
   TRAVORA AI ASSISTANT
   React / Vite connected version
   ========================================================= */

(function () {
  "use strict";

  /* =====================================================
     DESTINATION DATA
     ===================================================== */

  const DESTINATIONS = [
    {
      name: "Manali",
      img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000",
      moodTags: ["Adventure", "Nature", "Peaceful", "Relaxing"],
      destinationTypeTags: ["Mountains", "Snow", "Hill Station"],
      companionTags: ["Couple", "Friends", "Family"],
      baseCostPerDay: 3500,
      bestTime: "Oct-Feb for snow, Mar-Jun for pleasant weather",
      highlightActivity: "mountain adventures and cozy mountainside cafes",
      eveningActivity: "Mall Road evening walk",
      distances: {
        Delhi: 540,
        Chandigarh: 310,
        Ludhiana: 245,
        Jaipur: 830,
        Mumbai: 1670,
        Bengaluru: 2350,
        Kolkata: 1850,
        Chennai: 2650,
        Ahmedabad: 1300,
        Pune: 1750,
        Hyderabad: 2050,
        Amritsar: 400
      },
      hotels: [
        {
          name: "Snow Peak Retreat",
          rating: 4.3,
          price: 2800,
          amenities: ["WiFi", "Mountain view", "Breakfast"]
        },
        {
          name: "The Himalayan Village Homestay",
          rating: 4.1,
          price: 1400,
          amenities: ["Home-cooked meals", "Bonfire", "WiFi"]
        },
        {
          name: "Span Resort & Spa",
          rating: 4.7,
          price: 7200,
          amenities: ["Spa", "Pool", "Riverside"]
        }
      ],
      attractions: [
        {
          name: "Solang Valley",
          img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=700",
          desc: "Paragliding, zorbing and snow slopes framed by pine ridges."
        },
        {
          name: "Rohtang Pass",
          img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=700",
          desc: "High-altitude mountain pass with sweeping valley views."
        },
        {
          name: "Hidimba Temple",
          img: "https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=700",
          desc: "A wooden cave temple set inside a quiet cedar forest."
        }
      ],
      packing: [
        "Warm layers",
        "Thermals",
        "Gloves",
        "Trekking shoes",
        "Power bank",
        "Sunscreen"
      ],
      food: [
        "Siddu",
        "Trout fish fry",
        "Chana Madra",
        "Thukpa"
      ],
      cafes: [
        "Cafe 1947",
        "Johnson's Cafe",
        "Dylan's Toasted & Roasted"
      ],
      shopping: [
        "Mall Road handicrafts",
        "Tibetan Market",
        "Himachali shawls"
      ],
      transportTip:
        "Local buses and taxis connect major spots; scooter rentals are popular in Old Manali.",
      safetyTip:
        "Carry warm layers even in summer evenings and check road conditions before Rohtang routes."
    },

    {
      name: "Goa",
      img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000",
      moodTags: ["Party", "Relaxing", "Romantic"],
      destinationTypeTags: ["Beaches"],
      companionTags: ["Friends", "Couple", "Solo"],
      baseCostPerDay: 3000,
      bestTime: "Nov-Feb, cool and dry",
      highlightActivity: "beach parties and relaxed shoreline evenings",
      eveningActivity: "Sunset at Anjuna Beach",
      distances: {
        Delhi: 1875,
        Mumbai: 590,
        Bengaluru: 560,
        Kolkata: 2100,
        Chennai: 920,
        Chandigarh: 2150,
        Ludhiana: 2080,
        Ahmedabad: 1090,
        Jaipur: 1370,
        Pune: 450,
        Hyderabad: 610,
        Amritsar: 2200
      },
      hotels: [
        {
          name: "Casa Cottage Homestay",
          rating: 4.2,
          price: 2200,
          amenities: ["WiFi", "Breakfast", "Bike rental"]
        },
        {
          name: "Zostel Goa",
          rating: 4.0,
          price: 900,
          amenities: ["Dorms", "Pool", "Cafe"]
        },
        {
          name: "Taj Fort Aguada",
          rating: 4.8,
          price: 13500,
          amenities: ["Beachfront", "Spa", "Pool"]
        }
      ],
      attractions: [
        {
          name: "Baga Beach",
          img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=700",
          desc: "Classic beach strip with shacks, water sports and sunsets."
        },
        {
          name: "Anjuna Flea Market",
          img: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=700",
          desc: "Flea market with clothes, jewelry and street food."
        },
        {
          name: "Fort Aguada",
          img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=700",
          desc: "Portuguese fort overlooking the Arabian Sea."
        }
      ],
      packing: [
        "Swimwear",
        "Sunscreen",
        "Sunglasses",
        "Flip-flops",
        "Light cotton clothes"
      ],
      food: [
        "Goan fish curry",
        "Bebinca",
        "Pork vindaloo",
        "Prawn balchao"
      ],
      cafes: [
        "Artjuna Cafe",
        "Cafe Bodega",
        "Black Sheep Bistro"
      ],
      shopping: [
        "Anjuna Flea Market",
        "Mapusa Market",
        "Saturday Night Market"
      ],
      transportTip:
        "Rent a scooter for the most flexibility.",
      safetyTip:
        "Swim only where flags mark it safe and keep valuables secured."
    },

    {
      name: "Munnar",
      img: "https://images.unsplash.com/photo-1600100397608-f259aa969899?q=80&w=1000",
      moodTags: ["Nature", "Peaceful", "Wellness", "Relaxing"],
      destinationTypeTags: ["Forest", "Hill Station"],
      companionTags: ["Couple", "Family", "Solo"],
      baseCostPerDay: 3200,
      bestTime: "Sep-May, mild and green year-round",
      highlightActivity: "misty tea gardens and quiet nature trails",
      eveningActivity: "Sunset at a tea estate viewpoint",
      distances: {
        Delhi: 2650,
        Mumbai: 1370,
        Bengaluru: 480,
        Kolkata: 2400,
        Chennai: 600,
        Chandigarh: 2950,
        Ludhiana: 2900,
        Ahmedabad: 1900,
        Jaipur: 2450,
        Pune: 1150,
        Hyderabad: 1250,
        Amritsar: 3050
      },
      hotels: [
        {
          name: "Misty Hills Homestay",
          rating: 4.4,
          price: 2000,
          amenities: ["Tea garden view", "Breakfast", "WiFi"]
        },
        {
          name: "Green Valley Cottages",
          rating: 4.1,
          price: 3200,
          amenities: ["Fireplace", "Nature trails"]
        },
        {
          name: "Windermere Estate",
          rating: 4.6,
          price: 8500,
          amenities: ["Plantation stay", "Spa", "Fine dining"]
        }
      ],
      attractions: [
        {
          name: "Tea Museum",
          img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=700",
          desc: "The story of Munnar's tea trade."
        },
        {
          name: "Eravikulam National Park",
          img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=700",
          desc: "Rolling grasslands home to the Nilgiri Tahr."
        },
        {
          name: "Mattupetty Dam",
          img: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=700",
          desc: "A scenic reservoir surrounded by hills."
        }
      ],
      packing: [
        "Light jacket",
        "Walking shoes",
        "Insect repellent",
        "Raincoat",
        "Camera"
      ],
      food: [
        "Kerala sadya",
        "Appam with stew",
        "Karimeen fry",
        "Banana chips"
      ],
      cafes: [
        "Rapsy Restaurant",
        "Sky Coffee",
        "Green View Restaurant"
      ],
      shopping: [
        "Tea Museum shop",
        "Spice plantations",
        "Local handicrafts"
      ],
      transportTip:
        "Taxis are common; roads are winding, so book a driver for full-day tours.",
      safetyTip:
        "Roads can get foggy, so avoid night driving in the monsoon."
    },

    {
      name: "Jaisalmer",
      img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=1000",
      moodTags: ["Adventure", "Explore culture"],
      destinationTypeTags: ["Desert"],
      companionTags: ["Friends", "Family", "Couple"],
      baseCostPerDay: 3800,
      bestTime: "Oct-Mar, before the peak summer heat",
      highlightActivity: "desert safaris and royal Rajasthani culture",
      eveningActivity: "Camel safari at sunset with folk music",
      distances: {
        Delhi: 780,
        Mumbai: 1150,
        Bengaluru: 1850,
        Kolkata: 1950,
        Chennai: 1900,
        Chandigarh: 800,
        Ludhiana: 700,
        Ahmedabad: 620,
        Jaipur: 570,
        Pune: 1250,
        Hyderabad: 1550,
        Amritsar: 850
      },
      hotels: [
        {
          name: "Desert Haveli Homestay",
          rating: 4.3,
          price: 1800,
          amenities: ["Rooftop", "Cultural evenings", "Breakfast"]
        },
        {
          name: "Golden Fort Guesthouse",
          rating: 4.0,
          price: 1200,
          amenities: ["Fort-facing", "WiFi", "Breakfast"]
        },
        {
          name: "Suryagarh Jaisalmer",
          rating: 4.7,
          price: 9500,
          amenities: ["Pool", "Fort view", "Spa"]
        }
      ],
      attractions: [
        {
          name: "Jaisalmer Fort",
          img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=700",
          desc: "A living sandstone fort filled with shops and havelis."
        },
        {
          name: "Sam Sand Dunes",
          img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=700",
          desc: "Rolling desert dunes, best at sunset."
        }
      ],
      packing: [
        "Cotton clothes",
        "Sunglasses",
        "Sunscreen",
        "Comfortable shoes",
        "Light jacket"
      ],
      food: [
        "Dal Baati Churma",
        "Gatte ki Sabzi",
        "Ker Sangri",
        "Ghevar"
      ],
      cafes: [
        "Killa Bhawan",
        "The Lalgarh",
        "Free Tibet Restaurant"
      ],
      shopping: [
        "Sadar Bazaar",
        "Bhatia Bazaar",
        "Desert handicrafts"
      ],
      transportTip:
        "Taxis and auto-rickshaws are common. Desert camps arrange safari transport.",
      safetyTip:
        "Carry water and sun protection during desert excursions."
    }
  ];


  /* =====================================================
     QUESTIONS
     ===================================================== */

  const CITIES = [
    "Delhi",
    "Mumbai",
    "Bengaluru",
    "Kolkata",
    "Chennai",
    "Chandigarh",
    "Ludhiana",
    "Ahmedabad",
    "Jaipur",
    "Pune",
    "Hyderabad",
    "Amritsar"
  ];

  const STEPS = [
    {
      key: "mood",
      question: "What kind of trip are you looking for?",
      options: [
        ["🏔️ Adventure", "Adventure"],
        ["🌿 Nature", "Nature"],
        ["💑 Romantic", "Romantic"],
        ["🎉 Party", "Party"],
        ["🧘 Peaceful", "Peaceful"],
        ["😌 Relaxing", "Relaxing"]
      ]
    },

    {
      key: "budget",
      question: "What is your approximate budget per person?",
      budget: true
    },

    {
      key: "days",
      question: "How long do you want to travel?",
      options: [
        ["2 days", "Weekend"],
        ["3-5 days", "3-5 days"],
        ["6-8 days", "6-8 days"],
        ["9+ days", "9+ days"]
      ]
    },

    {
      key: "travelMode",
      question: "How do you prefer to travel?",
      options: [
        ["✈️ Flight", "Flight"],
        ["🚆 Train", "Train"],
        ["🚌 Bus", "Bus"],
        ["🚗 Road trip", "Road trip"]
      ]
    },

    {
      key: "destinationType",
      question: "What kind of destination sounds best?",
      options: [
        ["🏔️ Mountains", "Mountains"],
        ["🏖️ Beaches", "Beaches"],
        ["🌲 Forest", "Forest"],
        ["🏜️ Desert", "Desert"],
        ["❄️ Snow", "Snow"],
        ["🏙️ City", "City"]
      ]
    },

    {
      key: "from",
      question: "Where will you be travelling from?",
      city: true
    },

    {
      key: "companions",
      question: "Who are you travelling with?",
      options: [
        ["🧍 Solo", "Solo"],
        ["💑 Couple", "Couple"],
        ["👨‍👩‍👧 Family", "Family"],
        ["👯 Friends", "Friends"]
      ]
    }
  ];


  /* =====================================================
     STATE
     ===================================================== */

  const state = {
    step: 0,
    answers: {},
    started: false,
    initialized: false
  };


  /* =====================================================
     HELPERS
     ===================================================== */

  function money(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN");
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function daysFromLabel(label) {
    if (label === "Weekend") return 2;
    if (label === "3-5 days") return 4;
    if (label === "6-8 days") return 7;
    return 10;
  }

  function addBotBubble(text) {
    const body = document.getElementById("aiBody");
    if (!body) return;

    body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="ai-row bot">
        <div class="ai-bubble bot">${text}</div>
      </div>
      `
    );

    body.scrollTop = body.scrollHeight;
  }

  function addUserBubble(text) {
    const body = document.getElementById("aiBody");
    if (!body) return;

    body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="ai-row user">
        <div class="ai-bubble user">
          ${escapeHtml(text)}
        </div>
      </div>
      `
    );

    body.scrollTop = body.scrollHeight;
  }

  function clearOptions() {
    document
      .querySelectorAll("#aiBody .ai-options")
      .forEach(el => el.remove());
  }

  function typing(callback) {
    const body = document.getElementById("aiBody");

    if (!body) {
      callback();
      return;
    }

    const id = "aiTyping" + Date.now();

    body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="ai-row bot" id="${id}">
        <div class="ai-bubble bot">
          <span class="ai-typing">
            <i></i><i></i><i></i>
          </span>
        </div>
      </div>
      `
    );

    setTimeout(() => {
      document.getElementById(id)?.remove();
      callback();
    }, 450);
  }


  /* =====================================================
     PROGRESS
     ===================================================== */

  function updateProgress() {
    const label =
      document.getElementById("aiProgressLabel");

    const fill =
      document.getElementById("aiProgressFill");

    if (!label || !fill) return;

    const current =
      Math.min(state.step + 1, STEPS.length);

    label.textContent =
      `Question ${current} of ${STEPS.length}`;

    fill.style.width =
      `${(current / STEPS.length) * 100}%`;
  }


  /* =====================================================
     ASK QUESTION
     ===================================================== */

  function askStep() {
    const step = STEPS[state.step];

    if (!step) {
      finishConversation();
      return;
    }

    updateProgress();

    typing(() => {

      addBotBubble(step.question);

      if (step.budget) {
        renderBudget();
      }

      else if (step.city) {
        renderCities();
      }

      else {
        renderOptions(step.options);
      }

    });
  }


  /* =====================================================
     OPTIONS
     ===================================================== */

  function renderOptions(options) {
    const body =
      document.getElementById("aiBody");

    if (!body) return;

    body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="ai-options">
        ${options.map(option => `
          <button
            type="button"
            class="ai-option"
            data-value="${escapeHtml(option[1])}"
          >
            ${option[0]}
          </button>
        `).join("")}
      </div>
      `
    );

    body
      .querySelectorAll(".ai-option")
      .forEach(button => {

        button.addEventListener("click", () => {

          const value =
            button.dataset.value;

          state.answers[
            STEPS[state.step].key
          ] = value;

          addUserBubble(
            button.textContent.trim()
          );

          clearOptions();

          state.step++;

          askStep();

        });

      });
  }


  function renderBudget() {
    const body =
      document.getElementById("aiBody");

    if (!body) return;

    body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="ai-options">

        <button
          class="ai-option"
          data-budget="15000"
          type="button"
        >
          ₹15,000
        </button>

        <button
          class="ai-option"
          data-budget="25000"
          type="button"
        >
          ₹25,000
        </button>

        <button
          class="ai-option"
          data-budget="50000"
          type="button"
        >
          ₹50,000
        </button>

        <button
          class="ai-option"
          data-budget="100000"
          type="button"
        >
          ₹1,00,000+
        </button>

      </div>
      `
    );

    body
      .querySelectorAll("[data-budget]")
      .forEach(button => {

        button.addEventListener("click", () => {

          state.answers.budget =
            Number(button.dataset.budget);

          addUserBubble(
            button.textContent.trim()
          );

          clearOptions();

          state.step++;

          askStep();

        });

      });
  }


  function renderCities() {
    const body =
      document.getElementById("aiBody");

    if (!body) return;

    body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="ai-options">
        ${CITIES.map(city => `
          <button
            type="button"
            class="ai-option"
            data-city="${city}"
          >
            ${city}
          </button>
        `).join("")}
      </div>
      `
    );

    body
      .querySelectorAll("[data-city]")
      .forEach(button => {

        button.addEventListener("click", () => {

          state.answers.from =
            button.dataset.city;

          addUserBubble(
            button.dataset.city
          );

          clearOptions();

          state.step++;

          askStep();

        });

      });
  }


  /* =====================================================
     SCORING
     ===================================================== */

  function scoreDestination(destination, request) {

    let score = 0;

    if (
      request.mood &&
      destination.moodTags.some(
        x =>
          x.toLowerCase() ===
          request.mood.toLowerCase()
      )
    ) {
      score += 5;
    }

    if (
      request.destinationType &&
      destination.destinationTypeTags.some(
        x =>
          x.toLowerCase() ===
          request.destinationType.toLowerCase()
      )
    ) {
      score += 5;
    }

    if (
      request.companions &&
      destination.companionTags.some(
        x =>
          x.toLowerCase() ===
          request.companions.toLowerCase()
      )
    ) {
      score += 3;
    }

    const distance =
      destination.distances[
        request.from
      ] || 1000;

    score += Math.max(
      0,
      3 - distance / 1000
    );

    const cost =
      destination.baseCostPerDay *
      request.days;

    if (
      request.budget &&
      cost <= request.budget
    ) {
      score += 4;
    }

    if (
      request.budget &&
      cost > request.budget
    ) {
      score -= 2;
    }

    return score;
  }


  function recommendDestinations(request) {

    return DESTINATIONS
      .map(destination => {

        const estCost =
          destination.baseCostPerDay *
          request.days;

        return {
          d: destination,
          score:
            scoreDestination(
              destination,
              request
            ),
          estCost
        };

      })
      .sort(
        (a, b) =>
          b.score - a.score
      )
      .slice(0, 3);
  }


  /* =====================================================
     BEST MATCH REASON
     ===================================================== */

  function whyMatch(destination, request) {

    const reasons = [];

    if (
      destination.moodTags.includes(
        request.mood
      )
    ) {
      reasons.push(
        `matches your ${request.mood.toLowerCase()} mood`
      );
    }

    if (
      destination.destinationTypeTags.includes(
        request.destinationType
      )
    ) {
      reasons.push(
        `fits your ${request.destinationType.toLowerCase()} destination preference`
      );
    }

    if (
      destination.companionTags.includes(
        request.companions
      )
    ) {
      reasons.push(
        `works well for ${request.companions.toLowerCase()} travel`
      );
    }

    if (!reasons.length) {
      reasons.push(
        "offers a strong overall fit for your trip preferences"
      );
    }

    return (
      destination.name +
      " " +
      reasons.slice(0, 2).join(" and ") +
      "."
    );
  }


  /* =====================================================
     BUILD REQUEST
     ===================================================== */

  function buildRequest() {

    return {
      mood:
        state.answers.mood || "",

      budget:
        Number(
          state.answers.budget || 0
        ),

      days:
        daysFromLabel(
          state.answers.days
        ),

      travelMode:
        state.answers.travelMode || "",

      destinationType:
        state.answers.destinationType || "",

      from:
        state.answers.from || "Delhi",

      companions:
        state.answers.companions || "Solo"
    };
  }


  /* =====================================================
     RESULTS
     ===================================================== */

  function finishConversation() {

    const request =
      buildRequest();

    const recommendations =
      recommendDestinations(
        request
      );

    window.travoraLastRecs =
      recommendations;

    window.travoraLastRequest =
      request;

    typing(() => {

      addBotBubble(
        "Perfect! I found the best destinations for your preferences."
      );

      renderResultsSection(
        recommendations,
        request
      );

      renderPostResultInput();

    });
  }


  /* =====================================================
     RESULTS SECTION
     ===================================================== */

  function renderResultsSection(
    recs,
    req
  ) {

    const mount =
      document.getElementById(
        "ai-results-mount"
      );

    if (!mount) return;

    const best =
      recs[0];

    function matchPercent(rec) {

      const highest =
        Math.max(
          ...recs.map(
            x => x.score
          )
        );

      if (highest <= 0) {
        return 76;
      }

      return Math.max(
        72,
        Math.min(
          99,
          Math.round(
            (rec.score /
              highest) *
              100
          )
        )
      );
    }

    mount.innerHTML = `

      <section class="ai-results-section">

        <div class="ai-results-container">

          <div class="ai-results-head">

            <span class="ai-results-eyebrow">
              PERSONALIZED FOR YOU
            </span>

            <h2>
              Your best trip matches
            </h2>

            <p>
              Travora AI compared your mood,
              budget, trip length, travel style
              and destination type.
            </p>

          </div>


          <!-- BEST MATCH -->

          <article class="ai-best-match-card">

            <div
              class="ai-best-match-image"
              style="
                background-image:
                url('${best.d.img}')
              "
            >

              <div
                class="ai-best-match-overlay"
              ></div>

              <div
                class="ai-best-match-top"
              >

                <span
                  class="ai-best-badge"
                >
                  ✦ BEST MATCH
                </span>

                <span
                  class="ai-best-percent"
                >
                  ${matchPercent(best)}% Match
                </span>

              </div>


              <div
                class="ai-best-match-bottom"
              >

                <span
                  class="ai-best-location"
                >
                  ✦ Recommended by Travora AI
                </span>

                <h3>
                  ${escapeHtml(
                    best.d.name
                  )}
                </h3>

              </div>

            </div>


            <div
              class="ai-best-match-content"
            >

              <div
                class="ai-best-match-label"
              >

                <span
                  class="ai-best-dot"
                ></span>

                WHY THIS IS YOUR BEST MATCH

              </div>


              <p
                class="ai-best-match-description"
              >
                ${escapeHtml(
                  whyMatch(
                    best.d,
                    req
                  )
                )}
              </p>


              <div
                class="ai-best-match-stats"
              >

                <div
                  class="ai-best-stat"
                >

                  <span>
                    EST. COST
                  </span>

                  <strong>
                    ${money(best.estCost)}
                  </strong>

                  <small>
                    per trip
                  </small>

                </div>


                <div
                  class="ai-best-stat"
                >

                  <span>
                    DURATION
                  </span>

                  <strong>
                    ${req.days} days
                  </strong>

                  <small>
                    planned for you
                  </small>

                </div>


                <div
                  class="ai-best-stat"
                >

                  <span>
                    BEST TIME
                  </span>

                  <strong>
                    ${escapeHtml(
                      best.d.bestTime
                        .split(",")[0]
                    )}
                  </strong>

                  <small>
                    to visit
                  </small>

                </div>

              </div>


              <div
                class="ai-best-match-tags"
              >

                ${
                  best.d.destinationTypeTags
                    .slice(0, 3)
                    .map(
                      tag =>
                        `<span>
                          ${escapeHtml(tag)}
                        </span>`
                    )
                    .join("")
                }

              </div>


              <button
                class="ai-best-plan-btn"
                data-open="0"
              >

                <span>
                  View my complete trip plan
                </span>

                <span
                  class="ai-best-arrow"
                >
                  →
                </span>

              </button>

            </div>

          </article>


          <!-- OTHER MATCHES -->

          <div
            class="ai-other-matches-header"
          >

            <div>

              <span
                class="ai-results-eyebrow"
              >
                ALTERNATIVES
              </span>

              <h3>
                Other great matches
              </h3>

            </div>

            <span
              class="ai-match-count"
            >
              ${recs.length}
              destinations found
            </span>

          </div>


          <div class="ai-results-grid">

            ${recs
              .slice(1)
              .map(
                (rec, index) => `

                <article
                  class="match-card
                         ai-polished-match-card"
                >

                  <div
                    class="match-card-img
                           ai-polished-match-image"
                    style="
                      background-image:
                      url('${rec.d.img}')
                    "
                  >

                    <div
                      class="ai-card-image-shade"
                    ></div>

                    <span
                      class="match-badge"
                    >
                      ${matchPercent(rec)}% Match
                    </span>

                    <span
                      class="ai-match-rank"
                    >
                      #${index + 2}
                    </span>

                  </div>


                  <div
                    class="match-card-body"
                  >

                    <div
                      class="ai-match-title-row"
                    >

                      <div
                        class="match-card-name"
                      >
                        ${escapeHtml(
                          rec.d.name
                        )}
                      </div>

                      <span
                        class="ai-match-star"
                      >
                        ★
                      </span>

                    </div>


                    <div
                      class="match-card-why"
                    >
                      ${escapeHtml(
                        whyMatch(
                          rec.d,
                          req
                        )
                      )}
                    </div>


                    <div
                      class="ai-match-info"
                    >

                      <div>

                        <span>
                          Estimated cost
                        </span>

                        <strong>
                          ${money(
                            rec.estCost
                          )}
                        </strong>

                      </div>


                      <div>

                        <span>
                          Duration
                        </span>

                        <strong>
                          ${req.days} days
                        </strong>

                      </div>

                    </div>


                    <div
                      class="ai-match-tags"
                    >

                      ${
                        rec.d.destinationTypeTags
                          .slice(0, 2)
                          .map(
                            tag =>
                              `<span>
                                ${escapeHtml(tag)}
                              </span>`
                          )
                          .join("")
                      }

                    </div>


                    <button
                      class="btn btn-primary
                             w-full
                             ai-view-match-btn"
                      data-open="${index + 1}"
                    >
                      View full plan →
                    </button>

                  </div>

                </article>

              `
              )
              .join("")}

          </div>

        </div>

      </section>
    `;


    mount
      .querySelectorAll(
        "[data-open]"
      )
      .forEach(button => {

        button.addEventListener(
          "click",
          () => {

            const index =
              Number(
                button.dataset.open
              );

            openTripModal(
              recs[index],
              req
            );

          }
        );

      });

  }


  /* =====================================================
     POST RESULT CHAT
     ===================================================== */

  function renderPostResultInput() {

    const body =
      document.getElementById(
        "aiBody"
      );

    if (!body) return;

    addBotBubble(
      'You can ask about a destination, ask which option is cheapest, or type "restart" for a new trip.'
    );
  }


  /* =====================================================
     TEXT CHAT
     ===================================================== */

  function handleUserChatInput(
    value
  ) {

    const text =
      value.trim();

    if (!text) return;

    addUserBubble(text);

    const lower =
      text.toLowerCase();


    if (
      lower.includes("restart") ||
      lower.includes("start over") ||
      lower.includes("new trip")
    ) {

      resetAndRestart();

      return;
    }


    if (
      state.step <
      STEPS.length
    ) {

      const step =
        STEPS[state.step];

      if (
        step.options
      ) {

        const match =
          step.options.find(
            option =>
              lower.includes(
                option[1]
                  .toLowerCase()
              )
          );

        if (match) {

          state.answers[
            step.key
          ] = match[1];

          clearOptions();

          state.step++;

          askStep();

          return;
        }

      }


      if (step.budget) {

        const number =
          text.match(
            /\d[\d,]*/
          );

        if (number) {

          state.answers.budget =
            Number(
              number[0]
                .replace(/,/g, "")
            );

          clearOptions();

          state.step++;

          askStep();

          return;
        }

      }


      if (step.city) {

        const city =
          CITIES.find(
            c =>
              lower.includes(
                c.toLowerCase()
              )
          );

        if (city) {

          state.answers.from =
            city;

          clearOptions();

          state.step++;

          askStep();

          return;
        }

      }


      addBotBubble(
        "Please choose one of the options above, or type an answer such as your budget or city."
      );

      return;
    }


    /* Post-result questions */

    const recommendations =
      window.travoraLastRecs;

    const request =
      window.travoraLastRequest;

    if (!recommendations) {

      addBotBubble(
        'Click "Start planning" to create your personalized trip.'
      );

      return;
    }


    const mentioned =
      recommendations.find(
        rec =>
          lower.includes(
            rec.d.name.toLowerCase()
          )
      );

    if (mentioned) {

      addBotBubble(
        `Here is your complete ${mentioned.d.name} plan.`
      );

      openTripModal(
        mentioned,
        request
      );

      return;
    }


    if (
      lower.includes("cheap") ||
      lower.includes("cheapest") ||
      lower.includes("budget")
    ) {

      const cheapest =
        [...recommendations]
          .sort(
            (a, b) =>
              a.estCost -
              b.estCost
          )[0];

      addBotBubble(
        `Your cheapest match is <strong>${cheapest.d.name}</strong> at approximately ${money(cheapest.estCost)}.`
      );

      return;
    }


    addBotBubble(
      "I can tell you more about your recommended destinations. Try asking about Manali, Goa, Munnar, Jaisalmer, or ask which one is cheapest."
    );
  }


  /* =====================================================
     TRIP MODAL
     ===================================================== */

  function openTripModal(
    recommendation,
    request
  ) {

    const destination =
      recommendation.d;

    let modal =
      document.getElementById(
        "travoraTripModal"
      );

    if (!modal) {

      modal =
        document.createElement(
          "div"
        );

      modal.id =
        "travoraTripModal";

      modal.className =
        "trip-modal";

      document.body.appendChild(
        modal
      );

    }


    const itinerary = [];

    for (
      let day = 1;
      day <= request.days;
      day++
    ) {

      const attraction =
        destination.attractions[
          (day - 1) %
          destination.attractions.length
        ];

      itinerary.push(`
        <div class="itinerary-day">

          <h3>
            Day ${day}
          </h3>

          <p>
            ${
              day === 1
                ? `Arrive in ${destination.name} from ${request.from}.`
                : `Explore ${attraction.name}.`
            }
          </p>

          <p>
            ${destination.eveningActivity}
          </p>

        </div>
      `);

    }


    modal.innerHTML = `

      <div
        class="trip-modal-backdrop"
      ></div>

      <div
        class="trip-modal-dialog"
      >

        <button
          class="trip-modal-close"
          id="closeTravoraModal"
        >
          ×
        </button>


        <div
          class="trip-modal-header"
        >

          <div
            class="trip-modal-cover"
            style="
              background-image:
              url('${destination.img}')
            "
          ></div>


          <div
            class="trip-modal-header-content"
          >

            <span>
              TRAVORA AI PLAN
            </span>

            <h2>
              ${escapeHtml(
                destination.name
              )}
            </h2>

            <p>
              ${escapeHtml(
                destination.highlightActivity
              )}
            </p>

            <strong>
              Estimated:
              ${money(
                recommendation.estCost
              )}
            </strong>

          </div>

        </div>


        <div
          class="trip-modal-content"
        >

          <h3>
            Your itinerary
          </h3>

          ${itinerary.join("")}


          <h3>
            Hotels
          </h3>

          ${
            destination.hotels
              .map(
                hotel => `
                  <div
                    class="hotel-card"
                  >

                    <h4>
                      ${escapeHtml(
                        hotel.name
                      )}
                    </h4>

                    <p>
                      ⭐ ${hotel.rating}
                    </p>

                    <strong>
                      ${money(
                        hotel.price
                      )}
                      / night
                    </strong>

                    <p>
                      ${hotel.amenities.join(
                        " • "
                      )}
                    </p>

                  </div>
                `
              )
              .join("")
          }


          <h3>
            Places to visit
          </h3>

          <div
            class="attraction-grid"
          >

            ${
              destination.attractions
                .map(
                  attraction => `
                    <article
                      class="attraction-card"
                    >

                      <div
                        class="attraction-img"
                        style="
                          background-image:
                          url('${attraction.img}')
                        "
                      ></div>

                      <div
                        class="attraction-body"
                      >

                        <h3>
                          ${escapeHtml(
                            attraction.name
                          )}
                        </h3>

                        <p>
                          ${escapeHtml(
                            attraction.desc
                          )}
                        </p>

                      </div>

                    </article>
                  `
                )
                .join("")
            }

          </div>


          <h3>
            Packing list
          </h3>

          <ul>
            ${
              destination.packing
                .map(
                  item =>
                    `<li>${escapeHtml(item)}</li>`
                )
                .join("")
            }
          </ul>


          <h3>
            Food to try
          </h3>

          <ul>
            ${
              destination.food
                .map(
                  item =>
                    `<li>${escapeHtml(item)}</li>`
                )
                .join("")
            }
          </ul>

        </div>

      </div>
    `;


    document
      .getElementById(
        "closeTravoraModal"
      )
      ?.addEventListener(
        "click",
        () =>
          modal.classList.remove(
            "open"
          )
      );


    modal
      .querySelector(
        ".trip-modal-backdrop"
      )
      ?.addEventListener(
        "click",
        () =>
          modal.classList.remove(
            "open"
          )
      );


    modal.classList.add(
      "open"
    );
  }


  /* =====================================================
     RESET
     ===================================================== */

  function resetAndRestart() {

    state.step = 0;
    state.answers = {};
    state.started = false;

    const body =
      document.getElementById(
        "aiBody"
      );

    const results =
      document.getElementById(
        "ai-results-mount"
      );

    if (body) {
      body.innerHTML = "";
    }

    if (results) {
      results.innerHTML = "";
    }

    startConversation();
  }


  /* =====================================================
     START
     ===================================================== */

  function startConversation() {

    if (state.started) {
      return;
    }

    state.started = true;

    const progress =
      document.getElementById(
        "aiProgressRow"
      );

    if (progress) {
      progress.style.display =
        "flex";
    }

    askStep();
  }


  /* =====================================================
     REACT INITIALIZATION
     ===================================================== */

  function initTravoraAI() {

    const card =
      document.getElementById(
        "aiCard"
      );

    const startButton =
      document.getElementById(
        "aiStartBtn"
      );

    const inputRow =
      document.getElementById(
        "aiInputRow"
      );

    const input =
      document.getElementById(
        "aiText"
      );

    const sendButton =
      document.getElementById(
        "aiSend"
      );


    if (
      !card ||
      !startButton ||
      !inputRow ||
      !input ||
      !sendButton
    ) {
      return;
    }


    if (
      state.initialized
    ) {
      return;
    }

    state.initialized = true;


    startButton.addEventListener(
      "click",
      startConversation
    );


    inputRow.style.display =
      "flex";


    function submit() {

      const value =
        input.value.trim();

      if (!value) {
        return;
      }

      input.value = "";

      handleUserChatInput(
        value
      );
    }


    sendButton.addEventListener(
      "click",
      submit
    );


    input.addEventListener(
      "keydown",
      event => {

        if (
          event.key ===
          "Enter"
        ) {

          event.preventDefault();

          submit();

        }

      }
    );

  }


  /* =====================================================
     GLOBAL API
     ===================================================== */

  window.TravoraAI = {
    init: initTravoraAI,
    reset: resetAndRestart
  };


})();


/* =========================================================
   REACT EXPORT
   ========================================================= */

export function initTravoraAI() {

  if (
    window.TravoraAI
  ) {

    window.TravoraAI.init();

  }

}