//# sourceMappingURL=data.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  CustomType as $CustomType,
  isEqual,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(current, drawings) {
    super();
    this.current = current;
    this.drawings = drawings;
  }
}
export const Library$Library = (current, drawings) =>
  new Library(current, drawings);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$current = (value) => value.current;
export const Library$Library$0 = (value) => value.current;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$1 = (value) => value.drawings;

const field_separator = "\u{1F}";

const record_separator = "\u{1E}";

const storage_key = "animator-library";

export function default$() {
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    return new Library("", $List$Empty$const);
  } else {
    let name = $.head[0];
    return new Library(name, $examples.all);
  }
}

function decode(text) {
  let $ = $string.split(text, record_separator);
  if ($ instanceof $Empty) {
    return default$();
  } else {
    let current = $.head;
    let records = $.tail;
    let drawings = $list.filter_map(
      records,
      (_capture) => { return $string.split_once(_capture, field_separator); },
    );
    let $1 = $list.key_find(drawings, current);
    if (drawings instanceof $Empty) {
      return default$();
    } else if ($1 instanceof Ok) {
      return new Library(current, drawings);
    } else {
      let first = drawings.head[0];
      return new Library(first, drawings);
    }
  }
}

function with_new_examples(library) {
  let missing = $list.filter(
    $examples.all,
    (example) => {
      return isEqual(
        $list.key_find(library.drawings, example[0]),
        new Error(undefined)
      );
    },
  );
  return new Library(library.current, $list.append(library.drawings, missing));
}

export function load() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let text = $[0];
    return with_new_examples(decode(text));
  } else {
    return default$();
  }
}

export function save(library) {
  let records = $list.map(
    library.drawings,
    (drawing) => {
      return ((record_separator + drawing[0]) + field_separator) + drawing[1];
    },
  );
  return storage_set(storage_key, library.current + $string.concat(records));
}

export function source(library, name) {
  return $list.key_find(library.drawings, name);
}

export function set_source(library, name, source) {
  return new Library(
    library.current,
    $list.key_set(library.drawings, name, source),
  );
}

export function open(library, name) {
  return new Library(name, library.drawings);
}
