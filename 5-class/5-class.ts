interface MapEntry {
  key: number | string;
  value: any;
}

class MyMap {
  private buckets: MapEntry[][];
  private bucketSize = 10;

  constructor() {
    this.buckets = Array.from({ length: this.bucketSize }, () => []);
  }

  private hash(key: number | string): number {
    if (typeof key == "number") {
      return Math.abs(key) % this.bucketSize;
    }
    let hashValue = 0;
    for (let i = 0; i < key.length; i++) {
      hashValue += key.charCodeAt(i);
    }
    return hashValue % this.bucketSize;
  }

  set(key: string | number, value: any): void {
    const bucket = this.buckets[this.hash(key)];
    const foundEntry = bucket.find((entry) => entry.key === key);
    if (foundEntry) {
      foundEntry.value = value;
    } else {
      bucket.push({ key, value });
    }
  }

  get(key: string | number): any {
    const bucket = this.buckets[this.hash(key)];

    const foundEntry = bucket.find((entry) => entry.key === key);
    if (foundEntry) {
      return foundEntry.value;
    } else {
      return undefined;
    }
  }

  delete(key: string | number): void {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    this.buckets[index] = bucket.filter((entry) => entry.key !== key);
  }

  clear(): void {
    this.buckets = Array.from({ length: this.bucketSize }, () => []);
  }
}
