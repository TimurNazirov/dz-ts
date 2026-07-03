declare module "sort-by" {
  function sortBy(...args: string[]): (a: any, b: any) => number;

  export default sortBy;
}
