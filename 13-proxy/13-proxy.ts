class RequestAPI {
  url: string = "https://dummyjson.com/products/";
  getId(id: number) {
    fetch(`${this.url}${id}`)
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
  }
}

const api = new RequestAPI();

const apiProxy = new Proxy(api, {
  get(target, prop) {
    if (typeof target[prop as keyof RequestAPI] === "function") {
      return function (id: number) {
        if (id < 10) {
          (target[prop as keyof RequestAPI] as Function)(id);
        } else {
          throw new Error("ID должен быть меньше 10");
        }
      };
    }
    return target[prop as keyof RequestAPI];
  },
});

apiProxy.getId(5);
apiProxy.getId(12);
