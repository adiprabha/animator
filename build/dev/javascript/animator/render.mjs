//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
  setStyledDrawing as set_styled_drawing,
} from "./canvas.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import {
  Arc,
  Bezier,
  Circle,
  Colored,
  Curve,
  Filled,
  Hsl,
  Line,
  Point,
  Polygon,
  Rgb,
} from "./shape.mjs";
import * as $trig from "./trig.mjs";

export { reset_clock, set_drawing, set_speed, set_styled_drawing };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

export class StyledPath extends $CustomType {
  constructor(path, fill) {
    super();
    this.path = path;
    this.fill = fill;
  }
}
export const StyledPath$StyledPath = (path, fill) => new StyledPath(path, fill);
export const StyledPath$isStyledPath = (value) => value instanceof StyledPath;
export const StyledPath$StyledPath$path = (value) => value.path;
export const StyledPath$StyledPath$0 = (value) => value.path;
export const StyledPath$StyledPath$fill = (value) => value.fill;
export const StyledPath$StyledPath$1 = (value) => value.fill;

const curve_segments = 48;

const max_arc_segments = 720;

const degrees_per_segment = 3.0;

function css_color(color) {
  if (color instanceof Hsl) {
    let hue = color.hue;
    let saturation = color.saturation;
    let lightness = color.lightness;
    return ((((("hsl(" + $int.to_string(((hue % 360) + 360) % 360)) + ", ") + $int.to_string(
      $int.clamp(saturation, 0, 100),
    )) + "%, ") + $int.to_string($int.clamp(lightness, 0, 100))) + "%)";
  } else {
    let red = color.red;
    let green = color.green;
    let blue = color.blue;
    return ((((("rgb(" + $int.to_string($int.clamp(red, 0, 255))) + ", ") + $int.to_string(
      $int.clamp(green, 0, 255),
    )) + ", ") + $int.to_string($int.clamp(blue, 0, 255))) + ")";
  }
}

function stroke_color(loop$shape, loop$default) {
  while (true) {
    let shape = loop$shape;
    let default$ = loop$default;
    if (shape instanceof Colored) {
      let color = shape.color;
      return css_color(color);
    } else if (shape instanceof Filled) {
      let inner = shape.shape;
      loop$shape = inner;
      loop$default = default$;
    } else {
      return default$;
    }
  }
}

function close(points, last) {
  if (points instanceof $Empty) {
    return listPrepend(last, $List$Empty$const);
  } else {
    let p = points.head;
    let rest = points.tail;
    return listPrepend(p, close(rest, last));
  }
}

function blend(terms) {
  if (terms instanceof $Empty) {
    return new Point(0.0, 0.0);
  } else {
    let rest = terms.tail;
    let weight = terms.head[0];
    let p = terms.head[1];
    let sum = blend(rest);
    return new Point(sum.x + (weight * p.x), sum.y + (weight * p.y));
  }
}

function sample_from(loop$i, loop$n, loop$at, loop$acc) {
  while (true) {
    let i = loop$i;
    let n = loop$n;
    let at = loop$at;
    let acc = loop$acc;
    let $ = i < 0;
    if ($) {
      return acc;
    } else {
      loop$i = i - 1;
      loop$n = n;
      loop$at = at;
      loop$acc = listPrepend(
        at(divideFloat($int.to_float(i), $int.to_float(n))),
        acc,
      );
    }
  }
}

function sample(n, at) {
  return sample_from(n, n, at, $List$Empty$const);
}

function arc_points(center, radius, from, to) {
  let sweep = to - from;
  let _block;
  let _pipe = $float.round(
    divideFloat($float.absolute_value(sweep), degrees_per_segment),
  );
  _block = $int.clamp(_pipe, 2, max_arc_segments);
  let segments = _block;
  return sample(
    segments,
    (t) => {
      let angle = from + (sweep * t);
      return new Point(
        center.x + (radius * $trig.cos_degrees(angle)),
        center.y + (radius * $trig.sin_degrees(angle)),
      );
    },
  );
}

function outline(loop$shape) {
  while (true) {
    let shape = loop$shape;
    if (shape instanceof Line) {
      let a = shape.start;
      let b = shape.end;
      return listPrepend(a, listPrepend(b, $List$Empty$const));
    } else if (shape instanceof Circle) {
      let center = shape.center;
      let radius = shape.radius;
      return arc_points(center, radius, 0.0, 360.0);
    } else if (shape instanceof Arc) {
      let center = shape.center;
      let radius = shape.radius;
      let from = shape.from;
      let to = shape.to;
      return arc_points(center, radius, from, to);
    } else if (shape instanceof Curve) {
      let a = shape.start;
      let c = shape.control;
      let b = shape.end;
      return sample(
        curve_segments,
        (t) => {
          let s = 1.0 - t;
          return blend(
            listPrepend(
              [s * s, a],
              listPrepend(
                [(2.0 * s) * t, c],
                listPrepend([t * t, b], $List$Empty$const),
              ),
            ),
          );
        },
      );
    } else if (shape instanceof Bezier) {
      let a = shape.start;
      let c1 = shape.control1;
      let c2 = shape.control2;
      let b = shape.end;
      return sample(
        curve_segments,
        (t) => {
          let s = 1.0 - t;
          return blend(
            listPrepend(
              [(s * s) * s, a],
              listPrepend(
                [((3.0 * s) * s) * t, c1],
                listPrepend(
                  [((3.0 * s) * t) * t, c2],
                  listPrepend([(t * t) * t, b], $List$Empty$const),
                ),
              ),
            ),
          );
        },
      );
    } else if (shape instanceof Polygon) {
      let $ = shape.points;
      if ($ instanceof $Empty) {
        return $List$Empty$const;
      } else {
        let first = $.head;
        let rest = $.tail;
        return listPrepend(first, close(rest, first));
      }
    } else if (shape instanceof Colored) {
      let inner = shape.shape;
      loop$shape = inner;
    } else {
      let inner = shape.shape;
      loop$shape = inner;
    }
  }
}

/**
 * The path as the canvas draws it. Its stroke is `color`, unless the path's
 * shape is Colored.
 */
export function render_path(path, color) {
  return new RenderPath(
    outline(path.shape),
    path.thickness,
    stroke_color(path.shape, color),
    path.start,
    path.end,
  );
}

function fill_color(loop$shape) {
  while (true) {
    let shape = loop$shape;
    if (shape instanceof Colored) {
      let inner = shape.shape;
      loop$shape = inner;
    } else if (shape instanceof Filled) {
      let color = shape.color;
      return css_color(color);
    } else {
      return "";
    }
  }
}

/**
 * render_path, along with the fill color of a Filled shape.
 */
export function render_styled(path, color) {
  return new StyledPath(render_path(path, color), fill_color(path.shape));
}
