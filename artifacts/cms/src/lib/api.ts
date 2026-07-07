const BASE = "/api/cms";

export function getToken(): string | null {
  return localStorage.getItem("cms_token");
}
export function setToken(t: string) {
  localStorage.setItem("cms_token", t);
}
export function clearToken() {
  localStorage.removeItem("cms_token");
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401) {
    clearToken();
    window.location.href = "/cms/";
    throw new Error("Unauthorized");
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error ?? res.statusText);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  login: (u: string, p: string) => request<{ token: string }>("POST", "/auth/login", { username: u, password: p }),

  destinations: {
    list: () => request<Record<string, unknown>[]>("GET", "/destinations"),
    get: (id: number) => request<Record<string, unknown>>("GET", `/destinations/${id}`),
    create: (d: Record<string, unknown>) => request<Record<string, unknown>>("POST", "/destinations", d),
    update: (id: number, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/destinations/${id}`, d),
    delete: (id: number) => request<void>("DELETE", `/destinations/${id}`),
  },
  countries: {
    list: () => request<Record<string, unknown>[]>("GET", "/countries"),
    get: (id: number) => request<Record<string, unknown>>("GET", `/countries/${id}`),
    create: (d: Record<string, unknown>) => request<Record<string, unknown>>("POST", "/countries", d),
    update: (id: number, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/countries/${id}`, d),
    delete: (id: number) => request<void>("DELETE", `/countries/${id}`),
    toggleStatus: (id: number) => request<Record<string, unknown>>("PATCH", `/countries/${id}/status`),
    toggleFeatured: (id: number) => request<Record<string, unknown>>("PATCH", `/countries/${id}/featured`),
  },
  cities: {
    list: () => request<Record<string, unknown>[]>("GET", "/cities"),
    get: (id: number) => request<Record<string, unknown>>("GET", `/cities/${id}`),
    create: (d: Record<string, unknown>) => request<Record<string, unknown>>("POST", "/cities", d),
    update: (id: number, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/cities/${id}`, d),
    delete: (id: number) => request<void>("DELETE", `/cities/${id}`),
    toggleStatus: (id: number) => request<Record<string, unknown>>("PATCH", `/cities/${id}/status`),
  },
  resources: {
    list: () => request<Record<string, unknown>[]>("GET", "/resources"),
    get: (id: number) => request<Record<string, unknown>>("GET", `/resources/${id}`),
    create: (d: Record<string, unknown>) => request<Record<string, unknown>>("POST", "/resources", d),
    update: (id: number, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/resources/${id}`, d),
    delete: (id: number) => request<void>("DELETE", `/resources/${id}`),
    toggleStatus: (id: number) => request<Record<string, unknown>>("PATCH", `/resources/${id}/status`),
  },
  experiences: {
    list: () => request<Record<string, unknown>[]>("GET", "/experiences"),
    get: (id: number) => request<Record<string, unknown>>("GET", `/experiences/${id}`),
    create: (d: Record<string, unknown>) => request<Record<string, unknown>>("POST", "/experiences", d),
    update: (id: number, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/experiences/${id}`, d),
    delete: (id: number) => request<void>("DELETE", `/experiences/${id}`),
    toggleStatus: (id: number) => request<Record<string, unknown>>("PATCH", `/experiences/${id}/status`),
  },
  accommodations: {
    list: () => request<Record<string, unknown>[]>("GET", "/accommodations"),
    get: (id: number) => request<Record<string, unknown>>("GET", `/accommodations/${id}`),
    create: (d: Record<string, unknown>) => request<Record<string, unknown>>("POST", "/accommodations", d),
    update: (id: number, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/accommodations/${id}`, d),
    delete: (id: number) => request<void>("DELETE", `/accommodations/${id}`),
    toggleStatus: (id: number) => request<Record<string, unknown>>("PATCH", `/accommodations/${id}/status`),
  },
  umrahHotels: {
    list: () => request<Record<string, unknown>[]>("GET", "/umrah-hotels"),
    get: (id: number) => request<Record<string, unknown>>("GET", `/umrah-hotels/${id}`),
    create: (d: Record<string, unknown>) => request<Record<string, unknown>>("POST", "/umrah-hotels", d),
    update: (id: number, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/umrah-hotels/${id}`, d),
    delete: (id: number) => request<void>("DELETE", `/umrah-hotels/${id}`),
  },
  faithJourney: {
    list: () => request<Record<string, unknown>[]>("GET", "/faith-journey"),
    get: (section: string) => request<Record<string, unknown>>("GET", `/faith-journey/${section}`),
    update: (section: string, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/faith-journey/${section}`, d),
  },
  tours: {
    list: () => request<Record<string, unknown>[]>("GET", "/tours"),
    get: (id: number) => request<Record<string, unknown>>("GET", `/tours/${id}`),
    create: (d: Record<string, unknown>) => request<Record<string, unknown>>("POST", "/tours", d),
    update: (id: number, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/tours/${id}`, d),
    delete: (id: number) => request<void>("DELETE", `/tours/${id}`),
    toggleStatus: (id: number) => request<Record<string, unknown>>("PATCH", `/tours/${id}/status`),
    toggleFeatured: (id: number) => request<Record<string, unknown>>("PATCH", `/tours/${id}/featured`),
  },
  packages: {
    list: () => request<Record<string, unknown>[]>("GET", "/packages"),
    get: (id: number) => request<Record<string, unknown>>("GET", `/packages/${id}`),
    create: (d: Record<string, unknown>) => request<Record<string, unknown>>("POST", "/packages", d),
    update: (id: number, d: Record<string, unknown>) => request<Record<string, unknown>>("PUT", `/packages/${id}`, d),
    delete: (id: number) => request<void>("DELETE", `/packages/${id}`),
    toggleStatus: (id: number) => request<Record<string, unknown>>("PATCH", `/packages/${id}/status`),
    toggleFeatured: (id: number) => request<Record<string, unknown>>("PATCH", `/packages/${id}/featured`),
  },
};
