//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "color_wheel",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 12 + shape_slider / 2\n  let center = Point(0, 0)\n  let spokes =\n    list.map(list.range(0, n - 1), fn(i) {\n      let angle = i * 360 / n\n      let spoke = Line(polar(center, 80, angle), polar(center, 400, angle))\n      Path(Colored(spoke, Hsl(angle, 90, 60)), i, i + 10, 6)\n    })\n  [\n    Path(Colored(Circle(center, 440), Hsl(0, 0, 80)), 0, n + 10, 3),\n    Path(Filled(Circle(center, 50), Hsl(shape_slider * 3, 90, 60)), n, n + 10, 0),\n    ..spokes\n  ]\n}\n",
          ],
          listPrepend(
            [
              "flower",
              "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 5 + shape_slider / 10\n  let center = Point(0, 60)\n  let petals =\n    list.map(list.range(0, n - 1), fn(i) {\n      let angle = i * 360 / n - 90\n      let color = Hsl(300 + i * 70 / n, 80, 65)\n      // A Bezier that ends where it starts is a loop: a petal.\n      let petal =\n        Bezier(\n          center,\n          polar(center, 560, angle - 30),\n          polar(center, 560, angle + 30),\n          center,\n        )\n      Path(Filled(Colored(petal, Hsl(320, 60, 35)), color), 12 + i * 3, 24 + i * 3, 3)\n    })\n  let stem = Curve(Point(-60, 500), Point(60, 300), center)\n  list.flatten([\n    [Path(Colored(stem, Hsl(120, 60, 40)), 0, 12, 10)],\n    petals,\n    [Path(Filled(Circle(center, 55), Hsl(45, 95, 60)), 12 + n * 3, 22 + n * 3, 0)],\n  ])\n}\n",
            ],
            listPrepend(
              [
                "rose",
                "fn draw(shape_slider: Int) -> List(Path) {\n  let k = 2 + shape_slider / 15\n  list.map(list.range(0, 359), fn(i) {\n    let segment = Line(rose(i, k), rose(i + 1, k))\n    Path(Colored(segment, Hsl(i * 2, 85, 60)), i / 4, i / 4 + 1, 3)\n  })\n}\n\n// The point at `degrees` on a rose curve with 2 * k petals. cos is 1000 times\n// too big, so divide by 1000 after multiplying.\nfn rose(degrees: Int, k: Int) -> Point {\n  let radius = 90 + 340 * abs(cos(degrees * k)) / 1000\n  polar(Point(0, 0), radius, degrees)\n}\n",
              ],
              listPrepend(
                [
                  "sunset",
                  "fn draw(shape_slider: Int) -> List(Path) {\n  let sun = Point(0, 100 - shape_slider * 4)\n  let sky = Polygon([Point(-500, -500), Point(500, -500), Point(500, 150), Point(-500, 150)])\n  let sea = Polygon([Point(-500, 150), Point(500, 150), Point(500, 500), Point(-500, 500)])\n  let hills =\n    Polygon([\n      Point(-500, 150), Point(-330, 20), Point(-190, 110), Point(-60, 60),\n      Point(40, 150),\n    ])\n  let rays =\n    list.map(list.range(0, 11), fn(i) {\n      let ray = Line(polar(sun, 150, i * 30), polar(sun, 210, i * 30))\n      Path(Colored(ray, Hsl(45, 100, 70)), 10 + i, 14 + i, 5)\n    })\n  let waves =\n    list.map(list.range(0, 5), fn(i) {\n      let y = 200 + i * 50\n      let wave = Curve(Point(-140 - i * 30, y), Point(0, y + 30), Point(140 + i * 30, y))\n      Path(Colored(wave, Hsl(35, 90, 75)), 22 + i * 2, 28 + i * 2, 4)\n    })\n  list.flatten([\n    [\n      Path(Filled(sky, Hsl(280 - shape_slider, 60, 15 + shape_slider / 4)), 0, 8, 0),\n      Path(Filled(Colored(Circle(sun, 120), Hsl(40, 100, 60)), Hsl(25, 100, 55)), 4, 16, 4),\n    ],\n    rays,\n    [\n      Path(Filled(sea, Hsl(215, 70, 22)), 0, 8, 0),\n      Path(Filled(Colored(hills, Hsl(260, 40, 30)), Hsl(260, 45, 14)), 8, 20, 3),\n      Path(Colored(Arc(Point(330, -330), 60, 200, 340), Hsl(0, 0, 85)), 20, 26, 3),\n      Path(Colored(Arc(Point(240, -280), 40, 200, 340), Hsl(0, 0, 85)), 22, 28, 3),\n    ],\n    waves,\n  ])\n}\n",
                ],
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  ),
);
