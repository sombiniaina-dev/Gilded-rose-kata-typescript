export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  constructor(public items: Item[]) {}

  updateQuality(): Item[] {
    for (const item of this.items) {
      switch (item.name) {
        case "Aged Brie":
          this.updateAgedBrie(item);
          this.clampQuality(item);
          this.decreaseSellIn(item);
          break;

        case "Backstage passes to a TAFKAL80ETC concert":
          this.updateBackstagePass(item);
          this.clampQuality(item);
          this.decreaseSellIn(item);
          break;

        case "Sulfuras, Hand of Ragnaros":
          break;

        default:
          this.updateNormalItem(item);
          this.clampQuality(item);
          this.decreaseSellIn(item);
      }
    }
    return this.items;
  }

  private updateAgedBrie(item: Item): void {
    if (item.sellIn <= 0) {
      item.quality += 2;
    } else {
      item.quality += 1;
    }
  }

  private updateBackstagePass(item: Item): void {
    if (item.sellIn > 10) {
      item.quality += 1;
    } else if (item.sellIn >= 6) {
      item.quality += 2;
    } else if (item.sellIn > 0) {
      item.quality += 3;
    } else {
      item.quality = 0;
    }
  }

  private updateNormalItem(item: Item): void {
    if (item.sellIn <= 0) {
      item.quality -= 2;
    } else {
      item.quality -= 1;
    }

    if (item.quality > 50) {
      item.quality = 50;
    } else if (item.quality < 0) {
      item.quality = 0;
    }
  }

  private clampQuality(item: Item): void {
    if (item.quality > 50) {
      item.quality = 50;
    }

    if (item.quality < 0) {
      item.quality = 0;
    }
  }

  private decreaseSellIn(item: Item): void {
    item.sellIn--;
  }
}