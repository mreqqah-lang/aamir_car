import { getStore } from "@netlify/blobs";

const DEFAULT_DATA = {
  car: {
    make: "Hyundai",
    model: "Creta",
    year: "2024",
    plate: "",
    km: 72000,
    image: "",
    profile: { fuelType: "" }
  },
  maintenance: [],
  parts: [],
  fuel: [],
  documents: [],
  shops: [],
  washes: [],
  fines: [],
  invoices: [],
  statusItems: [
    "زيت المحرك",
    "فلتر الزيت",
    "فلتر الهواء",
    "فلتر المكيف",
    "البطارية",
    "الكفرات"
  ]
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store, no-cache, must-revalidate"
    }
  });
}

export default async (request) => {
  const store = getStore({ name: "car-log", consistency: "strong" });
  const method = request.method.toUpperCase();

  if (method === "GET") {
    const saved = await store.get("shared-data", {
      type: "json",
      consistency: "strong"
    });
    return json(saved ?? DEFAULT_DATA);
  }

  if (method === "POST") {
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ success: false, error: "Invalid JSON" }, 400);
    }

    if (!body || typeof body !== "object" || !body.car) {
      return json({ success: false, error: "Invalid car log data" }, 400);
    }

    await store.setJSON("shared-data", body);
    return json({ success: true });
  }

  return json({ success: false, error: "Method not allowed" }, 405);
};

export const config = {
  path: "/api/data"
};
