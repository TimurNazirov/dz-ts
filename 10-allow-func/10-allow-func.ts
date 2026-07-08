class User {
  @allowFunc((a: number) => a > 0)
  age: number = 30;
}

function allowFunc(fn: (val: any) => boolean) {
  return function (target: any, propertyKey: string): void {
    const initialSetter = function (this: any, defaultValue: any) {
      let value = defaultValue;

      const setter = function (newValue: any) {
        if (fn(newValue)) {
          value = newValue;
        }
      };
      const getter = function () {
        return value;
      };

      Object.defineProperty(this, propertyKey, {
        set: setter,
        get: getter,
        enumerable: true,
        configurable: true,
      });
    };

    Object.defineProperty(target, propertyKey, {
      set: initialSetter,
      configurable: true,
    });
  };
}

const person = new User();
console.log(person.age); // 30

person.age = 0;
console.log(person.age); // 30

person.age = 20;
console.log(person.age); // 20
