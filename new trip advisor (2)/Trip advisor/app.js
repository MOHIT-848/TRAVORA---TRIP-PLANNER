/* =========================================================
   TRAVORA — shared app logic
   Data layer is localStorage-backed. Every page includes
   this file first.
   ========================================================= */

const DB = {
  KEYS: {
    user: "travora_user",
    users: "travora_users",
    trips: "travora_trips",
    expenses: "travora_expenses",
    packing: "travora_packing",
  },

  read(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  write(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  },

  currentUser() {
    return this.read(this.KEYS.user, null);
  },
  setCurrentUser(u) {
    this.write(this.KEYS.user, u);
  },
  logout() {
    localStorage.removeItem(this.KEYS.user);
    location.href = "login.html";
  },

  allUsers() {
    return this.read(this.KEYS.users, []);
  },
  registerUser(u) {
    const users = this.allUsers();
    users.push(u);
    this.write(this.KEYS.users, users);
  },
  findUser(email) {
    return this.allUsers().find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );
  },

  trips() {
    return this.read(this.KEYS.trips, seedTrips());
  },
  saveTrips(t) {
    this.write(this.KEYS.trips, t);
  },

  expenses() {
    return this.read(this.KEYS.expenses, seedExpenses());
  },
  saveExpenses(e) {
    this.write(this.KEYS.expenses, e);
  },

  packing() {
    return this.read(this.KEYS.packing, seedPacking());
  },
  savePacking(p) {
    this.write(this.KEYS.packing, p);
  },
};

/* ---------- seed data so the app never looks empty on first run ---------- */
function seedTrips() {
  const t = [
    {
      id: uid(),
      name: "Kyoto Autumn Loop",
      destination: "Kyoto, Japan",
      start: "2026-11-02",
      end: "2026-11-10",
      budget: 2400,
      travelers: 2,
      status: "upcoming",
      progress: 70,
      cover:
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600",
      transport: "Flight + Rail",
      accommodation: "Ryokan",
      purpose: "Leisure",
      notes: "Book fall foliage tour early.",
    },
    {
      id: uid(),
      name: "Lisbon Long Weekend",
      destination: "Lisbon, Portugal",
      start: "2026-09-12",
      end: "2026-09-16",
      budget: 900,
      travelers: 1,
      status: "planning",
      progress: 25,
      cover:
        "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?q=80&w=600",
      transport: "Flight",
      accommodation: "Boutique Hotel",
      purpose: "Solo",
      notes: "Check Fado show schedule.",
    },
    {
      id: uid(),
      name: "Banff Ridge Trek",
      destination: "Banff, Canada",
      start: "2026-07-01",
      end: "2026-07-06",
      budget: 1600,
      travelers: 3,
      status: "done",
      progress: 100,
      cover:
        "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=600",
      transport: "Car Rental",
      accommodation: "Cabin",
      purpose: "Adventure",
      notes: "Bring bear spray + layers.",
    },
  ];
  localStorage.setItem(DB.KEYS.trips, JSON.stringify(t));
  return t;
}
function seedExpenses() {
  const e = [
    { id: uid(), category: "Hotel", label: "Ryokan deposit", amount: 420 },
    {
      id: uid(),
      category: "Transport",
      label: "Round-trip flights",
      amount: 780,
    },
    { id: uid(), category: "Food", label: "Dining budget (est.)", amount: 260 },
    {
      id: uid(),
      category: "Activities",
      label: "Fushimi Inari guided walk",
      amount: 60,
    },
  ];
  localStorage.setItem(DB.KEYS.expenses, JSON.stringify(e));
  return e;
}
function seedPacking() {
  const p = [
    {
      id: uid(),
      label: "Passport & visa copies",
      category: "Documents",
      done: true,
    },
    {
      id: uid(),
      label: "Universal adapter",
      category: "Electronics",
      done: true,
    },
    { id: uid(), label: "Rain layer", category: "Clothes", done: false },
    {
      id: uid(),
      label: "Motion sickness tablets",
      category: "Medicine",
      done: false,
    },
    {
      id: uid(),
      label: "Portable battery pack",
      category: "Electronics",
      done: false,
    },
  ];
  localStorage.setItem(DB.KEYS.packing, JSON.stringify(p));
  return p;
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}
function money(n) {
  return (
    "$" + Number(n).toLocaleString(undefined, { maximumFractionDigits: 0 })
  );
}
function dateShort(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/* ---------- toast ---------- */
function toast(msg, ok = true) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.innerHTML = `<span class="${ok ? "dot-ok" : "dot-err"}"></span>${msg}`;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------- nav toggle (marketing pages) ---------- */
function initNavToggle() {
  const btn = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", () => links.classList.toggle("open"));
  }
}

/* ---------- sidebar toggle (app shell) ---------- */
function initSidebarToggle() {
  const btn = document.querySelector(".mobile-topbar .btn-icon");
  const sidebar = document.querySelector(".sidebar");
  if (btn && sidebar) {
    btn.addEventListener("click", () => sidebar.classList.toggle("open"));
  }
}

/* ---------- scroll reveal (lightweight, no external lib needed) ---------- */
function initReveal() {
  const items = document.querySelectorAll("[data-aos]");
  if (!items.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("aos-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  items.forEach((i) => io.observe(i));
}

/* ---------- auth guard for app-shell pages ---------- */
function requireAuth() {
  const u = DB.currentUser();
  if (!u) {
    location.href = "login.html";
    return null;
  }
  return u;
}

function paintUserBadge() {
  const u = DB.currentUser();
  document
    .querySelectorAll(".user-name")
    .forEach((n) => (n.textContent = u ? u.name.split(" ")[0] : "Guest"));
  document
    .querySelectorAll(".user-email")
    .forEach((n) => (n.textContent = u ? u.email : ""));
}

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initSidebarToggle();
  initReveal();
  document
    .querySelectorAll("[data-logout]")
    .forEach((b) => b.addEventListener("click", () => DB.logout()));
});
