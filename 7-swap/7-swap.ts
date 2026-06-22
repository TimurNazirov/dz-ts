// ДОМАШНЕЕ ЗАДАНИЕ

const obj: Record<string, number> = {
  a: 1,
  b: 2,
};

function swapKeysAndValues<
  K extends string | number | symbol,
  V extends number | string | symbol,
>(targetObj: Record<K, V>) {
  const result = {} as Record<string, K>;

  for (const key in targetObj) {
    if (Object.prototype.hasOwnProperty.call(targetObj, key)) {
      const value = targetObj[key];
      result[String(value)] = key;
    }
  }
  return result;
}

const res = swapKeysAndValues(obj);
/*
{
  1: 'a',
  2: 'b'
}
*/
