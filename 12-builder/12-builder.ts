//
// ДОМАШНЕЕ ЗАДАНИЕ
//
class RequestBuilder {
  constructor() {
    this.reset();
  }

  reset() {
    this.url = "";
    this.method = "GET";
    this.headers = {};
    this.body = null;
    return this;
  }

  setUrl(url) {
    this.url = url;
    return this;
  }

  setMethod(method) {
    this.method = method.toUpperCase();
    return this;
  }

  addHeader(headers) {
    this.headers = { ...this.headers, ...headers };
    return this;
  }

  setBody(body) {
    if (
      body &&
      typeof body === "object" &&
      !(body instanceof FormData) &&
      !(body instanceof Blob)
    ) {
      this.body = JSON.stringify(body);

      if (!this.headers["Content-Type"]) {
        this.addHeader({ "Content-Type": "application/json" });
      }
    } else {
      this.body = body;
    }
    return this;
  }

  async exec() {
    if (!this.url) {
      throw new Error("URL не указан");
    }
    const options = {
      method: this.method,
      headers: this.headers,
    };

    if (this.body && this.method !== "GET" && this.method !== "HEAD") {
      options.body = this.body;
    }

    try {
      const response = await fetch(this.url, options);

      if (!response.ok) {
        throw new Error(`${response.status}`);
      }

      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      }

      return await response.text();
    } catch (error) {
      console.error("Ошибка при выполнении запроса");
      throw error;
    }
  }
}
