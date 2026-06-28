class User {
  @allowFunc((a: number) => a > 0)
  age: number = 30;
}

function allowFunc(fn: (val: any) => boolean) {
  return function (target: any, propertyKey: string): void {
    let value: number;
    const setter = function (newValue: number) {
      if (fn(newValue)) {
        value = newValue;
      }
    };
    const getter = function () {
      return value;
    };
    Object.defineProperty(target, propertyKey, {
      set: setter,
      get: getter,
    });
  };
}

const person = new User();
console.log(person.age); // 30

person.age = 0;
console.log(person.age); // 30

person.age = 20;
console.log(person.age); // 20
