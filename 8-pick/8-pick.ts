const user = {
  name: "Vasiliy",
  age: 8,
  skills: ["typescript", "javascript"],
};

function pickObjectKeys<T, K extends keyof T>(obj: T, key: K[]) {
  const res = {} as Pick<T, K>;

  key.forEach((key) => {
    res[key] = obj[key];
  });

  return res;
}

const res = pickObjectKeys(user, ["age", "skills"]);
console.log(res);
/*
{
  age: 8,
  skills: ['typescript', 'javascript']
}
*/
