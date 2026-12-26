/** Server-side REST client for Node.js 22+. */
export class OpenTenders {
  constructor(key = process.env.OPENTENDERS_API_KEY) {
    if (!key) throw Error("Set OPENTENDERS_API_KEY");
    this.key = key;
  }
  async get(endpoint, params = {}) {
    if (!/^[a-z-]+(?:\/[\w:-]+)?$/.test(endpoint))
      throw Error("Invalid endpoint");
    const url = new URL("https://opentendersapi.com/v1/" + endpoint);
    url.search = new URLSearchParams(params).toString();
    const result = await fetch(url, {
      headers: { Authorization: "Bearer " + this.key },
      redirect: "error",
      signal: AbortSignal.timeout(30000),
    });
    if (!result.ok)
      throw Object.assign(Error("OpenTenders HTTP " + result.status), {
        status: result.status,
      });
    return result.json();
  }
}
