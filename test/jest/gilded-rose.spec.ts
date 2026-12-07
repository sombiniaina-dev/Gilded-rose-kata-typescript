import { GildedRose, Item } from "@/gilded-rose";

describe("Gilded Rose", () => {
  test("normal item should decrease quality and sellIn", () => {
    const item = new Item("+5 Dexterity Vest", 15, 26);

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.sellIn).toBe(14);
    expect(item.quality).toBe(25);
  });

  test("expired item should decrease quality twice", () => {
    const item = new Item("+5 Dexterity Vest", 0, 20);

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(18);
  });

  test("quality should never be negative", () => {
    const item = new Item("+5 Dexterity Vest", 10, 0);

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.quality).toBe(0);
  });

  test("expired aged brie should increase quality twice", () => {
    const item = new Item("Aged Brie", 0, 20);

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.quality).toBe(22);
  });

  test("quality should never exceed fifty", () => {
    const item = new Item("Aged Brie", 10, 50);

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.quality).toBe(50);
  });

  test("backstage pass should increase by one when more than ten days", () => {
    const item = new Item(
      "Backstage passes to a TAFKAL80ETC concert",
      15,
      20
    );

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.quality).toBe(21);
  });

  test("backstage pass should increase by two when ten days or less", () => {
    const item = new Item(
      "Backstage passes to a TAFKAL80ETC concert",
      10,
      20
    );

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.quality).toBe(22);
  });

  test("backstage pass should increase by three when five days or less", () => {
    const item = new Item(
      "Backstage passes to a TAFKAL80ETC concert",
      5,
      20
    );

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.quality).toBe(23);
  });

  test("backstage pass should drop to zero after concert", () => {
    const item = new Item(
      "Backstage passes to a TAFKAL80ETC concert",
      0,
      20
    );

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.quality).toBe(0);
  });

  test("sulfuras should never change", () => {
    const item = new Item(
      "Sulfuras, Hand of Ragnaros",
      0,
      80
    );

    const app = new GildedRose([item]);
    app.updateQuality();

    expect(item.sellIn).toBe(0);
    expect(item.quality).toBe(80);
  });
});