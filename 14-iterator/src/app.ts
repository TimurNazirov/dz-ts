interface IItem {
  id: number;
  date: string;
  title: string;
}

// интерфейс итератора
interface IIterator<T> {
  current(): T | undefined;
  next(): T | undefined;
  hasNext(): boolean;
  reset(): void;
}

class ItemCollection {
  private items: IItem[] = [];

  public addItem(item: IItem): void {
    this.items.push(item);
  }

  public getItems(): IItem[] {
    // возвращаем копию, чтобы не мутирвоать исходный список напрямую
    return [...this.items];
  }

  // метод по ID
  public getIdIterator(): IIterator<IItem> {
    return new IdOrderIterator(this);
  }

  // метод дял итератора по датам
  public getDateIterator(): IIterator<IItem> {
    return new DateOrderIterator(this);
  }
}

// итератор дял обхода по ID
class IdOrderIterator implements IIterator<Item> {
  private position: number = 0;
  private sortedItems: IItem[] = [];

  constructor(collection: ItemCollection) {
    this.sortedItems = collection.getItems().sort((a, b) => a.id - b.id);
  }

  public current(): IItem | undefined {
    return this.sortedItems[this.position];
  }

  public next(): IItem | undefined {
    if (this.hasnext()) {
      const item = this.sortedItems[this.position];
      this.position++;
      return item;
    }
    return undefined;
  }

  public hasNext(): boolean {
    return this.position < this.sortedItems.length;
  }

  public reset(): void {
    this.position = 0;
  }
}

// итератор дял обхода по датам
class DateOrderIterator implements Iterator<IItem> {
  private position: number = 0;
  private sortedItems: IItem[] = [];

  constructor(collection: ItemCollection) {
    this.sortedItems = collection.getItems().sort((a, b) => {
      const dateA = this.parseDate(a.date);
      const dateB = this.parseDate(b.date);
      return dateA.getTime() - dateB.getTime();
    });
  }

  private parseDate(dateStr: string): Date {
    const [day, month, year] = dateStr.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  public current(): IItem | undefined {
    return this.sortedItems[this.position];
  }

  public next(): IItem | undefined {
    if (this.hasNext()) {
      const item = this.sortedItems[this.position];
      this.position++;
      return item;
    }
    return undefined;
  }

  public hasNext(): boolean {
    return this.position < this.sortedItems.length;
  }

  public reset(): void {
    this.position = 0;
  }
}

// Создаем коллекцию и наполняем хаотичными данными
const collection = new ItemCollection();
collection.addItem({ id: 3, date: "15-05-2023", title: "Второй тест" });
collection.addItem({ id: 1, date: "01-01-2024", title: "Третий тест" });
collection.addItem({ id: 2, date: "10-02-2022", title: "Первый тест" });

// --- Тест итератора по ID ---
console.log("=== ОБХОД ПО ID ===");
const idIterator = collection.getIdIterator();
while (idIterator.hasNext()) {
  console.log(idIterator.next());
}
// Выведет объекты в порядке ID: 1, 2, 3

// --- Тест итератора по дате ---
console.log("=== ОБХОД ПО ДАТЕ ===");
const dateIterator = collection.getDateIterator();
while (dateIterator.hasNext()) {
  console.log(dateIterator.next());
}
// Выведет объекты в хронологическом порядке: 10-02-2022, 15-05-2023, 01-01-2024
