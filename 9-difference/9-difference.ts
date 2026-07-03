interface IA {
  a: number;
  b: string;
}

interface IB {
  a: number;
  c: boolean;
}

let a: IA = { a: 5, b: "" };
let b: IB = { a: 10, c: true };

interface IDifference {
  b: string;
}

function difference<T extends object, U extends object>(
  objA: T,
  objB: U,
): Omit<T, keyof U> {
  let result: any = {};

  for (let key in objA) {
    if (!(key in objB)) {
      result[key] = objA[key];
    }
  }

  return result as Omit<T, keyof U>;
}

let v0: IDifference = difference(a, b);
