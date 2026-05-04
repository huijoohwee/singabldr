/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Pa = "128";
const _s = "300 es";
class un {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return !1;
    const n = this._listeners;
    return n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    const i = this._listeners[t];
    if (i !== void 0) {
      const s = i.indexOf(e);
      s !== -1 && i.splice(s, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const i = n.slice(0);
      for (let s = 0, a = i.length; s < a; s++)
        i[s].call(this, t);
      t.target = null;
    }
  }
}
const te = [];
for (let r = 0; r < 256; r++)
  te[r] = (r < 16 ? "0" : "") + r.toString(16);
const ir = Math.PI / 180, Or = 180 / Math.PI;
function Pe() {
  const r = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (te[r & 255] + te[r >> 8 & 255] + te[r >> 16 & 255] + te[r >> 24 & 255] + "-" + te[t & 255] + te[t >> 8 & 255] + "-" + te[t >> 16 & 15 | 64] + te[t >> 24 & 255] + "-" + te[e & 63 | 128] + te[e >> 8 & 255] + "-" + te[e >> 16 & 255] + te[e >> 24 & 255] + te[n & 255] + te[n >> 8 & 255] + te[n >> 16 & 255] + te[n >> 24 & 255]).toUpperCase();
}
function pe(r, t, e) {
  return Math.max(t, Math.min(e, r));
}
function Io(r, t) {
  return (r % t + t) % t;
}
function rr(r, t, e) {
  return (1 - e) * r + e * t;
}
function vs(r) {
  return (r & r - 1) === 0 && r !== 0;
}
function Bo(r) {
  return Math.pow(2, Math.ceil(Math.log(r) / Math.LN2));
}
function zo(r) {
  return Math.pow(2, Math.floor(Math.log(r) / Math.LN2));
}
class J {
  constructor(t = 0, e = 0) {
    this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t, e) {
    return e !== void 0 ? (console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."), this.addVectors(t, e)) : (this.x += t.x, this.y += t.y, this);
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t, e) {
    return e !== void 0 ? (console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."), this.subVectors(t, e)) : (this.x -= t.x, this.y -= t.y, this);
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, i = t.elements;
    return this.x = i[0] * e + i[3] * n + i[6], this.y = i[1] * e + i[4] * n + i[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x), this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e, n) {
    return n !== void 0 && console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."), this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    const n = Math.cos(e), i = Math.sin(e), s = this.x - t.x, a = this.y - t.y;
    return this.x = s * n - a * i + t.x, this.y = s * i + a * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
}
J.prototype.isVector2 = !0;
class ee {
  constructor() {
    this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], arguments.length > 0 && console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.");
  }
  set(t, e, n, i, s, a, o, c, l) {
    const d = this.elements;
    return d[0] = t, d[1] = i, d[2] = o, d[3] = e, d[4] = s, d[5] = c, d[6] = n, d[7] = a, d[8] = l, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[4],
      e[8],
      e[1],
      e[5],
      e[9],
      e[2],
      e[6],
      e[10]
    ), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, s = this.elements, a = n[0], o = n[3], c = n[6], l = n[1], d = n[4], h = n[7], u = n[2], f = n[5], p = n[8], x = i[0], y = i[3], g = i[6], m = i[1], S = i[4], b = i[7], w = i[2], _ = i[5], L = i[8];
    return s[0] = a * x + o * m + c * w, s[3] = a * y + o * S + c * _, s[6] = a * g + o * b + c * L, s[1] = l * x + d * m + h * w, s[4] = l * y + d * S + h * _, s[7] = l * g + d * b + h * L, s[2] = u * x + f * m + p * w, s[5] = u * y + f * S + p * _, s[8] = u * g + f * b + p * L, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], s = t[3], a = t[4], o = t[5], c = t[6], l = t[7], d = t[8];
    return e * a * d - e * o * l - n * s * d + n * o * c + i * s * l - i * a * c;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], s = t[3], a = t[4], o = t[5], c = t[6], l = t[7], d = t[8], h = d * a - o * l, u = o * c - d * s, f = l * s - a * c, p = e * h + n * u + i * f;
    if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const x = 1 / p;
    return t[0] = h * x, t[1] = (i * l - d * n) * x, t[2] = (o * n - i * a) * x, t[3] = u * x, t[4] = (d * e - i * c) * x, t[5] = (i * s - o * e) * x, t[6] = f * x, t[7] = (n * c - l * e) * x, t[8] = (a * e - n * s) * x, this;
  }
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, i, s, a, o) {
    const c = Math.cos(s), l = Math.sin(s);
    return this.set(
      n * c,
      n * l,
      -n * (c * a + l * o) + a + t,
      -i * l,
      i * c,
      -i * (-l * a + c * o) + o + e,
      0,
      0,
      1
    ), this;
  }
  scale(t, e) {
    const n = this.elements;
    return n[0] *= t, n[3] *= t, n[6] *= t, n[1] *= e, n[4] *= e, n[7] *= e, this;
  }
  rotate(t) {
    const e = Math.cos(t), n = Math.sin(t), i = this.elements, s = i[0], a = i[3], o = i[6], c = i[1], l = i[4], d = i[7];
    return i[0] = e * s + n * c, i[3] = e * a + n * l, i[6] = e * o + n * d, i[1] = -n * s + e * c, i[4] = -n * a + e * l, i[7] = -n * o + e * d, this;
  }
  translate(t, e) {
    const n = this.elements;
    return n[0] += t * n[2], n[3] += t * n[5], n[6] += t * n[8], n[1] += e * n[2], n[4] += e * n[5], n[7] += e * n[8], this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let i = 0; i < 9; i++)
      if (e[i] !== n[i]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
ee.prototype.isMatrix3 = !0;
let fn;
class In {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      fn === void 0 && (fn = document.createElementNS("http://www.w3.org/1999/xhtml", "canvas")), fn.width = t.width, fn.height = t.height;
      const n = fn.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = fn;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
}
let Uo = 0;
class ne extends un {
  constructor(t = ne.DEFAULT_IMAGE, e = ne.DEFAULT_MAPPING, n = 1001, i = 1001, s = 1006, a = 1008, o = 1023, c = 1009, l = 1, d = 3e3) {
    super(), Object.defineProperty(this, "id", { value: Uo++ }), this.uuid = Pe(), this.name = "", this.image = t, this.mipmaps = [], this.mapping = e, this.wrapS = n, this.wrapT = i, this.magFilter = s, this.minFilter = a, this.anisotropy = l, this.format = o, this.internalFormat = null, this.type = c, this.offset = new J(0, 0), this.repeat = new J(1, 1), this.center = new J(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new ee(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.encoding = d, this.version = 0, this.onUpdate = null;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.image = t.image, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.encoding = t.encoding, this;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.5,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      mapping: this.mapping,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      type: this.type,
      encoding: this.encoding,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    if (this.image !== void 0) {
      const i = this.image;
      if (i.uuid === void 0 && (i.uuid = Pe()), !e && t.images[i.uuid] === void 0) {
        let s;
        if (Array.isArray(i)) {
          s = [];
          for (let a = 0, o = i.length; a < o; a++)
            i[a].isDataTexture ? s.push(sr(i[a].image)) : s.push(sr(i[a]));
        } else
          s = sr(i);
        t.images[i.uuid] = {
          uuid: i.uuid,
          url: s
        };
      }
      n.image = i.uuid;
    }
    return e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== 300) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case 1e3:
          t.x = t.x - Math.floor(t.x);
          break;
        case 1001:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case 1e3:
          t.y = t.y - Math.floor(t.y);
          break;
        case 1001:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
}
ne.DEFAULT_IMAGE = void 0;
ne.DEFAULT_MAPPING = 300;
ne.prototype.isTexture = !0;
function sr(r) {
  return typeof HTMLImageElement < "u" && r instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && r instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && r instanceof ImageBitmap ? In.getDataURL(r) : r.data ? {
    data: Array.prototype.slice.call(r.data),
    width: r.width,
    height: r.height,
    type: r.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
class Bt {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.x = t, this.y = e, this.z = n, this.w = i;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, i) {
    return this.x = t, this.y = e, this.z = n, this.w = i, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t, e) {
    return e !== void 0 ? (console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."), this.addVectors(t, e)) : (this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this);
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t, e) {
    return e !== void 0 ? (console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."), this.subVectors(t, e)) : (this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this);
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, i = this.z, s = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * n + a[8] * i + a[12] * s, this.y = a[1] * e + a[5] * n + a[9] * i + a[13] * s, this.z = a[2] * e + a[6] * n + a[10] * i + a[14] * s, this.w = a[3] * e + a[7] * n + a[11] * i + a[15] * s, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, i, s;
    const c = t.elements, l = c[0], d = c[4], h = c[8], u = c[1], f = c[5], p = c[9], x = c[2], y = c[6], g = c[10];
    if (Math.abs(d - u) < 0.01 && Math.abs(h - x) < 0.01 && Math.abs(p - y) < 0.01) {
      if (Math.abs(d + u) < 0.1 && Math.abs(h + x) < 0.1 && Math.abs(p + y) < 0.1 && Math.abs(l + f + g - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const S = (l + 1) / 2, b = (f + 1) / 2, w = (g + 1) / 2, _ = (d + u) / 4, L = (h + x) / 4, F = (p + y) / 4;
      return S > b && S > w ? S < 0.01 ? (n = 0, i = 0.707106781, s = 0.707106781) : (n = Math.sqrt(S), i = _ / n, s = L / n) : b > w ? b < 0.01 ? (n = 0.707106781, i = 0, s = 0.707106781) : (i = Math.sqrt(b), n = _ / i, s = F / i) : w < 0.01 ? (n = 0.707106781, i = 0.707106781, s = 0) : (s = Math.sqrt(w), n = L / s, i = F / s), this.set(n, i, s, e), this;
    }
    let m = Math.sqrt((y - p) * (y - p) + (h - x) * (h - x) + (u - d) * (u - d));
    return Math.abs(m) < 1e-3 && (m = 1), this.x = (y - p) / m, this.y = (h - x) / m, this.z = (u - d) / m, this.w = Math.acos((l + f + g - 1) / 2), this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this.w = Math.max(t.w, Math.min(e.w, this.w)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this.w = Math.max(t, Math.min(e, this.w)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x), this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y), this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z), this.w = this.w < 0 ? Math.ceil(this.w) : Math.floor(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e, n) {
    return n !== void 0 && console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."), this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
}
Bt.prototype.isVector4 = !0;
class ln extends un {
  constructor(t, e, n) {
    super(), this.width = t, this.height = e, this.depth = 1, this.scissor = new Bt(0, 0, t, e), this.scissorTest = !1, this.viewport = new Bt(0, 0, t, e), n = n || {}, this.texture = new ne(void 0, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.encoding), this.texture.image = {}, this.texture.image.width = t, this.texture.image.height = e, this.texture.image.depth = 1, this.texture.generateMipmaps = n.generateMipmaps !== void 0 ? n.generateMipmaps : !1, this.texture.minFilter = n.minFilter !== void 0 ? n.minFilter : 1006, this.depthBuffer = n.depthBuffer !== void 0 ? n.depthBuffer : !0, this.stencilBuffer = n.stencilBuffer !== void 0 ? n.stencilBuffer : !1, this.depthTexture = n.depthTexture !== void 0 ? n.depthTexture : null;
  }
  setTexture(t) {
    t.image = {
      width: this.width,
      height: this.height,
      depth: this.depth
    }, this.texture = t;
  }
  setSize(t, e, n = 1) {
    (this.width !== t || this.height !== e || this.depth !== n) && (this.width = t, this.height = e, this.depth = n, this.texture.image.width = t, this.texture.image.height = e, this.texture.image.depth = n, this.dispose()), this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.width = t.width, this.height = t.height, this.depth = t.depth, this.viewport.copy(t.viewport), this.texture = t.texture.clone(), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.depthTexture = t.depthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
ln.prototype.isWebGLRenderTarget = !0;
class Go extends ln {
  constructor(t, e, n) {
    super(t, e, n), this.samples = 4;
  }
  copy(t) {
    return super.copy.call(this, t), this.samples = t.samples, this;
  }
}
Go.prototype.isWebGLMultisampleRenderTarget = !0;
class ce {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this._x = t, this._y = e, this._z = n, this._w = i;
  }
  static slerp(t, e, n, i) {
    return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."), n.slerpQuaternions(t, e, i);
  }
  static slerpFlat(t, e, n, i, s, a, o) {
    let c = n[i + 0], l = n[i + 1], d = n[i + 2], h = n[i + 3];
    const u = s[a + 0], f = s[a + 1], p = s[a + 2], x = s[a + 3];
    if (o === 0) {
      t[e + 0] = c, t[e + 1] = l, t[e + 2] = d, t[e + 3] = h;
      return;
    }
    if (o === 1) {
      t[e + 0] = u, t[e + 1] = f, t[e + 2] = p, t[e + 3] = x;
      return;
    }
    if (h !== x || c !== u || l !== f || d !== p) {
      let y = 1 - o;
      const g = c * u + l * f + d * p + h * x, m = g >= 0 ? 1 : -1, S = 1 - g * g;
      if (S > Number.EPSILON) {
        const w = Math.sqrt(S), _ = Math.atan2(w, g * m);
        y = Math.sin(y * _) / w, o = Math.sin(o * _) / w;
      }
      const b = o * m;
      if (c = c * y + u * b, l = l * y + f * b, d = d * y + p * b, h = h * y + x * b, y === 1 - o) {
        const w = 1 / Math.sqrt(c * c + l * l + d * d + h * h);
        c *= w, l *= w, d *= w, h *= w;
      }
    }
    t[e] = c, t[e + 1] = l, t[e + 2] = d, t[e + 3] = h;
  }
  static multiplyQuaternionsFlat(t, e, n, i, s, a) {
    const o = n[i], c = n[i + 1], l = n[i + 2], d = n[i + 3], h = s[a], u = s[a + 1], f = s[a + 2], p = s[a + 3];
    return t[e] = o * p + d * h + c * f - l * u, t[e + 1] = c * p + d * u + l * h - o * f, t[e + 2] = l * p + d * f + o * u - c * h, t[e + 3] = d * p - o * h - c * u - l * f, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, i) {
    return this._x = t, this._y = e, this._z = n, this._w = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e) {
    if (!(t && t.isEuler))
      throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");
    const n = t._x, i = t._y, s = t._z, a = t._order, o = Math.cos, c = Math.sin, l = o(n / 2), d = o(i / 2), h = o(s / 2), u = c(n / 2), f = c(i / 2), p = c(s / 2);
    switch (a) {
      case "XYZ":
        this._x = u * d * h + l * f * p, this._y = l * f * h - u * d * p, this._z = l * d * p + u * f * h, this._w = l * d * h - u * f * p;
        break;
      case "YXZ":
        this._x = u * d * h + l * f * p, this._y = l * f * h - u * d * p, this._z = l * d * p - u * f * h, this._w = l * d * h + u * f * p;
        break;
      case "ZXY":
        this._x = u * d * h - l * f * p, this._y = l * f * h + u * d * p, this._z = l * d * p + u * f * h, this._w = l * d * h - u * f * p;
        break;
      case "ZYX":
        this._x = u * d * h - l * f * p, this._y = l * f * h + u * d * p, this._z = l * d * p - u * f * h, this._w = l * d * h + u * f * p;
        break;
      case "YZX":
        this._x = u * d * h + l * f * p, this._y = l * f * h + u * d * p, this._z = l * d * p - u * f * h, this._w = l * d * h - u * f * p;
        break;
      case "XZY":
        this._x = u * d * h - l * f * p, this._y = l * f * h - u * d * p, this._z = l * d * p + u * f * h, this._w = l * d * h + u * f * p;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e !== !1 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, i = Math.sin(n);
    return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], i = e[4], s = e[8], a = e[1], o = e[5], c = e[9], l = e[2], d = e[6], h = e[10], u = n + o + h;
    if (u > 0) {
      const f = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / f, this._x = (d - c) * f, this._y = (s - l) * f, this._z = (a - i) * f;
    } else if (n > o && n > h) {
      const f = 2 * Math.sqrt(1 + n - o - h);
      this._w = (d - c) / f, this._x = 0.25 * f, this._y = (i + a) / f, this._z = (s + l) / f;
    } else if (o > h) {
      const f = 2 * Math.sqrt(1 + o - n - h);
      this._w = (s - l) / f, this._x = (i + a) / f, this._y = 0.25 * f, this._z = (c + d) / f;
    } else {
      const f = 2 * Math.sqrt(1 + h - n - o);
      this._w = (a - i) / f, this._x = (s + l) / f, this._y = (c + d) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(pe(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const i = Math.min(1, e / n);
    return this.slerp(t, i), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t, e) {
    return e !== void 0 ? (console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."), this.multiplyQuaternions(t, e)) : this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const n = t._x, i = t._y, s = t._z, a = t._w, o = e._x, c = e._y, l = e._z, d = e._w;
    return this._x = n * d + a * o + i * l - s * c, this._y = i * d + a * c + s * o - n * l, this._z = s * d + a * l + n * c - i * o, this._w = a * d - n * o - i * c - s * l, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, i = this._y, s = this._z, a = this._w;
    let o = a * t._w + n * t._x + i * t._y + s * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1)
      return this._w = a, this._x = n, this._y = i, this._z = s, this;
    const c = 1 - o * o;
    if (c <= Number.EPSILON) {
      const f = 1 - e;
      return this._w = f * a + e * this._w, this._x = f * n + e * this._x, this._y = f * i + e * this._y, this._z = f * s + e * this._z, this.normalize(), this._onChangeCallback(), this;
    }
    const l = Math.sqrt(c), d = Math.atan2(l, o), h = Math.sin((1 - e) * d) / l, u = Math.sin(e * d) / l;
    return this._w = a * h + this._w * u, this._x = n * h + this._x * u, this._y = i * h + this._y * u, this._z = s * h + this._z * u, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    this.copy(t).slerp(e, n);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
}
ce.prototype.isQuaternion = !0;
class T {
  constructor(t = 0, e = 0, n = 0) {
    this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t, e) {
    return e !== void 0 ? (console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."), this.addVectors(t, e)) : (this.x += t.x, this.y += t.y, this.z += t.z, this);
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t, e) {
    return e !== void 0 ? (console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."), this.subVectors(t, e)) : (this.x -= t.x, this.y -= t.y, this.z -= t.z, this);
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t, e) {
    return e !== void 0 ? (console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."), this.multiplyVectors(t, e)) : (this.x *= t.x, this.y *= t.y, this.z *= t.z, this);
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return t && t.isEuler || console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."), this.applyQuaternion(Ms.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Ms.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, i = this.z, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6] * i, this.y = s[1] * e + s[4] * n + s[7] * i, this.z = s[2] * e + s[5] * n + s[8] * i, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, i = this.z, s = t.elements, a = 1 / (s[3] * e + s[7] * n + s[11] * i + s[15]);
    return this.x = (s[0] * e + s[4] * n + s[8] * i + s[12]) * a, this.y = (s[1] * e + s[5] * n + s[9] * i + s[13]) * a, this.z = (s[2] * e + s[6] * n + s[10] * i + s[14]) * a, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, i = this.z, s = t.x, a = t.y, o = t.z, c = t.w, l = c * e + a * i - o * n, d = c * n + o * e - s * i, h = c * i + s * n - a * e, u = -s * e - a * n - o * i;
    return this.x = l * c + u * -s + d * -o - h * -a, this.y = d * c + u * -a + h * -s - l * -o, this.z = h * c + u * -o + l * -a - d * -s, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, n = this.y, i = this.z, s = t.elements;
    return this.x = s[0] * e + s[4] * n + s[8] * i, this.y = s[1] * e + s[5] * n + s[9] * i, this.z = s[2] * e + s[6] * n + s[10] * i, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x), this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y), this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t, e) {
    return e !== void 0 ? (console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."), this.crossVectors(t, e)) : this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const n = t.x, i = t.y, s = t.z, a = e.x, o = e.y, c = e.z;
    return this.x = i * c - s * o, this.y = s * a - n * c, this.z = n * o - i * a, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return ar.copy(this).projectOnVector(t), this.sub(ar);
  }
  reflect(t) {
    return this.sub(ar.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(pe(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, i = this.z - t.z;
    return e * e + n * n + i * i;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const i = Math.sin(e) * t;
    return this.x = i * Math.sin(n), this.y = Math.cos(e) * t, this.z = i * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), i = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = i, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e, n) {
    return n !== void 0 && console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."), this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
}
T.prototype.isVector3 = !0;
const ar = /* @__PURE__ */ new T(), Ms = /* @__PURE__ */ new ce();
class xe {
  constructor(t = new T(1 / 0, 1 / 0, 1 / 0), e = new T(-1 / 0, -1 / 0, -1 / 0)) {
    this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    let e = 1 / 0, n = 1 / 0, i = 1 / 0, s = -1 / 0, a = -1 / 0, o = -1 / 0;
    for (let c = 0, l = t.length; c < l; c += 3) {
      const d = t[c], h = t[c + 1], u = t[c + 2];
      d < e && (e = d), h < n && (n = h), u < i && (i = u), d > s && (s = d), h > a && (a = h), u > o && (o = u);
    }
    return this.min.set(e, n, i), this.max.set(s, a, o), this;
  }
  setFromBufferAttribute(t) {
    let e = 1 / 0, n = 1 / 0, i = 1 / 0, s = -1 / 0, a = -1 / 0, o = -1 / 0;
    for (let c = 0, l = t.count; c < l; c++) {
      const d = t.getX(c), h = t.getY(c), u = t.getZ(c);
      d < e && (e = d), h < n && (n = h), u < i && (i = u), d > s && (s = d), h > a && (a = h), u > o && (o = u);
    }
    return this.min.set(e, n, i), this.max.set(s, a, o), this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = Vn.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t) {
    return this.makeEmpty(), this.expandByObject(t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return t === void 0 && (console.warn("THREE.Box3: .getCenter() target is now required"), t = new T()), this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return t === void 0 && (console.warn("THREE.Box3: .getSize() target is now required"), t = new T()), this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t) {
    t.updateWorldMatrix(!1, !1);
    const e = t.geometry;
    e !== void 0 && (e.boundingBox === null && e.computeBoundingBox(), or.copy(e.boundingBox), or.applyMatrix4(t.matrixWorld), this.union(or));
    const n = t.children;
    for (let i = 0, s = n.length; i < s; i++)
      this.expandByObject(n[i]);
    return this;
  }
  containsPoint(t) {
    return !(t.x < this.min.x || t.x > this.max.x || t.y < this.min.y || t.y > this.max.y || t.z < this.min.z || t.z > this.max.z);
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e === void 0 && (console.warn("THREE.Box3: .getParameter() target is now required"), e = new T()), e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(t) {
    return !(t.max.x < this.min.x || t.min.x > this.max.x || t.max.y < this.min.y || t.min.y > this.max.y || t.max.z < this.min.z || t.min.z > this.max.z);
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, Vn), Vn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(Wn), di.subVectors(this.max, Wn), pn.subVectors(t.a, Wn), mn.subVectors(t.b, Wn), gn.subVectors(t.c, Wn), Oe.subVectors(mn, pn), Ve.subVectors(gn, mn), an.subVectors(pn, gn);
    let e = [
      0,
      -Oe.z,
      Oe.y,
      0,
      -Ve.z,
      Ve.y,
      0,
      -an.z,
      an.y,
      Oe.z,
      0,
      -Oe.x,
      Ve.z,
      0,
      -Ve.x,
      an.z,
      0,
      -an.x,
      -Oe.y,
      Oe.x,
      0,
      -Ve.y,
      Ve.x,
      0,
      -an.y,
      an.x,
      0
    ];
    return !cr(e, pn, mn, gn, di) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !cr(e, pn, mn, gn, di)) ? !1 : (fi.crossVectors(Oe, Ve), e = [fi.x, fi.y, fi.z], cr(e, pn, mn, gn, di));
  }
  clampPoint(t, e) {
    return e === void 0 && (console.warn("THREE.Box3: .clampPoint() target is now required"), e = new T()), e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return Vn.copy(t).clamp(this.min, this.max).sub(t).length();
  }
  getBoundingSphere(t) {
    return t === void 0 && console.error("THREE.Box3: .getBoundingSphere() target is now required"), this.getCenter(t.center), t.radius = this.getSize(Vn).length() * 0.5, t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Be[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Be[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Be[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Be[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Be[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Be[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Be[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Be[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Be), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
xe.prototype.isBox3 = !0;
const Be = [
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T()
], Vn = /* @__PURE__ */ new T(), or = /* @__PURE__ */ new xe(), pn = /* @__PURE__ */ new T(), mn = /* @__PURE__ */ new T(), gn = /* @__PURE__ */ new T(), Oe = /* @__PURE__ */ new T(), Ve = /* @__PURE__ */ new T(), an = /* @__PURE__ */ new T(), Wn = /* @__PURE__ */ new T(), di = /* @__PURE__ */ new T(), fi = /* @__PURE__ */ new T(), on = /* @__PURE__ */ new T();
function cr(r, t, e, n, i) {
  for (let s = 0, a = r.length - 3; s <= a; s += 3) {
    on.fromArray(r, s);
    const o = i.x * Math.abs(on.x) + i.y * Math.abs(on.y) + i.z * Math.abs(on.z), c = t.dot(on), l = e.dot(on), d = n.dot(on);
    if (Math.max(-Math.max(c, l, d), Math.min(c, l, d)) > o)
      return !1;
  }
  return !0;
}
const Ho = /* @__PURE__ */ new xe(), ws = /* @__PURE__ */ new T(), lr = /* @__PURE__ */ new T(), hr = /* @__PURE__ */ new T();
class Bn {
  constructor(t = new T(), e = -1) {
    this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Ho.setFromPoints(t).getCenter(n);
    let i = 0;
    for (let s = 0, a = t.length; s < a; s++)
      i = Math.max(i, n.distanceToSquared(t[s]));
    return this.radius = Math.sqrt(i), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const n = this.center.distanceToSquared(t);
    return e === void 0 && (console.warn("THREE.Sphere: .clampPoint() target is now required"), e = new T()), e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return t === void 0 && (console.warn("THREE.Sphere: .getBoundingBox() target is now required"), t = new xe()), this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    hr.subVectors(t, this.center);
    const e = hr.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.add(hr.multiplyScalar(i / n)), this.radius += i;
    }
    return this;
  }
  union(t) {
    return lr.subVectors(t.center, this.center).normalize().multiplyScalar(t.radius), this.expandByPoint(ws.copy(t.center).add(lr)), this.expandByPoint(ws.copy(t.center).sub(lr)), this;
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const ze = /* @__PURE__ */ new T(), ur = /* @__PURE__ */ new T(), pi = /* @__PURE__ */ new T(), We = /* @__PURE__ */ new T(), dr = /* @__PURE__ */ new T(), mi = /* @__PURE__ */ new T(), fr = /* @__PURE__ */ new T();
class zn {
  constructor(t = new T(), e = new T(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e === void 0 && (console.warn("THREE.Ray: .at() target is now required"), e = new T()), e.copy(this.direction).multiplyScalar(t).add(this.origin);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, ze)), this;
  }
  closestPointToPoint(t, e) {
    e === void 0 && (console.warn("THREE.Ray: .closestPointToPoint() target is now required"), e = new T()), e.subVectors(t, this.origin);
    const n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.direction).multiplyScalar(n).add(this.origin);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = ze.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (ze.copy(this.direction).multiplyScalar(e).add(this.origin), ze.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, i) {
    ur.copy(t).add(e).multiplyScalar(0.5), pi.copy(e).sub(t).normalize(), We.copy(this.origin).sub(ur);
    const s = t.distanceTo(e) * 0.5, a = -this.direction.dot(pi), o = We.dot(this.direction), c = -We.dot(pi), l = We.lengthSq(), d = Math.abs(1 - a * a);
    let h, u, f, p;
    if (d > 0)
      if (h = a * c - o, u = a * o - c, p = s * d, h >= 0)
        if (u >= -p)
          if (u <= p) {
            const x = 1 / d;
            h *= x, u *= x, f = h * (h + a * u + 2 * o) + u * (a * h + u + 2 * c) + l;
          } else
            u = s, h = Math.max(0, -(a * u + o)), f = -h * h + u * (u + 2 * c) + l;
        else
          u = -s, h = Math.max(0, -(a * u + o)), f = -h * h + u * (u + 2 * c) + l;
      else
        u <= -p ? (h = Math.max(0, -(-a * s + o)), u = h > 0 ? -s : Math.min(Math.max(-s, -c), s), f = -h * h + u * (u + 2 * c) + l) : u <= p ? (h = 0, u = Math.min(Math.max(-s, -c), s), f = u * (u + 2 * c) + l) : (h = Math.max(0, -(a * s + o)), u = h > 0 ? s : Math.min(Math.max(-s, -c), s), f = -h * h + u * (u + 2 * c) + l);
    else
      u = a > 0 ? -s : s, h = Math.max(0, -(a * u + o)), f = -h * h + u * (u + 2 * c) + l;
    return n && n.copy(this.direction).multiplyScalar(h).add(this.origin), i && i.copy(pi).multiplyScalar(u).add(ur), f;
  }
  intersectSphere(t, e) {
    ze.subVectors(t.center, this.origin);
    const n = ze.dot(this.direction), i = ze.dot(ze) - n * n, s = t.radius * t.radius;
    if (i > s) return null;
    const a = Math.sqrt(s - i), o = n - a, c = n + a;
    return o < 0 && c < 0 ? null : o < 0 ? this.at(c, e) : this.at(o, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    const n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, i, s, a, o, c;
    const l = 1 / this.direction.x, d = 1 / this.direction.y, h = 1 / this.direction.z, u = this.origin;
    return l >= 0 ? (n = (t.min.x - u.x) * l, i = (t.max.x - u.x) * l) : (n = (t.max.x - u.x) * l, i = (t.min.x - u.x) * l), d >= 0 ? (s = (t.min.y - u.y) * d, a = (t.max.y - u.y) * d) : (s = (t.max.y - u.y) * d, a = (t.min.y - u.y) * d), n > a || s > i || ((s > n || n !== n) && (n = s), (a < i || i !== i) && (i = a), h >= 0 ? (o = (t.min.z - u.z) * h, c = (t.max.z - u.z) * h) : (o = (t.max.z - u.z) * h, c = (t.min.z - u.z) * h), n > c || o > i) || ((o > n || n !== n) && (n = o), (c < i || i !== i) && (i = c), i < 0) ? null : this.at(n >= 0 ? n : i, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, ze) !== null;
  }
  intersectTriangle(t, e, n, i, s) {
    dr.subVectors(e, t), mi.subVectors(n, t), fr.crossVectors(dr, mi);
    let a = this.direction.dot(fr), o;
    if (a > 0) {
      if (i) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    We.subVectors(this.origin, t);
    const c = o * this.direction.dot(mi.crossVectors(We, mi));
    if (c < 0)
      return null;
    const l = o * this.direction.dot(dr.cross(We));
    if (l < 0 || c + l > a)
      return null;
    const d = -o * We.dot(fr);
    return d < 0 ? null : this.at(d / a, s);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class dt {
  constructor() {
    this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], arguments.length > 0 && console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.");
  }
  set(t, e, n, i, s, a, o, c, l, d, h, u, f, p, x, y) {
    const g = this.elements;
    return g[0] = t, g[4] = e, g[8] = n, g[12] = i, g[1] = s, g[5] = a, g[9] = o, g[13] = c, g[2] = l, g[6] = d, g[10] = h, g[14] = u, g[3] = f, g[7] = p, g[11] = x, g[15] = y, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new dt().fromArray(this.elements);
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    const e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(
      t.x,
      e.x,
      n.x,
      0,
      t.y,
      e.y,
      n.y,
      0,
      t.z,
      e.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(t) {
    const e = this.elements, n = t.elements, i = 1 / xn.setFromMatrixColumn(t, 0).length(), s = 1 / xn.setFromMatrixColumn(t, 1).length(), a = 1 / xn.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * s, e[5] = n[5] * s, e[6] = n[6] * s, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    t && t.isEuler || console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");
    const e = this.elements, n = t.x, i = t.y, s = t.z, a = Math.cos(n), o = Math.sin(n), c = Math.cos(i), l = Math.sin(i), d = Math.cos(s), h = Math.sin(s);
    if (t.order === "XYZ") {
      const u = a * d, f = a * h, p = o * d, x = o * h;
      e[0] = c * d, e[4] = -c * h, e[8] = l, e[1] = f + p * l, e[5] = u - x * l, e[9] = -o * c, e[2] = x - u * l, e[6] = p + f * l, e[10] = a * c;
    } else if (t.order === "YXZ") {
      const u = c * d, f = c * h, p = l * d, x = l * h;
      e[0] = u + x * o, e[4] = p * o - f, e[8] = a * l, e[1] = a * h, e[5] = a * d, e[9] = -o, e[2] = f * o - p, e[6] = x + u * o, e[10] = a * c;
    } else if (t.order === "ZXY") {
      const u = c * d, f = c * h, p = l * d, x = l * h;
      e[0] = u - x * o, e[4] = -a * h, e[8] = p + f * o, e[1] = f + p * o, e[5] = a * d, e[9] = x - u * o, e[2] = -a * l, e[6] = o, e[10] = a * c;
    } else if (t.order === "ZYX") {
      const u = a * d, f = a * h, p = o * d, x = o * h;
      e[0] = c * d, e[4] = p * l - f, e[8] = u * l + x, e[1] = c * h, e[5] = x * l + u, e[9] = f * l - p, e[2] = -l, e[6] = o * c, e[10] = a * c;
    } else if (t.order === "YZX") {
      const u = a * c, f = a * l, p = o * c, x = o * l;
      e[0] = c * d, e[4] = x - u * h, e[8] = p * h + f, e[1] = h, e[5] = a * d, e[9] = -o * d, e[2] = -l * d, e[6] = f * h + p, e[10] = u - x * h;
    } else if (t.order === "XZY") {
      const u = a * c, f = a * l, p = o * c, x = o * l;
      e[0] = c * d, e[4] = -h, e[8] = l * d, e[1] = u * h + x, e[5] = a * d, e[9] = f * h - p, e[2] = p * h - f, e[6] = o * d, e[10] = x * h + u;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(ko, t, Oo);
  }
  lookAt(t, e, n) {
    const i = this.elements;
    return de.subVectors(t, e), de.lengthSq() === 0 && (de.z = 1), de.normalize(), qe.crossVectors(n, de), qe.lengthSq() === 0 && (Math.abs(n.z) === 1 ? de.x += 1e-4 : de.z += 1e-4, de.normalize(), qe.crossVectors(n, de)), qe.normalize(), gi.crossVectors(de, qe), i[0] = qe.x, i[4] = gi.x, i[8] = de.x, i[1] = qe.y, i[5] = gi.y, i[9] = de.y, i[2] = qe.z, i[6] = gi.z, i[10] = de.z, this;
  }
  multiply(t, e) {
    return e !== void 0 ? (console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."), this.multiplyMatrices(t, e)) : this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, s = this.elements, a = n[0], o = n[4], c = n[8], l = n[12], d = n[1], h = n[5], u = n[9], f = n[13], p = n[2], x = n[6], y = n[10], g = n[14], m = n[3], S = n[7], b = n[11], w = n[15], _ = i[0], L = i[4], F = i[8], I = i[12], z = i[1], G = i[5], N = i[9], A = i[13], D = i[2], P = i[6], C = i[10], k = i[14], Y = i[3], X = i[7], it = i[11], K = i[15];
    return s[0] = a * _ + o * z + c * D + l * Y, s[4] = a * L + o * G + c * P + l * X, s[8] = a * F + o * N + c * C + l * it, s[12] = a * I + o * A + c * k + l * K, s[1] = d * _ + h * z + u * D + f * Y, s[5] = d * L + h * G + u * P + f * X, s[9] = d * F + h * N + u * C + f * it, s[13] = d * I + h * A + u * k + f * K, s[2] = p * _ + x * z + y * D + g * Y, s[6] = p * L + x * G + y * P + g * X, s[10] = p * F + x * N + y * C + g * it, s[14] = p * I + x * A + y * k + g * K, s[3] = m * _ + S * z + b * D + w * Y, s[7] = m * L + S * G + b * P + w * X, s[11] = m * F + S * N + b * C + w * it, s[15] = m * I + S * A + b * k + w * K, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], i = t[8], s = t[12], a = t[1], o = t[5], c = t[9], l = t[13], d = t[2], h = t[6], u = t[10], f = t[14], p = t[3], x = t[7], y = t[11], g = t[15];
    return p * (+s * c * h - i * l * h - s * o * u + n * l * u + i * o * f - n * c * f) + x * (+e * c * f - e * l * u + s * a * u - i * a * f + i * l * d - s * c * d) + y * (+e * l * h - e * o * f - s * a * h + n * a * f + s * o * d - n * l * d) + g * (-i * o * d - e * c * h + e * o * u + i * a * h - n * a * u + n * c * d);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    const i = this.elements;
    return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = e, i[14] = n), this;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], s = t[3], a = t[4], o = t[5], c = t[6], l = t[7], d = t[8], h = t[9], u = t[10], f = t[11], p = t[12], x = t[13], y = t[14], g = t[15], m = h * y * l - x * u * l + x * c * f - o * y * f - h * c * g + o * u * g, S = p * u * l - d * y * l - p * c * f + a * y * f + d * c * g - a * u * g, b = d * x * l - p * h * l + p * o * f - a * x * f - d * o * g + a * h * g, w = p * h * c - d * x * c - p * o * u + a * x * u + d * o * y - a * h * y, _ = e * m + n * S + i * b + s * w;
    if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const L = 1 / _;
    return t[0] = m * L, t[1] = (x * u * s - h * y * s - x * i * f + n * y * f + h * i * g - n * u * g) * L, t[2] = (o * y * s - x * c * s + x * i * l - n * y * l - o * i * g + n * c * g) * L, t[3] = (h * c * s - o * u * s - h * i * l + n * u * l + o * i * f - n * c * f) * L, t[4] = S * L, t[5] = (d * y * s - p * u * s + p * i * f - e * y * f - d * i * g + e * u * g) * L, t[6] = (p * c * s - a * y * s - p * i * l + e * y * l + a * i * g - e * c * g) * L, t[7] = (a * u * s - d * c * s + d * i * l - e * u * l - a * i * f + e * c * f) * L, t[8] = b * L, t[9] = (p * h * s - d * x * s - p * n * f + e * x * f + d * n * g - e * h * g) * L, t[10] = (a * x * s - p * o * s + p * n * l - e * x * l - a * n * g + e * o * g) * L, t[11] = (d * o * s - a * h * s - d * n * l + e * h * l + a * n * f - e * o * f) * L, t[12] = w * L, t[13] = (d * x * i - p * h * i + p * n * u - e * x * u - d * n * y + e * h * y) * L, t[14] = (p * o * i - a * x * i - p * n * c + e * x * c + a * n * y - e * o * y) * L, t[15] = (a * h * i - d * o * i + d * n * c - e * h * c - a * n * u + e * o * u) * L, this;
  }
  scale(t) {
    const e = this.elements, n = t.x, i = t.y, s = t.z;
    return e[0] *= n, e[4] *= i, e[8] *= s, e[1] *= n, e[5] *= i, e[9] *= s, e[2] *= n, e[6] *= i, e[10] *= s, e[3] *= n, e[7] *= i, e[11] *= s, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, i));
  }
  makeTranslation(t, e, n) {
    return this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      e,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(t, e) {
    const n = Math.cos(e), i = Math.sin(e), s = 1 - n, a = t.x, o = t.y, c = t.z, l = s * a, d = s * o;
    return this.set(
      l * a + n,
      l * o - i * c,
      l * c + i * o,
      0,
      l * o + i * c,
      d * o + n,
      d * c - i * a,
      0,
      l * c - i * o,
      d * c + i * a,
      s * c * c + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e, n) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(t, e, n) {
    return this.set(
      1,
      e,
      n,
      0,
      t,
      1,
      n,
      0,
      t,
      e,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, e, n) {
    const i = this.elements, s = e._x, a = e._y, o = e._z, c = e._w, l = s + s, d = a + a, h = o + o, u = s * l, f = s * d, p = s * h, x = a * d, y = a * h, g = o * h, m = c * l, S = c * d, b = c * h, w = n.x, _ = n.y, L = n.z;
    return i[0] = (1 - (x + g)) * w, i[1] = (f + b) * w, i[2] = (p - S) * w, i[3] = 0, i[4] = (f - b) * _, i[5] = (1 - (u + g)) * _, i[6] = (y + m) * _, i[7] = 0, i[8] = (p + S) * L, i[9] = (y - m) * L, i[10] = (1 - (u + x)) * L, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    const i = this.elements;
    let s = xn.set(i[0], i[1], i[2]).length();
    const a = xn.set(i[4], i[5], i[6]).length(), o = xn.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (s = -s), t.x = i[12], t.y = i[13], t.z = i[14], _e.copy(this);
    const l = 1 / s, d = 1 / a, h = 1 / o;
    return _e.elements[0] *= l, _e.elements[1] *= l, _e.elements[2] *= l, _e.elements[4] *= d, _e.elements[5] *= d, _e.elements[6] *= d, _e.elements[8] *= h, _e.elements[9] *= h, _e.elements[10] *= h, e.setFromRotationMatrix(_e), n.x = s, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, i, s, a) {
    a === void 0 && console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");
    const o = this.elements, c = 2 * s / (e - t), l = 2 * s / (n - i), d = (e + t) / (e - t), h = (n + i) / (n - i), u = -(a + s) / (a - s), f = -2 * a * s / (a - s);
    return o[0] = c, o[4] = 0, o[8] = d, o[12] = 0, o[1] = 0, o[5] = l, o[9] = h, o[13] = 0, o[2] = 0, o[6] = 0, o[10] = u, o[14] = f, o[3] = 0, o[7] = 0, o[11] = -1, o[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, s, a) {
    const o = this.elements, c = 1 / (e - t), l = 1 / (n - i), d = 1 / (a - s), h = (e + t) * c, u = (n + i) * l, f = (a + s) * d;
    return o[0] = 2 * c, o[4] = 0, o[8] = 0, o[12] = -h, o[1] = 0, o[5] = 2 * l, o[9] = 0, o[13] = -u, o[2] = 0, o[6] = 0, o[10] = -2 * d, o[14] = -f, o[3] = 0, o[7] = 0, o[11] = 0, o[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let i = 0; i < 16; i++)
      if (e[i] !== n[i]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
}
dt.prototype.isMatrix4 = !0;
const xn = /* @__PURE__ */ new T(), _e = /* @__PURE__ */ new dt(), ko = /* @__PURE__ */ new T(0, 0, 0), Oo = /* @__PURE__ */ new T(1, 1, 1), qe = /* @__PURE__ */ new T(), gi = /* @__PURE__ */ new T(), de = /* @__PURE__ */ new T(), bs = /* @__PURE__ */ new dt(), Ss = /* @__PURE__ */ new ce();
class Un {
  constructor(t = 0, e = 0, n = 0, i = Un.DefaultOrder) {
    this._x = t, this._y = e, this._z = n, this._order = i;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, i) {
    return this._x = t, this._y = e, this._z = n, this._order = i || this._order, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e, n) {
    const i = t.elements, s = i[0], a = i[4], o = i[8], c = i[1], l = i[5], d = i[9], h = i[2], u = i[6], f = i[10];
    switch (e = e || this._order, e) {
      case "XYZ":
        this._y = Math.asin(pe(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-d, f), this._z = Math.atan2(-a, s)) : (this._x = Math.atan2(u, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-pe(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-h, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(pe(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-h, f), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(c, s));
        break;
      case "ZYX":
        this._y = Math.asin(-pe(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(u, f), this._z = Math.atan2(c, s)) : (this._x = 0, this._z = Math.atan2(-a, l));
        break;
      case "YZX":
        this._z = Math.asin(pe(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-d, l), this._y = Math.atan2(-h, s)) : (this._x = 0, this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-pe(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(u, l), this._y = Math.atan2(o, s)) : (this._x = Math.atan2(-d, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n !== !1 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return bs.makeRotationFromQuaternion(t), this.setFromRotationMatrix(bs, e, n);
  }
  setFromVector3(t, e) {
    return this.set(t.x, t.y, t.z, e || this._order);
  }
  reorder(t) {
    return Ss.setFromEuler(this), this.setFromQuaternion(Ss, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  toVector3(t) {
    return t ? t.set(this._x, this._y, this._z) : new T(this._x, this._y, this._z);
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
}
Un.prototype.isEuler = !0;
Un.DefaultOrder = "XYZ";
Un.RotationOrders = ["XYZ", "YZX", "ZXY", "XZY", "YXZ", "ZYX"];
class Vo {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = 1 << t | 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
}
let Wo = 0;
const Ts = new T(), yn = new ce(), Ue = new dt(), xi = new T(), qn = new T(), qo = new T(), Xo = new ce(), Es = new T(1, 0, 0), As = new T(0, 1, 0), Ls = new T(0, 0, 1), Yo = { type: "added" }, Rs = { type: "removed" };
class Rt extends un {
  constructor() {
    super(), Object.defineProperty(this, "id", { value: Wo++ }), this.uuid = Pe(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Rt.DefaultUp.clone();
    const t = new T(), e = new Un(), n = new ce(), i = new T(1, 1, 1);
    function s() {
      n.setFromEuler(e, !1);
    }
    function a() {
      e.setFromQuaternion(n, void 0, !1);
    }
    e._onChange(s), n._onChange(a), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: i
      },
      modelViewMatrix: {
        value: new dt()
      },
      normalMatrix: {
        value: new ee()
      }
    }), this.matrix = new dt(), this.matrixWorld = new dt(), this.matrixAutoUpdate = Rt.DefaultMatrixAutoUpdate, this.matrixWorldNeedsUpdate = !1, this.layers = new Vo(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return yn.setFromAxisAngle(t, e), this.quaternion.multiply(yn), this;
  }
  rotateOnWorldAxis(t, e) {
    return yn.setFromAxisAngle(t, e), this.quaternion.premultiply(yn), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Es, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(As, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Ls, t);
  }
  translateOnAxis(t, e) {
    return Ts.copy(t).applyQuaternion(this.quaternion), this.position.add(Ts.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Es, t);
  }
  translateY(t) {
    return this.translateOnAxis(As, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Ls, t);
  }
  localToWorld(t) {
    return t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return t.applyMatrix4(Ue.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? xi.copy(t) : xi.set(t, e, n);
    const i = this.parent;
    this.updateWorldMatrix(!0, !1), qn.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Ue.lookAt(qn, xi, this.up) : Ue.lookAt(xi, qn, this.up), this.quaternion.setFromRotationMatrix(Ue), i && (Ue.extractRotation(i.matrixWorld), yn.setFromRotationMatrix(Ue), this.quaternion.premultiply(yn.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.parent !== null && t.parent.remove(t), t.parent = this, this.children.push(t), t.dispatchEvent(Yo)) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Rs)), this;
  }
  clear() {
    for (let t = 0; t < this.children.length; t++) {
      const e = this.children[t];
      e.parent = null, e.dispatchEvent(Rs);
    }
    return this.children.length = 0, this;
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Ue.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Ue.multiply(t.parent.matrixWorld)), t.applyMatrix4(Ue), this.add(t), t.updateWorldMatrix(!1, !0), this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, i = this.children.length; n < i; n++) {
      const a = this.children[n].getObjectByProperty(t, e);
      if (a !== void 0)
        return a;
    }
  }
  getWorldPosition(t) {
    return t === void 0 && (console.warn("THREE.Object3D: .getWorldPosition() target is now required"), t = new T()), this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return t === void 0 && (console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"), t = new ce()), this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(qn, t, qo), t;
  }
  getWorldScale(t) {
    return t === void 0 && (console.warn("THREE.Object3D: .getWorldScale() target is now required"), t = new T()), this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(qn, Xo, t), t;
  }
  getWorldDirection(t) {
    t === void 0 && (console.warn("THREE.Object3D: .getWorldDirection() target is now required"), t = new T()), this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    const e = this.children;
    for (let n = 0, i = e.length; n < i; n++)
      e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, i = e.length; n < i; n++)
      e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), this.matrixWorldNeedsUpdate = !1, t = !0);
    const e = this.children;
    for (let n = 0, i = e.length; n < i; n++)
      e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), e === !0) {
      const i = this.children;
      for (let s = 0, a = i.length; s < a; s++)
        i[s].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", n = {};
    e && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {}
    }, n.metadata = {
      version: 4.5,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const i = {};
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === !0 && (i.castShadow = !0), this.receiveShadow === !0 && (i.receiveShadow = !0), this.visible === !1 && (i.visible = !1), this.frustumCulled === !1 && (i.frustumCulled = !1), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), JSON.stringify(this.userData) !== "{}" && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), this.matrixAutoUpdate === !1 && (i.matrixAutoUpdate = !1), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON()));
    function s(o, c) {
      return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(t)), c.uuid;
    }
    if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = s(t.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const c = o.shapes;
        if (Array.isArray(c))
          for (let l = 0, d = c.length; l < d; l++) {
            const h = c[l];
            s(t.shapes, h);
          }
        else
          s(t.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let c = 0, l = this.material.length; c < l; c++)
          o.push(s(t.materials, this.material[c]));
        i.material = o;
      } else
        i.material = s(t.materials, this.material);
    if (this.children.length > 0) {
      i.children = [];
      for (let o = 0; o < this.children.length; o++)
        i.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      i.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const c = this.animations[o];
        i.animations.push(s(t.animations, c));
      }
    }
    if (e) {
      const o = a(t.geometries), c = a(t.materials), l = a(t.textures), d = a(t.images), h = a(t.shapes), u = a(t.skeletons), f = a(t.animations);
      o.length > 0 && (n.geometries = o), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), d.length > 0 && (n.images = d), h.length > 0 && (n.shapes = h), u.length > 0 && (n.skeletons = u), f.length > 0 && (n.animations = f);
    }
    return n.object = i, n;
    function a(o) {
      const c = [];
      for (const l in o) {
        const d = o[l];
        delete d.metadata, c.push(d);
      }
      return c;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
      for (let n = 0; n < t.children.length; n++) {
        const i = t.children[n];
        this.add(i.clone());
      }
    return this;
  }
}
Rt.DefaultUp = new T(0, 1, 0);
Rt.DefaultMatrixAutoUpdate = !0;
Rt.prototype.isObject3D = !0;
const pr = /* @__PURE__ */ new T(), jo = /* @__PURE__ */ new T(), Zo = /* @__PURE__ */ new ee();
class Re {
  constructor(t = new T(1, 0, 0), e = 0) {
    this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, i) {
    return this.normal.set(t, e, n), this.constant = i, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    const i = pr.subVectors(n, e).cross(jo.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(i, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e === void 0 && (console.warn("THREE.Plane: .projectPoint() target is now required"), e = new T()), e.copy(this.normal).multiplyScalar(-this.distanceToPoint(t)).add(t);
  }
  intersectLine(t, e) {
    e === void 0 && (console.warn("THREE.Plane: .intersectLine() target is now required"), e = new T());
    const n = t.delta(pr), i = this.normal.dot(n);
    if (i === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const s = -(t.start.dot(this.normal) + this.constant) / i;
    return s < 0 || s > 1 ? null : e.copy(n).multiplyScalar(s).add(t.start);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t === void 0 && (console.warn("THREE.Plane: .coplanarPoint() target is now required"), t = new T()), t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const n = e || Zo.getNormalMatrix(t), i = this.coplanarPoint(pr).applyMatrix4(t), s = this.normal.applyMatrix3(n).normalize();
    return this.constant = -i.dot(s), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
Re.prototype.isPlane = !0;
const ve = /* @__PURE__ */ new T(), Ge = /* @__PURE__ */ new T(), mr = /* @__PURE__ */ new T(), He = /* @__PURE__ */ new T(), _n = /* @__PURE__ */ new T(), vn = /* @__PURE__ */ new T(), Cs = /* @__PURE__ */ new T(), gr = /* @__PURE__ */ new T(), xr = /* @__PURE__ */ new T(), yr = /* @__PURE__ */ new T();
class Zt {
  constructor(t = new T(), e = new T(), n = new T()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, i) {
    i === void 0 && (console.warn("THREE.Triangle: .getNormal() target is now required"), i = new T()), i.subVectors(n, e), ve.subVectors(t, e), i.cross(ve);
    const s = i.lengthSq();
    return s > 0 ? i.multiplyScalar(1 / Math.sqrt(s)) : i.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, i, s) {
    ve.subVectors(i, e), Ge.subVectors(n, e), mr.subVectors(t, e);
    const a = ve.dot(ve), o = ve.dot(Ge), c = ve.dot(mr), l = Ge.dot(Ge), d = Ge.dot(mr), h = a * l - o * o;
    if (s === void 0 && (console.warn("THREE.Triangle: .getBarycoord() target is now required"), s = new T()), h === 0)
      return s.set(-2, -1, -1);
    const u = 1 / h, f = (l * c - o * d) * u, p = (a * d - o * c) * u;
    return s.set(1 - f - p, p, f);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, He), He.x >= 0 && He.y >= 0 && He.x + He.y <= 1;
  }
  static getUV(t, e, n, i, s, a, o, c) {
    return this.getBarycoord(t, e, n, i, He), c.set(0, 0), c.addScaledVector(s, He.x), c.addScaledVector(a, He.y), c.addScaledVector(o, He.z), c;
  }
  static isFrontFacing(t, e, n, i) {
    return ve.subVectors(n, e), Ge.subVectors(t, e), ve.cross(Ge).dot(i) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, i) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[i]), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return ve.subVectors(this.c, this.b), Ge.subVectors(this.a, this.b), ve.cross(Ge).length() * 0.5;
  }
  getMidpoint(t) {
    return t === void 0 && (console.warn("THREE.Triangle: .getMidpoint() target is now required"), t = new T()), t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return Zt.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t === void 0 && (console.warn("THREE.Triangle: .getPlane() target is now required"), t = new Re()), t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return Zt.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getUV(t, e, n, i, s) {
    return Zt.getUV(t, this.a, this.b, this.c, e, n, i, s);
  }
  containsPoint(t) {
    return Zt.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return Zt.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    e === void 0 && (console.warn("THREE.Triangle: .closestPointToPoint() target is now required"), e = new T());
    const n = this.a, i = this.b, s = this.c;
    let a, o;
    _n.subVectors(i, n), vn.subVectors(s, n), gr.subVectors(t, n);
    const c = _n.dot(gr), l = vn.dot(gr);
    if (c <= 0 && l <= 0)
      return e.copy(n);
    xr.subVectors(t, i);
    const d = _n.dot(xr), h = vn.dot(xr);
    if (d >= 0 && h <= d)
      return e.copy(i);
    const u = c * h - d * l;
    if (u <= 0 && c >= 0 && d <= 0)
      return a = c / (c - d), e.copy(n).addScaledVector(_n, a);
    yr.subVectors(t, s);
    const f = _n.dot(yr), p = vn.dot(yr);
    if (p >= 0 && f <= p)
      return e.copy(s);
    const x = f * l - c * p;
    if (x <= 0 && l >= 0 && p <= 0)
      return o = l / (l - p), e.copy(n).addScaledVector(vn, o);
    const y = d * p - f * h;
    if (y <= 0 && h - d >= 0 && f - p >= 0)
      return Cs.subVectors(s, i), o = (h - d) / (h - d + (f - p)), e.copy(i).addScaledVector(Cs, o);
    const g = 1 / (y + x + u);
    return a = x * g, o = u * g, e.copy(n).addScaledVector(_n, a).addScaledVector(vn, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
let Jo = 0;
function Kt() {
  Object.defineProperty(this, "id", { value: Jo++ }), this.uuid = Pe(), this.name = "", this.type = "Material", this.fog = !0, this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaTest = 0, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0;
}
Kt.prototype = Object.assign(Object.create(un.prototype), {
  constructor: Kt,
  isMaterial: !0,
  onBuild: function() {
  },
  onBeforeCompile: function() {
  },
  customProgramCacheKey: function() {
    return this.onBeforeCompile.toString();
  },
  setValues: function(r) {
    if (r !== void 0)
      for (const t in r) {
        const e = r[t];
        if (e === void 0) {
          console.warn("THREE.Material: '" + t + "' parameter is undefined.");
          continue;
        }
        if (t === "shading") {
          console.warn("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead."), this.flatShading = e === 1;
          continue;
        }
        const n = this[t];
        if (n === void 0) {
          console.warn("THREE." + this.type + ": '" + t + "' is not a property of this material.");
          continue;
        }
        n && n.isColor ? n.set(e) : n && n.isVector3 && e && e.isVector3 ? n.copy(e) : this[t] = e;
      }
  },
  toJSON: function(r) {
    const t = r === void 0 || typeof r == "string";
    t && (r = {
      textures: {},
      images: {}
    });
    const e = {
      metadata: {
        version: 4.5,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), this.color && this.color.isColor && (e.color = this.color.getHex()), this.roughness !== void 0 && (e.roughness = this.roughness), this.metalness !== void 0 && (e.metalness = this.metalness), this.sheen && this.sheen.isColor && (e.sheen = this.sheen.getHex()), this.emissive && this.emissive.isColor && (e.emissive = this.emissive.getHex()), this.emissiveIntensity && this.emissiveIntensity !== 1 && (e.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (e.specular = this.specular.getHex()), this.shininess !== void 0 && (e.shininess = this.shininess), this.clearcoat !== void 0 && (e.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (e.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (e.clearcoatMap = this.clearcoatMap.toJSON(r).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (e.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(r).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (e.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(r).uuid, e.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.map && this.map.isTexture && (e.map = this.map.toJSON(r).uuid), this.matcap && this.matcap.isTexture && (e.matcap = this.matcap.toJSON(r).uuid), this.alphaMap && this.alphaMap.isTexture && (e.alphaMap = this.alphaMap.toJSON(r).uuid), this.lightMap && this.lightMap.isTexture && (e.lightMap = this.lightMap.toJSON(r).uuid, e.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (e.aoMap = this.aoMap.toJSON(r).uuid, e.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (e.bumpMap = this.bumpMap.toJSON(r).uuid, e.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (e.normalMap = this.normalMap.toJSON(r).uuid, e.normalMapType = this.normalMapType, e.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (e.displacementMap = this.displacementMap.toJSON(r).uuid, e.displacementScale = this.displacementScale, e.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (e.roughnessMap = this.roughnessMap.toJSON(r).uuid), this.metalnessMap && this.metalnessMap.isTexture && (e.metalnessMap = this.metalnessMap.toJSON(r).uuid), this.emissiveMap && this.emissiveMap.isTexture && (e.emissiveMap = this.emissiveMap.toJSON(r).uuid), this.specularMap && this.specularMap.isTexture && (e.specularMap = this.specularMap.toJSON(r).uuid), this.envMap && this.envMap.isTexture && (e.envMap = this.envMap.toJSON(r).uuid, this.combine !== void 0 && (e.combine = this.combine)), this.envMapIntensity !== void 0 && (e.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (e.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (e.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (e.gradientMap = this.gradientMap.toJSON(r).uuid), this.size !== void 0 && (e.size = this.size), this.shadowSide !== null && (e.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (e.sizeAttenuation = this.sizeAttenuation), this.blending !== 1 && (e.blending = this.blending), this.side !== 0 && (e.side = this.side), this.vertexColors && (e.vertexColors = !0), this.opacity < 1 && (e.opacity = this.opacity), this.transparent === !0 && (e.transparent = this.transparent), e.depthFunc = this.depthFunc, e.depthTest = this.depthTest, e.depthWrite = this.depthWrite, e.colorWrite = this.colorWrite, e.stencilWrite = this.stencilWrite, e.stencilWriteMask = this.stencilWriteMask, e.stencilFunc = this.stencilFunc, e.stencilRef = this.stencilRef, e.stencilFuncMask = this.stencilFuncMask, e.stencilFail = this.stencilFail, e.stencilZFail = this.stencilZFail, e.stencilZPass = this.stencilZPass, this.rotation && this.rotation !== 0 && (e.rotation = this.rotation), this.polygonOffset === !0 && (e.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (e.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (e.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth && this.linewidth !== 1 && (e.linewidth = this.linewidth), this.dashSize !== void 0 && (e.dashSize = this.dashSize), this.gapSize !== void 0 && (e.gapSize = this.gapSize), this.scale !== void 0 && (e.scale = this.scale), this.dithering === !0 && (e.dithering = !0), this.alphaTest > 0 && (e.alphaTest = this.alphaTest), this.alphaToCoverage === !0 && (e.alphaToCoverage = this.alphaToCoverage), this.premultipliedAlpha === !0 && (e.premultipliedAlpha = this.premultipliedAlpha), this.wireframe === !0 && (e.wireframe = this.wireframe), this.wireframeLinewidth > 1 && (e.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (e.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (e.wireframeLinejoin = this.wireframeLinejoin), this.morphTargets === !0 && (e.morphTargets = !0), this.morphNormals === !0 && (e.morphNormals = !0), this.skinning === !0 && (e.skinning = !0), this.flatShading === !0 && (e.flatShading = this.flatShading), this.visible === !1 && (e.visible = !1), this.toneMapped === !1 && (e.toneMapped = !1), JSON.stringify(this.userData) !== "{}" && (e.userData = this.userData);
    function n(i) {
      const s = [];
      for (const a in i) {
        const o = i[a];
        delete o.metadata, s.push(o);
      }
      return s;
    }
    if (t) {
      const i = n(r.textures), s = n(r.images);
      i.length > 0 && (e.textures = i), s.length > 0 && (e.images = s);
    }
    return e;
  },
  clone: function() {
    return new this.constructor().copy(this);
  },
  copy: function(r) {
    this.name = r.name, this.fog = r.fog, this.blending = r.blending, this.side = r.side, this.vertexColors = r.vertexColors, this.opacity = r.opacity, this.transparent = r.transparent, this.blendSrc = r.blendSrc, this.blendDst = r.blendDst, this.blendEquation = r.blendEquation, this.blendSrcAlpha = r.blendSrcAlpha, this.blendDstAlpha = r.blendDstAlpha, this.blendEquationAlpha = r.blendEquationAlpha, this.depthFunc = r.depthFunc, this.depthTest = r.depthTest, this.depthWrite = r.depthWrite, this.stencilWriteMask = r.stencilWriteMask, this.stencilFunc = r.stencilFunc, this.stencilRef = r.stencilRef, this.stencilFuncMask = r.stencilFuncMask, this.stencilFail = r.stencilFail, this.stencilZFail = r.stencilZFail, this.stencilZPass = r.stencilZPass, this.stencilWrite = r.stencilWrite;
    const t = r.clippingPlanes;
    let e = null;
    if (t !== null) {
      const n = t.length;
      e = new Array(n);
      for (let i = 0; i !== n; ++i)
        e[i] = t[i].clone();
    }
    return this.clippingPlanes = e, this.clipIntersection = r.clipIntersection, this.clipShadows = r.clipShadows, this.shadowSide = r.shadowSide, this.colorWrite = r.colorWrite, this.precision = r.precision, this.polygonOffset = r.polygonOffset, this.polygonOffsetFactor = r.polygonOffsetFactor, this.polygonOffsetUnits = r.polygonOffsetUnits, this.dithering = r.dithering, this.alphaTest = r.alphaTest, this.alphaToCoverage = r.alphaToCoverage, this.premultipliedAlpha = r.premultipliedAlpha, this.visible = r.visible, this.toneMapped = r.toneMapped, this.userData = JSON.parse(JSON.stringify(r.userData)), this;
  },
  dispose: function() {
    this.dispatchEvent({ type: "dispose" });
  }
});
Object.defineProperty(Kt.prototype, "needsUpdate", {
  set: function(r) {
    r === !0 && this.version++;
  }
});
const Da = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Me = { h: 0, s: 0, l: 0 }, yi = { h: 0, s: 0, l: 0 };
function _r(r, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? r + (t - r) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? r + (t - r) * 6 * (2 / 3 - e) : r;
}
function vr(r) {
  return r < 0.04045 ? r * 0.0773993808 : Math.pow(r * 0.9478672986 + 0.0521327014, 2.4);
}
function Mr(r) {
  return r < 31308e-7 ? r * 12.92 : 1.055 * Math.pow(r, 0.41666) - 0.055;
}
class at {
  constructor(t, e, n) {
    return e === void 0 && n === void 0 ? this.set(t) : this.setRGB(t, e, n);
  }
  set(t) {
    return t && t.isColor ? this.copy(t) : typeof t == "number" ? this.setHex(t) : typeof t == "string" && this.setStyle(t), this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, this;
  }
  setRGB(t, e, n) {
    return this.r = t, this.g = e, this.b = n, this;
  }
  setHSL(t, e, n) {
    if (t = Io(t, 1), e = pe(e, 0, 1), n = pe(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const i = n <= 0.5 ? n * (1 + e) : n + e - n * e, s = 2 * n - i;
      this.r = _r(s, i, t + 1 / 3), this.g = _r(s, i, t), this.b = _r(s, i, t - 1 / 3);
    }
    return this;
  }
  setStyle(t) {
    function e(i) {
      i !== void 0 && parseFloat(i) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let n;
    if (n = /^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(t)) {
      let i;
      const s = n[1], a = n[2];
      switch (s) {
        case "rgb":
        case "rgba":
          if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return this.r = Math.min(255, parseInt(i[1], 10)) / 255, this.g = Math.min(255, parseInt(i[2], 10)) / 255, this.b = Math.min(255, parseInt(i[3], 10)) / 255, e(i[4]), this;
          if (i = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return this.r = Math.min(100, parseInt(i[1], 10)) / 100, this.g = Math.min(100, parseInt(i[2], 10)) / 100, this.b = Math.min(100, parseInt(i[3], 10)) / 100, e(i[4]), this;
          break;
        case "hsl":
        case "hsla":
          if (i = /^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) {
            const o = parseFloat(i[1]) / 360, c = parseInt(i[2], 10) / 100, l = parseInt(i[3], 10) / 100;
            return e(i[4]), this.setHSL(o, c, l);
          }
          break;
      }
    } else if (n = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const i = n[1], s = i.length;
      if (s === 3)
        return this.r = parseInt(i.charAt(0) + i.charAt(0), 16) / 255, this.g = parseInt(i.charAt(1) + i.charAt(1), 16) / 255, this.b = parseInt(i.charAt(2) + i.charAt(2), 16) / 255, this;
      if (s === 6)
        return this.r = parseInt(i.charAt(0) + i.charAt(1), 16) / 255, this.g = parseInt(i.charAt(2) + i.charAt(3), 16) / 255, this.b = parseInt(i.charAt(4) + i.charAt(5), 16) / 255, this;
    }
    return t && t.length > 0 ? this.setColorName(t) : this;
  }
  setColorName(t) {
    const e = Da[t.toLowerCase()];
    return e !== void 0 ? this.setHex(e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copyGammaToLinear(t, e = 2) {
    return this.r = Math.pow(t.r, e), this.g = Math.pow(t.g, e), this.b = Math.pow(t.b, e), this;
  }
  copyLinearToGamma(t, e = 2) {
    const n = e > 0 ? 1 / e : 1;
    return this.r = Math.pow(t.r, n), this.g = Math.pow(t.g, n), this.b = Math.pow(t.b, n), this;
  }
  convertGammaToLinear(t) {
    return this.copyGammaToLinear(this, t), this;
  }
  convertLinearToGamma(t) {
    return this.copyLinearToGamma(this, t), this;
  }
  copySRGBToLinear(t) {
    return this.r = vr(t.r), this.g = vr(t.g), this.b = vr(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = Mr(t.r), this.g = Mr(t.g), this.b = Mr(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex() {
    return this.r * 255 << 16 ^ this.g * 255 << 8 ^ this.b * 255 << 0;
  }
  getHexString() {
    return ("000000" + this.getHex().toString(16)).slice(-6);
  }
  getHSL(t) {
    t === void 0 && (console.warn("THREE.Color: .getHSL() target is now required"), t = { h: 0, s: 0, l: 0 });
    const e = this.r, n = this.g, i = this.b, s = Math.max(e, n, i), a = Math.min(e, n, i);
    let o, c;
    const l = (a + s) / 2;
    if (a === s)
      o = 0, c = 0;
    else {
      const d = s - a;
      switch (c = l <= 0.5 ? d / (s + a) : d / (2 - s - a), s) {
        case e:
          o = (n - i) / d + (n < i ? 6 : 0);
          break;
        case n:
          o = (i - e) / d + 2;
          break;
        case i:
          o = (e - n) / d + 4;
          break;
      }
      o /= 6;
    }
    return t.h = o, t.s = c, t.l = l, t;
  }
  getStyle() {
    return "rgb(" + (this.r * 255 | 0) + "," + (this.g * 255 | 0) + "," + (this.b * 255 | 0) + ")";
  }
  offsetHSL(t, e, n) {
    return this.getHSL(Me), Me.h += t, Me.s += e, Me.l += n, this.setHSL(Me.h, Me.s, Me.l), this;
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(Me), t.getHSL(yi);
    const n = rr(Me.h, yi.h, e), i = rr(Me.s, yi.s, e), s = rr(Me.l, yi.l, e);
    return this.setHSL(n, i, s), this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), t.normalized === !0 && (this.r /= 255, this.g /= 255, this.b /= 255), this;
  }
  toJSON() {
    return this.getHex();
  }
}
at.NAMES = Da;
at.prototype.isColor = !0;
at.prototype.r = 1;
at.prototype.g = 1;
at.prototype.b = 1;
class Qr extends Kt {
  constructor(t) {
    super(), this.type = "MeshBasicMaterial", this.color = new at(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this;
  }
}
Qr.prototype.isMeshBasicMaterial = !0;
const Gt = new T(), _i = new J();
class Qt {
  constructor(t, e, n) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n === !0, this.usage = 35044, this.updateRange = { offset: 0, count: -1 }, this.version = 0, this.onUploadCallback = function() {
    };
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let i = 0, s = this.itemSize; i < s; i++)
      this.array[t + i] = e.array[n + i];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  copyColorsArray(t) {
    const e = this.array;
    let n = 0;
    for (let i = 0, s = t.length; i < s; i++) {
      let a = t[i];
      a === void 0 && (console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined", i), a = new at()), e[n++] = a.r, e[n++] = a.g, e[n++] = a.b;
    }
    return this;
  }
  copyVector2sArray(t) {
    const e = this.array;
    let n = 0;
    for (let i = 0, s = t.length; i < s; i++) {
      let a = t[i];
      a === void 0 && (console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined", i), a = new J()), e[n++] = a.x, e[n++] = a.y;
    }
    return this;
  }
  copyVector3sArray(t) {
    const e = this.array;
    let n = 0;
    for (let i = 0, s = t.length; i < s; i++) {
      let a = t[i];
      a === void 0 && (console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined", i), a = new T()), e[n++] = a.x, e[n++] = a.y, e[n++] = a.z;
    }
    return this;
  }
  copyVector4sArray(t) {
    const e = this.array;
    let n = 0;
    for (let i = 0, s = t.length; i < s; i++) {
      let a = t[i];
      a === void 0 && (console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined", i), a = new Bt()), e[n++] = a.x, e[n++] = a.y, e[n++] = a.z, e[n++] = a.w;
    }
    return this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        _i.fromBufferAttribute(this, e), _i.applyMatrix3(t), this.setXY(e, _i.x, _i.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        Gt.fromBufferAttribute(this, e), Gt.applyMatrix3(t), this.setXYZ(e, Gt.x, Gt.y, Gt.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Gt.x = this.getX(e), Gt.y = this.getY(e), Gt.z = this.getZ(e), Gt.applyMatrix4(t), this.setXYZ(e, Gt.x, Gt.y, Gt.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Gt.x = this.getX(e), Gt.y = this.getY(e), Gt.z = this.getZ(e), Gt.applyNormalMatrix(t), this.setXYZ(e, Gt.x, Gt.y, Gt.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Gt.x = this.getX(e), Gt.y = this.getY(e), Gt.z = this.getZ(e), Gt.transformDirection(t), this.setXYZ(e, Gt.x, Gt.y, Gt.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getX(t) {
    return this.array[t * this.itemSize];
  }
  setX(t, e) {
    return this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    return this.array[t * this.itemSize + 1];
  }
  setY(t, e) {
    return this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    return this.array[t * this.itemSize + 2];
  }
  setZ(t, e) {
    return this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    return this.array[t * this.itemSize + 3];
  }
  setW(t, e) {
    return this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t *= this.itemSize, this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, s) {
    return t *= this.itemSize, this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this.array[t + 3] = s, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.prototype.slice.call(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== 35044 && (t.usage = this.usage), (this.updateRange.offset !== 0 || this.updateRange.count !== -1) && (t.updateRange = this.updateRange), t;
  }
}
Qt.prototype.isBufferAttribute = !0;
class Fa extends Qt {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class Na extends Qt {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class $o extends Qt {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
$o.prototype.isFloat16BufferAttribute = !0;
class kt extends Qt {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
function Ia(r) {
  if (r.length === 0) return -1 / 0;
  let t = r[0];
  for (let e = 1, n = r.length; e < n; ++e)
    r[e] > t && (t = r[e]);
  return t;
}
let Qo = 0;
const Ae = new dt(), wr = new Rt(), Mn = new T(), fe = new xe(), Xn = new xe(), Jt = new T();
class It extends un {
  constructor() {
    super(), Object.defineProperty(this, "id", { value: Qo++ }), this.uuid = Pe(), this.name = "", this.type = "BufferGeometry", this.index = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Ia(t) > 65535 ? Na : Fa)(t, 1) : this.index = t, this;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({
      start: t,
      count: e,
      materialIndex: n
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const s = new ee().getNormalMatrix(t);
      n.applyNormalMatrix(s), n.needsUpdate = !0;
    }
    const i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(t), i.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  rotateX(t) {
    return Ae.makeRotationX(t), this.applyMatrix4(Ae), this;
  }
  rotateY(t) {
    return Ae.makeRotationY(t), this.applyMatrix4(Ae), this;
  }
  rotateZ(t) {
    return Ae.makeRotationZ(t), this.applyMatrix4(Ae), this;
  }
  translate(t, e, n) {
    return Ae.makeTranslation(t, e, n), this.applyMatrix4(Ae), this;
  }
  scale(t, e, n) {
    return Ae.makeScale(t, e, n), this.applyMatrix4(Ae), this;
  }
  lookAt(t) {
    return wr.lookAt(t), wr.updateMatrix(), this.applyMatrix4(wr.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Mn).negate(), this.translate(Mn.x, Mn.y, Mn.z), this;
  }
  setFromPoints(t) {
    const e = [];
    for (let n = 0, i = t.length; n < i; n++) {
      const s = t[n];
      e.push(s.x, s.y, s.z || 0);
    }
    return this.setAttribute("position", new kt(e, 3)), this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new xe());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".', this), this.boundingBox.set(
        new T(-1 / 0, -1 / 0, -1 / 0),
        new T(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, i = e.length; n < i; n++) {
          const s = e[n];
          fe.setFromBufferAttribute(s), this.morphTargetsRelative ? (Jt.addVectors(this.boundingBox.min, fe.min), this.boundingBox.expandByPoint(Jt), Jt.addVectors(this.boundingBox.max, fe.max), this.boundingBox.expandByPoint(Jt)) : (this.boundingBox.expandByPoint(fe.min), this.boundingBox.expandByPoint(fe.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Bn());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".', this), this.boundingSphere.set(new T(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (fe.setFromBufferAttribute(t), e)
        for (let s = 0, a = e.length; s < a; s++) {
          const o = e[s];
          Xn.setFromBufferAttribute(o), this.morphTargetsRelative ? (Jt.addVectors(fe.min, Xn.min), fe.expandByPoint(Jt), Jt.addVectors(fe.max, Xn.max), fe.expandByPoint(Jt)) : (fe.expandByPoint(Xn.min), fe.expandByPoint(Xn.max));
        }
      fe.getCenter(n);
      let i = 0;
      for (let s = 0, a = t.count; s < a; s++)
        Jt.fromBufferAttribute(t, s), i = Math.max(i, n.distanceToSquared(Jt));
      if (e)
        for (let s = 0, a = e.length; s < a; s++) {
          const o = e[s], c = this.morphTargetsRelative;
          for (let l = 0, d = o.count; l < d; l++)
            Jt.fromBufferAttribute(o, l), c && (Mn.fromBufferAttribute(t, l), Jt.add(Mn)), i = Math.max(i, n.distanceToSquared(Jt));
        }
      this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeFaceNormals() {
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = t.array, i = e.position.array, s = e.normal.array, a = e.uv.array, o = i.length / 3;
    e.tangent === void 0 && this.setAttribute("tangent", new Qt(new Float32Array(4 * o), 4));
    const c = e.tangent.array, l = [], d = [];
    for (let z = 0; z < o; z++)
      l[z] = new T(), d[z] = new T();
    const h = new T(), u = new T(), f = new T(), p = new J(), x = new J(), y = new J(), g = new T(), m = new T();
    function S(z, G, N) {
      h.fromArray(i, z * 3), u.fromArray(i, G * 3), f.fromArray(i, N * 3), p.fromArray(a, z * 2), x.fromArray(a, G * 2), y.fromArray(a, N * 2), u.sub(h), f.sub(h), x.sub(p), y.sub(p);
      const A = 1 / (x.x * y.y - y.x * x.y);
      isFinite(A) && (g.copy(u).multiplyScalar(y.y).addScaledVector(f, -x.y).multiplyScalar(A), m.copy(f).multiplyScalar(x.x).addScaledVector(u, -y.x).multiplyScalar(A), l[z].add(g), l[G].add(g), l[N].add(g), d[z].add(m), d[G].add(m), d[N].add(m));
    }
    let b = this.groups;
    b.length === 0 && (b = [{
      start: 0,
      count: n.length
    }]);
    for (let z = 0, G = b.length; z < G; ++z) {
      const N = b[z], A = N.start, D = N.count;
      for (let P = A, C = A + D; P < C; P += 3)
        S(
          n[P + 0],
          n[P + 1],
          n[P + 2]
        );
    }
    const w = new T(), _ = new T(), L = new T(), F = new T();
    function I(z) {
      L.fromArray(s, z * 3), F.copy(L);
      const G = l[z];
      w.copy(G), w.sub(L.multiplyScalar(L.dot(G))).normalize(), _.crossVectors(F, G);
      const A = _.dot(d[z]) < 0 ? -1 : 1;
      c[z * 4] = w.x, c[z * 4 + 1] = w.y, c[z * 4 + 2] = w.z, c[z * 4 + 3] = A;
    }
    for (let z = 0, G = b.length; z < G; ++z) {
      const N = b[z], A = N.start, D = N.count;
      for (let P = A, C = A + D; P < C; P += 3)
        I(n[P + 0]), I(n[P + 1]), I(n[P + 2]);
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Qt(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let u = 0, f = n.count; u < f; u++)
          n.setXYZ(u, 0, 0, 0);
      const i = new T(), s = new T(), a = new T(), o = new T(), c = new T(), l = new T(), d = new T(), h = new T();
      if (t)
        for (let u = 0, f = t.count; u < f; u += 3) {
          const p = t.getX(u + 0), x = t.getX(u + 1), y = t.getX(u + 2);
          i.fromBufferAttribute(e, p), s.fromBufferAttribute(e, x), a.fromBufferAttribute(e, y), d.subVectors(a, s), h.subVectors(i, s), d.cross(h), o.fromBufferAttribute(n, p), c.fromBufferAttribute(n, x), l.fromBufferAttribute(n, y), o.add(d), c.add(d), l.add(d), n.setXYZ(p, o.x, o.y, o.z), n.setXYZ(x, c.x, c.y, c.z), n.setXYZ(y, l.x, l.y, l.z);
        }
      else
        for (let u = 0, f = e.count; u < f; u += 3)
          i.fromBufferAttribute(e, u + 0), s.fromBufferAttribute(e, u + 1), a.fromBufferAttribute(e, u + 2), d.subVectors(a, s), h.subVectors(i, s), d.cross(h), n.setXYZ(u + 0, d.x, d.y, d.z), n.setXYZ(u + 1, d.x, d.y, d.z), n.setXYZ(u + 2, d.x, d.y, d.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  merge(t, e) {
    if (!(t && t.isBufferGeometry)) {
      console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.", t);
      return;
    }
    e === void 0 && (e = 0, console.warn(
      "THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."
    ));
    const n = this.attributes;
    for (const i in n) {
      if (t.attributes[i] === void 0) continue;
      const a = n[i].array, o = t.attributes[i], c = o.array, l = o.itemSize * e, d = Math.min(c.length, a.length - l);
      for (let h = 0, u = l; h < d; h++, u++)
        a[u] = c[h];
    }
    return this;
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      Jt.fromBufferAttribute(t, e), Jt.normalize(), t.setXYZ(e, Jt.x, Jt.y, Jt.z);
  }
  toNonIndexed() {
    function t(o, c) {
      const l = o.array, d = o.itemSize, h = o.normalized, u = new l.constructor(c.length * d);
      let f = 0, p = 0;
      for (let x = 0, y = c.length; x < y; x++) {
        f = c[x] * d;
        for (let g = 0; g < d; g++)
          u[p++] = l[f++];
      }
      return new Qt(u, d, h);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new It(), n = this.index.array, i = this.attributes;
    for (const o in i) {
      const c = i[o], l = t(c, n);
      e.setAttribute(o, l);
    }
    const s = this.morphAttributes;
    for (const o in s) {
      const c = [], l = s[o];
      for (let d = 0, h = l.length; d < h; d++) {
        const u = l[d], f = t(u, n);
        c.push(f);
      }
      e.morphAttributes[o] = c;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, c = a.length; o < c; o++) {
      const l = a[o];
      e.addGroup(l.start, l.count, l.materialIndex);
    }
    return e;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.5,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const c = this.parameters;
      for (const l in c)
        c[l] !== void 0 && (t[l] = c[l]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const n = this.attributes;
    for (const c in n) {
      const l = n[c];
      t.data.attributes[c] = l.toJSON(t.data);
    }
    const i = {};
    let s = !1;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], d = [];
      for (let h = 0, u = l.length; h < u; h++) {
        const f = l[h];
        d.push(f.toJSON(t.data));
      }
      d.length > 0 && (i[c] = d, s = !0);
    }
    s && (t.data.morphAttributes = i, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return o !== null && (t.data.boundingSphere = {
      center: o.center.toArray(),
      radius: o.radius
    }), t;
  }
  clone() {
    return new It().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const n = t.index;
    n !== null && this.setIndex(n.clone(e));
    const i = t.attributes;
    for (const l in i) {
      const d = i[l];
      this.setAttribute(l, d.clone(e));
    }
    const s = t.morphAttributes;
    for (const l in s) {
      const d = [], h = s[l];
      for (let u = 0, f = h.length; u < f; u++)
        d.push(h[u].clone(e));
      this.morphAttributes[l] = d;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const a = t.groups;
    for (let l = 0, d = a.length; l < d; l++) {
      const h = a[l];
      this.addGroup(h.start, h.count, h.materialIndex);
    }
    const o = t.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const c = t.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
It.prototype.isBufferGeometry = !0;
const Ps = /* @__PURE__ */ new dt(), wn = /* @__PURE__ */ new zn(), br = /* @__PURE__ */ new Bn(), Xe = /* @__PURE__ */ new T(), Ye = /* @__PURE__ */ new T(), je = /* @__PURE__ */ new T(), Sr = /* @__PURE__ */ new T(), Tr = /* @__PURE__ */ new T(), Er = /* @__PURE__ */ new T(), vi = /* @__PURE__ */ new T(), Mi = /* @__PURE__ */ new T(), wi = /* @__PURE__ */ new T(), bi = /* @__PURE__ */ new J(), Si = /* @__PURE__ */ new J(), Ti = /* @__PURE__ */ new J(), Ar = /* @__PURE__ */ new T(), Ei = /* @__PURE__ */ new T();
class $t extends Rt {
  constructor(t = new It(), e = new Qr()) {
    super(), this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t) {
    return super.copy(t), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const t = this.geometry;
    if (t.isBufferGeometry) {
      const e = t.morphAttributes, n = Object.keys(e);
      if (n.length > 0) {
        const i = e[n[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let s = 0, a = i.length; s < a; s++) {
            const o = i[s].name || String(s);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s;
          }
        }
      }
    } else {
      const e = t.morphTargets;
      e !== void 0 && e.length > 0 && console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
    }
  }
  raycast(t, e) {
    const n = this.geometry, i = this.material, s = this.matrixWorld;
    if (i === void 0 || (n.boundingSphere === null && n.computeBoundingSphere(), br.copy(n.boundingSphere), br.applyMatrix4(s), t.ray.intersectsSphere(br) === !1) || (Ps.copy(s).invert(), wn.copy(t.ray).applyMatrix4(Ps), n.boundingBox !== null && wn.intersectsBox(n.boundingBox) === !1))
      return;
    let a;
    if (n.isBufferGeometry) {
      const o = n.index, c = n.attributes.position, l = n.morphAttributes.position, d = n.morphTargetsRelative, h = n.attributes.uv, u = n.attributes.uv2, f = n.groups, p = n.drawRange;
      if (o !== null)
        if (Array.isArray(i))
          for (let x = 0, y = f.length; x < y; x++) {
            const g = f[x], m = i[g.materialIndex], S = Math.max(g.start, p.start), b = Math.min(g.start + g.count, p.start + p.count);
            for (let w = S, _ = b; w < _; w += 3) {
              const L = o.getX(w), F = o.getX(w + 1), I = o.getX(w + 2);
              a = Ai(this, m, t, wn, c, l, d, h, u, L, F, I), a && (a.faceIndex = Math.floor(w / 3), a.face.materialIndex = g.materialIndex, e.push(a));
            }
          }
        else {
          const x = Math.max(0, p.start), y = Math.min(o.count, p.start + p.count);
          for (let g = x, m = y; g < m; g += 3) {
            const S = o.getX(g), b = o.getX(g + 1), w = o.getX(g + 2);
            a = Ai(this, i, t, wn, c, l, d, h, u, S, b, w), a && (a.faceIndex = Math.floor(g / 3), e.push(a));
          }
        }
      else if (c !== void 0)
        if (Array.isArray(i))
          for (let x = 0, y = f.length; x < y; x++) {
            const g = f[x], m = i[g.materialIndex], S = Math.max(g.start, p.start), b = Math.min(g.start + g.count, p.start + p.count);
            for (let w = S, _ = b; w < _; w += 3) {
              const L = w, F = w + 1, I = w + 2;
              a = Ai(this, m, t, wn, c, l, d, h, u, L, F, I), a && (a.faceIndex = Math.floor(w / 3), a.face.materialIndex = g.materialIndex, e.push(a));
            }
          }
        else {
          const x = Math.max(0, p.start), y = Math.min(c.count, p.start + p.count);
          for (let g = x, m = y; g < m; g += 3) {
            const S = g, b = g + 1, w = g + 2;
            a = Ai(this, i, t, wn, c, l, d, h, u, S, b, w), a && (a.faceIndex = Math.floor(g / 3), e.push(a));
          }
        }
    } else n.isGeometry && console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
  }
}
$t.prototype.isMesh = !0;
function Ko(r, t, e, n, i, s, a, o) {
  let c;
  if (t.side === 1 ? c = n.intersectTriangle(a, s, i, !0, o) : c = n.intersectTriangle(i, s, a, t.side !== 2, o), c === null) return null;
  Ei.copy(o), Ei.applyMatrix4(r.matrixWorld);
  const l = e.ray.origin.distanceTo(Ei);
  return l < e.near || l > e.far ? null : {
    distance: l,
    point: Ei.clone(),
    object: r
  };
}
function Ai(r, t, e, n, i, s, a, o, c, l, d, h) {
  Xe.fromBufferAttribute(i, l), Ye.fromBufferAttribute(i, d), je.fromBufferAttribute(i, h);
  const u = r.morphTargetInfluences;
  if (t.morphTargets && s && u) {
    vi.set(0, 0, 0), Mi.set(0, 0, 0), wi.set(0, 0, 0);
    for (let p = 0, x = s.length; p < x; p++) {
      const y = u[p], g = s[p];
      y !== 0 && (Sr.fromBufferAttribute(g, l), Tr.fromBufferAttribute(g, d), Er.fromBufferAttribute(g, h), a ? (vi.addScaledVector(Sr, y), Mi.addScaledVector(Tr, y), wi.addScaledVector(Er, y)) : (vi.addScaledVector(Sr.sub(Xe), y), Mi.addScaledVector(Tr.sub(Ye), y), wi.addScaledVector(Er.sub(je), y)));
    }
    Xe.add(vi), Ye.add(Mi), je.add(wi);
  }
  r.isSkinnedMesh && t.skinning && (r.boneTransform(l, Xe), r.boneTransform(d, Ye), r.boneTransform(h, je));
  const f = Ko(r, t, e, n, Xe, Ye, je, Ar);
  if (f) {
    o && (bi.fromBufferAttribute(o, l), Si.fromBufferAttribute(o, d), Ti.fromBufferAttribute(o, h), f.uv = Zt.getUV(Ar, Xe, Ye, je, bi, Si, Ti, new J())), c && (bi.fromBufferAttribute(c, l), Si.fromBufferAttribute(c, d), Ti.fromBufferAttribute(c, h), f.uv2 = Zt.getUV(Ar, Xe, Ye, je, bi, Si, Ti, new J()));
    const p = {
      a: l,
      b: d,
      c: h,
      normal: new T(),
      materialIndex: 0
    };
    Zt.getNormal(Xe, Ye, je, p.normal), f.face = p;
  }
  return f;
}
class ke extends It {
  constructor(t = 1, e = 1, n = 1, i = 1, s = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: i,
      heightSegments: s,
      depthSegments: a
    };
    const o = this;
    i = Math.floor(i), s = Math.floor(s), a = Math.floor(a);
    const c = [], l = [], d = [], h = [];
    let u = 0, f = 0;
    p("z", "y", "x", -1, -1, n, e, t, a, s, 0), p("z", "y", "x", 1, -1, n, e, -t, a, s, 1), p("x", "z", "y", 1, 1, t, n, e, i, a, 2), p("x", "z", "y", 1, -1, t, n, -e, i, a, 3), p("x", "y", "z", 1, -1, t, e, n, i, s, 4), p("x", "y", "z", -1, -1, t, e, -n, i, s, 5), this.setIndex(c), this.setAttribute("position", new kt(l, 3)), this.setAttribute("normal", new kt(d, 3)), this.setAttribute("uv", new kt(h, 2));
    function p(x, y, g, m, S, b, w, _, L, F, I) {
      const z = b / L, G = w / F, N = b / 2, A = w / 2, D = _ / 2, P = L + 1, C = F + 1;
      let k = 0, Y = 0;
      const X = new T();
      for (let it = 0; it < C; it++) {
        const K = it * G - A;
        for (let lt = 0; lt < P; lt++) {
          const pt = lt * z - N;
          X[x] = pt * m, X[y] = K * S, X[g] = D, l.push(X.x, X.y, X.z), X[x] = 0, X[y] = 0, X[g] = _ > 0 ? 1 : -1, d.push(X.x, X.y, X.z), h.push(lt / L), h.push(1 - it / F), k += 1;
        }
      }
      for (let it = 0; it < F; it++)
        for (let K = 0; K < L; K++) {
          const lt = u + K + P * it, pt = u + K + P * (it + 1), H = u + (K + 1) + P * (it + 1), Tt = u + (K + 1) + P * it;
          c.push(lt, pt, Tt), c.push(pt, H, Tt), Y += 6;
        }
      o.addGroup(f, Y, I), f += Y, u += k;
    }
  }
}
function Dn(r) {
  const t = {};
  for (const e in r) {
    t[e] = {};
    for (const n in r[e]) {
      const i = r[e][n];
      i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? t[e][n] = i.clone() : Array.isArray(i) ? t[e][n] = i.slice() : t[e][n] = i;
    }
  }
  return t;
}
function ie(r) {
  const t = {};
  for (let e = 0; e < r.length; e++) {
    const n = Dn(r[e]);
    for (const i in n)
      t[i] = n[i];
  }
  return t;
}
const tc = { clone: Dn, merge: ie };
var ec = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, nc = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class hn extends Kt {
  constructor(t) {
    super(), this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.vertexShader = ec, this.fragmentShader = nc, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.extensions = {
      derivatives: !1,
      // set to use derivatives
      fragDepth: !1,
      // set to use fragment depth values
      drawBuffers: !1,
      // set to use draw buffers
      shaderTextureLOD: !1
      // set to use shader texture LOD
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv2: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && (t.attributes !== void 0 && console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."), this.setValues(t));
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Dn(t.uniforms), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.lights = t.lights, this.clipping = t.clipping, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this.morphNormals = t.morphNormals, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const i in this.uniforms) {
      const a = this.uniforms[i].value;
      a && a.isTexture ? e.uniforms[i] = {
        type: "t",
        value: a.toJSON(t).uuid
      } : a && a.isColor ? e.uniforms[i] = {
        type: "c",
        value: a.getHex()
      } : a && a.isVector2 ? e.uniforms[i] = {
        type: "v2",
        value: a.toArray()
      } : a && a.isVector3 ? e.uniforms[i] = {
        type: "v3",
        value: a.toArray()
      } : a && a.isVector4 ? e.uniforms[i] = {
        type: "v4",
        value: a.toArray()
      } : a && a.isMatrix3 ? e.uniforms[i] = {
        type: "m3",
        value: a.toArray()
      } : a && a.isMatrix4 ? e.uniforms[i] = {
        type: "m4",
        value: a.toArray()
      } : e.uniforms[i] = {
        value: a
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader;
    const n = {};
    for (const i in this.extensions)
      this.extensions[i] === !0 && (n[i] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
hn.prototype.isShaderMaterial = !0;
class Kr extends Rt {
  constructor() {
    super(), this.type = "Camera", this.matrixWorldInverse = new dt(), this.projectionMatrix = new dt(), this.projectionMatrixInverse = new dt();
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this;
  }
  getWorldDirection(t) {
    t === void 0 && (console.warn("THREE.Camera: .getWorldDirection() target is now required"), t = new T()), this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(-e[8], -e[9], -e[10]).normalize();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
Kr.prototype.isCamera = !0;
class ue extends Kr {
  constructor(t = 50, e = 1, n = 0.1, i = 2e3) {
    super(), this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = i, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current .filmGauge.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = Or * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(ir * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Or * 2 * Math.atan(
      Math.tan(ir * 0.5 * this.fov) / this.zoom
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *
   * then for each monitor you would call it like this
   *
   *   const w = 1920;
   *   const h = 1080;
   *   const fullWidth = w * 3;
   *   const fullHeight = h * 2;
   *
   *   --A--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   *   --B--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   *   --C--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   *   --D--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   *   --E--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   *   --F--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   *
   *   Note there is no reason monitors have to be the same size or in a grid.
   */
  setViewOffset(t, e, n, i, s, a) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(ir * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, s = -0.5 * i;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = a.fullWidth, l = a.fullHeight;
      s += a.offsetX * i / c, e -= a.offsetY * n / l, i *= a.width / c, n *= a.height / l;
    }
    const o = this.filmOffset;
    o !== 0 && (s += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + i, e, e - n, t, this.far), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
ue.prototype.isPerspectiveCamera = !0;
const bn = 90, Sn = 1;
class ts extends Rt {
  constructor(t, e, n) {
    if (super(), this.type = "CubeCamera", n.isWebGLCubeRenderTarget !== !0) {
      console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");
      return;
    }
    this.renderTarget = n;
    const i = new ue(bn, Sn, t, e);
    i.layers = this.layers, i.up.set(0, -1, 0), i.lookAt(new T(1, 0, 0)), this.add(i);
    const s = new ue(bn, Sn, t, e);
    s.layers = this.layers, s.up.set(0, -1, 0), s.lookAt(new T(-1, 0, 0)), this.add(s);
    const a = new ue(bn, Sn, t, e);
    a.layers = this.layers, a.up.set(0, 0, 1), a.lookAt(new T(0, 1, 0)), this.add(a);
    const o = new ue(bn, Sn, t, e);
    o.layers = this.layers, o.up.set(0, 0, -1), o.lookAt(new T(0, -1, 0)), this.add(o);
    const c = new ue(bn, Sn, t, e);
    c.layers = this.layers, c.up.set(0, -1, 0), c.lookAt(new T(0, 0, 1)), this.add(c);
    const l = new ue(bn, Sn, t, e);
    l.layers = this.layers, l.up.set(0, -1, 0), l.lookAt(new T(0, 0, -1)), this.add(l);
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const n = this.renderTarget, [i, s, a, o, c, l] = this.children, d = t.xr.enabled, h = t.getRenderTarget();
    t.xr.enabled = !1;
    const u = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0), t.render(e, i), t.setRenderTarget(n, 1), t.render(e, s), t.setRenderTarget(n, 2), t.render(e, a), t.setRenderTarget(n, 3), t.render(e, o), t.setRenderTarget(n, 4), t.render(e, c), n.texture.generateMipmaps = u, t.setRenderTarget(n, 5), t.render(e, l), t.setRenderTarget(h), t.xr.enabled = d;
  }
}
class Yi extends ne {
  constructor(t, e, n, i, s, a, o, c, l, d) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : 301, o = o !== void 0 ? o : 1022, super(t, e, n, i, s, a, o, c, l, d), this._needsFlipEnvMap = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
Yi.prototype.isCubeTexture = !0;
class Ba extends ln {
  constructor(t, e, n) {
    Number.isInteger(e) && (console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"), e = n), super(t, t, e), e = e || {}, this.texture = new Yi(void 0, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.encoding), this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006, this.texture._needsFlipEnvMap = !1;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.format = 1023, this.texture.encoding = e.encoding, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, i = new ke(5, 5, 5), s = new hn({
      name: "CubemapFromEquirect",
      uniforms: Dn(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    s.uniforms.tEquirect.value = e;
    const a = new $t(i, s), o = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new ts(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, i) {
    const s = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, i);
    t.setRenderTarget(s);
  }
}
Ba.prototype.isWebGLCubeRenderTarget = !0;
class za extends ne {
  constructor(t, e, n, i, s, a, o, c, l, d, h, u) {
    super(null, a, o, c, l, d, i, s, h, u), this.image = { data: t || null, width: e || 1, height: n || 1 }, this.magFilter = l !== void 0 ? l : 1003, this.minFilter = d !== void 0 ? d : 1003, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.needsUpdate = !0;
  }
}
za.prototype.isDataTexture = !0;
const Tn = /* @__PURE__ */ new Bn(), Li = /* @__PURE__ */ new T();
class ji {
  constructor(t = new Re(), e = new Re(), n = new Re(), i = new Re(), s = new Re(), a = new Re()) {
    this.planes = [t, e, n, i, s, a];
  }
  set(t, e, n, i, s, a) {
    const o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(i), o[4].copy(s), o[5].copy(a), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t) {
    const e = this.planes, n = t.elements, i = n[0], s = n[1], a = n[2], o = n[3], c = n[4], l = n[5], d = n[6], h = n[7], u = n[8], f = n[9], p = n[10], x = n[11], y = n[12], g = n[13], m = n[14], S = n[15];
    return e[0].setComponents(o - i, h - c, x - u, S - y).normalize(), e[1].setComponents(o + i, h + c, x + u, S + y).normalize(), e[2].setComponents(o + s, h + l, x + f, S + g).normalize(), e[3].setComponents(o - s, h - l, x - f, S - g).normalize(), e[4].setComponents(o - a, h - d, x - p, S - m).normalize(), e[5].setComponents(o + a, h + d, x + p, S + m).normalize(), this;
  }
  intersectsObject(t) {
    const e = t.geometry;
    return e.boundingSphere === null && e.computeBoundingSphere(), Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld), this.intersectsSphere(Tn);
  }
  intersectsSprite(t) {
    return Tn.center.set(0, 0, 0), Tn.radius = 0.7071067811865476, Tn.applyMatrix4(t.matrixWorld), this.intersectsSphere(Tn);
  }
  intersectsSphere(t) {
    const e = this.planes, n = t.center, i = -t.radius;
    for (let s = 0; s < 6; s++)
      if (e[s].distanceToPoint(n) < i)
        return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const i = e[n];
      if (Li.x = i.normal.x > 0 ? t.max.x : t.min.x, Li.y = i.normal.y > 0 ? t.max.y : t.min.y, Li.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(Li) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      if (e[n].distanceToPoint(t) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
function Ua() {
  let r = null, t = !1, e = null, n = null;
  function i(s, a) {
    e(s, a), n = r.requestAnimationFrame(i);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = r.requestAnimationFrame(i), t = !0);
    },
    stop: function() {
      r.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(s) {
      e = s;
    },
    setContext: function(s) {
      r = s;
    }
  };
}
function ic(r, t) {
  const e = t.isWebGL2, n = /* @__PURE__ */ new WeakMap();
  function i(l, d) {
    const h = l.array, u = l.usage, f = r.createBuffer();
    r.bindBuffer(d, f), r.bufferData(d, h, u), l.onUploadCallback();
    let p = 5126;
    return h instanceof Float32Array ? p = 5126 : h instanceof Float64Array ? console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array.") : h instanceof Uint16Array ? l.isFloat16BufferAttribute ? e ? p = 5131 : console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.") : p = 5123 : h instanceof Int16Array ? p = 5122 : h instanceof Uint32Array ? p = 5125 : h instanceof Int32Array ? p = 5124 : h instanceof Int8Array ? p = 5120 : h instanceof Uint8Array && (p = 5121), {
      buffer: f,
      type: p,
      bytesPerElement: h.BYTES_PER_ELEMENT,
      version: l.version
    };
  }
  function s(l, d, h) {
    const u = d.array, f = d.updateRange;
    r.bindBuffer(h, l), f.count === -1 ? r.bufferSubData(h, 0, u) : (e ? r.bufferSubData(
      h,
      f.offset * u.BYTES_PER_ELEMENT,
      u,
      f.offset,
      f.count
    ) : r.bufferSubData(
      h,
      f.offset * u.BYTES_PER_ELEMENT,
      u.subarray(f.offset, f.offset + f.count)
    ), f.count = -1);
  }
  function a(l) {
    return l.isInterleavedBufferAttribute && (l = l.data), n.get(l);
  }
  function o(l) {
    l.isInterleavedBufferAttribute && (l = l.data);
    const d = n.get(l);
    d && (r.deleteBuffer(d.buffer), n.delete(l));
  }
  function c(l, d) {
    if (l.isGLBufferAttribute) {
      const u = n.get(l);
      (!u || u.version < l.version) && n.set(l, {
        buffer: l.buffer,
        type: l.type,
        bytesPerElement: l.elementSize,
        version: l.version
      });
      return;
    }
    l.isInterleavedBufferAttribute && (l = l.data);
    const h = n.get(l);
    h === void 0 ? n.set(l, i(l, d)) : h.version < l.version && (s(h.buffer, l, d), h.version = l.version);
  }
  return {
    get: a,
    remove: o,
    update: c
  };
}
class Ga extends It {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: i
    };
    const s = t / 2, a = e / 2, o = Math.floor(n), c = Math.floor(i), l = o + 1, d = c + 1, h = t / o, u = e / c, f = [], p = [], x = [], y = [];
    for (let g = 0; g < d; g++) {
      const m = g * u - a;
      for (let S = 0; S < l; S++) {
        const b = S * h - s;
        p.push(b, -m, 0), x.push(0, 0, 1), y.push(S / o), y.push(1 - g / c);
      }
    }
    for (let g = 0; g < c; g++)
      for (let m = 0; m < o; m++) {
        const S = m + l * g, b = m + l * (g + 1), w = m + 1 + l * (g + 1), _ = m + 1 + l * g;
        f.push(S, b, _), f.push(b, w, _);
      }
    this.setIndex(f), this.setAttribute("position", new kt(p, 3)), this.setAttribute("normal", new kt(x, 3)), this.setAttribute("uv", new kt(y, 2));
  }
}
var rc = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`, sc = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, ac = `#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`, oc = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`, cc = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, lc = "vec3 transformed = vec3( position );", hc = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, uc = `vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( -1.04, 1.04 ) * a004 + r.zw;
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
#else
	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
#endif
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;
	return Fr * fresnel + F0;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + viewDir );
	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	return specularColor * brdf.x + brdf.y;
}
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;
	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness, float NoH) {
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float NoV, float NoL) {
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}
vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {
	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;
	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );
	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );
}
#endif`, dc = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, fc = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`, pc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, mc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, gc = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, xc = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, yc = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, _c = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`, vc = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`, Mc = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`, wc = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, bc = `vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Sc = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Tc = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`, Ec = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Ac = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Lc = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Rc = `
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}`, Cc = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifndef ENVMAP_TYPE_CUBE_UV
		envColor = envMapTexelToLinear( envColor );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Pc = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Dc = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Fc = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Nc = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, Ic = `#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`, Bc = `#ifdef USE_FOG
	varying float fogDepth;
#endif`, zc = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Uc = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Gc = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}`, Hc = `#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`, kc = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Oc = `vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
	#pragma unroll_loop_end
#endif`, Vc = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {
	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( angleCos > spotLight.coneCos ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif`, Wc = `#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
		#else
			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif`, qc = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Xc = `varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)`, Yc = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, jc = `varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)`, Zc = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );
#ifdef REFLECTIVITY
	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );
#endif
#ifdef CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheen;
#endif`, Jc = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;
#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif
};
#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {
	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	#ifdef CLEARCOAT
		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = ccDotNL * directLight.color;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			ccIrradiance *= PI;
		#endif
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
	#else
		float clearcoatDHR = 0.0;
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif
	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef CLEARCOAT
		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
	#else
		float clearcoatDHR = 0.0;
	#endif
	float clearcoatInv = 1.0 - clearcoatDHR;
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, $c = `
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Qc = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );
	#ifdef CLEARCOAT
		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );
	#endif
#endif`, Kc = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`, tl = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, el = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, nl = `#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`, il = `#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`, rl = `#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`, sl = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, al = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, ol = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, cl = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`, ll = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, hl = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`, ul = `#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`, dl = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	transformed += morphTarget0 * morphTargetInfluences[ 0 ];
	transformed += morphTarget1 * morphTargetInfluences[ 1 ];
	transformed += morphTarget2 * morphTargetInfluences[ 2 ];
	transformed += morphTarget3 * morphTargetInfluences[ 3 ];
	#ifndef USE_MORPHNORMALS
		transformed += morphTarget4 * morphTargetInfluences[ 4 ];
		transformed += morphTarget5 * morphTargetInfluences[ 5 ];
		transformed += morphTarget6 * morphTargetInfluences[ 6 ];
		transformed += morphTarget7 * morphTargetInfluences[ 7 ];
	#endif
#endif`, fl = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`, pl = `#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, ml = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`, gl = `#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`, xl = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`, yl = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`, _l = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`, vl = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Ml = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, wl = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, bl = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Sl = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Tl = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, El = `#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ), 
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ), 
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`, Al = `#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, Ll = `#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
		vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
#endif`, Rl = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Cl = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Pl = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif`, Dl = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Fl = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Nl = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Il = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Bl = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, zl = `#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Ul = `#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`, Gl = `#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`, Hl = `#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`, kl = `#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`, Ol = `#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`, Vl = `#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`, Wl = `#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`, ql = `#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`, Xl = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, Yl = `uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`, jl = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Zl = `#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`, Jl = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, $l = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`, Ql = `#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Kl = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, th = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, eh = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`, nh = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, ih = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, rh = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, sh = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, ah = `#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, oh = `uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, ch = `#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, lh = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, hh = `#define MATCAP
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#ifndef FLAT_SHADED
		vNormal = normalize( transformedNormal );
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, uh = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, dh = `#define TOON
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, fh = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, ph = `#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, mh = `#define STANDARD
#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
	uniform float transmission;
#endif
#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif
#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, gh = `#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, xh = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <packing>
#include <uv_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
}`, yh = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`, _h = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, vh = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Mh = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`, wh = `#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, bh = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`, Sh = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`;
const St = {
  alphamap_fragment: rc,
  alphamap_pars_fragment: sc,
  alphatest_fragment: ac,
  aomap_fragment: oc,
  aomap_pars_fragment: cc,
  begin_vertex: lc,
  beginnormal_vertex: hc,
  bsdfs: uc,
  bumpmap_pars_fragment: dc,
  clipping_planes_fragment: fc,
  clipping_planes_pars_fragment: pc,
  clipping_planes_pars_vertex: mc,
  clipping_planes_vertex: gc,
  color_fragment: xc,
  color_pars_fragment: yc,
  color_pars_vertex: _c,
  color_vertex: vc,
  common: Mc,
  cube_uv_reflection_fragment: wc,
  defaultnormal_vertex: bc,
  displacementmap_pars_vertex: Sc,
  displacementmap_vertex: Tc,
  emissivemap_fragment: Ec,
  emissivemap_pars_fragment: Ac,
  encodings_fragment: Lc,
  encodings_pars_fragment: Rc,
  envmap_fragment: Cc,
  envmap_common_pars_fragment: Pc,
  envmap_pars_fragment: Dc,
  envmap_pars_vertex: Fc,
  envmap_physical_pars_fragment: Wc,
  envmap_vertex: Nc,
  fog_vertex: Ic,
  fog_pars_vertex: Bc,
  fog_fragment: zc,
  fog_pars_fragment: Uc,
  gradientmap_pars_fragment: Gc,
  lightmap_fragment: Hc,
  lightmap_pars_fragment: kc,
  lights_lambert_vertex: Oc,
  lights_pars_begin: Vc,
  lights_toon_fragment: qc,
  lights_toon_pars_fragment: Xc,
  lights_phong_fragment: Yc,
  lights_phong_pars_fragment: jc,
  lights_physical_fragment: Zc,
  lights_physical_pars_fragment: Jc,
  lights_fragment_begin: $c,
  lights_fragment_maps: Qc,
  lights_fragment_end: Kc,
  logdepthbuf_fragment: tl,
  logdepthbuf_pars_fragment: el,
  logdepthbuf_pars_vertex: nl,
  logdepthbuf_vertex: il,
  map_fragment: rl,
  map_pars_fragment: sl,
  map_particle_fragment: al,
  map_particle_pars_fragment: ol,
  metalnessmap_fragment: cl,
  metalnessmap_pars_fragment: ll,
  morphnormal_vertex: hl,
  morphtarget_pars_vertex: ul,
  morphtarget_vertex: dl,
  normal_fragment_begin: fl,
  normal_fragment_maps: pl,
  normalmap_pars_fragment: ml,
  clearcoat_normal_fragment_begin: gl,
  clearcoat_normal_fragment_maps: xl,
  clearcoat_pars_fragment: yl,
  packing: _l,
  premultiplied_alpha_fragment: vl,
  project_vertex: Ml,
  dithering_fragment: wl,
  dithering_pars_fragment: bl,
  roughnessmap_fragment: Sl,
  roughnessmap_pars_fragment: Tl,
  shadowmap_pars_fragment: El,
  shadowmap_pars_vertex: Al,
  shadowmap_vertex: Ll,
  shadowmask_pars_fragment: Rl,
  skinbase_vertex: Cl,
  skinning_pars_vertex: Pl,
  skinning_vertex: Dl,
  skinnormal_vertex: Fl,
  specularmap_fragment: Nl,
  specularmap_pars_fragment: Il,
  tonemapping_fragment: Bl,
  tonemapping_pars_fragment: zl,
  transmissionmap_fragment: Ul,
  transmissionmap_pars_fragment: Gl,
  uv_pars_fragment: Hl,
  uv_pars_vertex: kl,
  uv_vertex: Ol,
  uv2_pars_fragment: Vl,
  uv2_pars_vertex: Wl,
  uv2_vertex: ql,
  worldpos_vertex: Xl,
  background_frag: Yl,
  background_vert: jl,
  cube_frag: Zl,
  cube_vert: Jl,
  depth_frag: $l,
  depth_vert: Ql,
  distanceRGBA_frag: Kl,
  distanceRGBA_vert: th,
  equirect_frag: eh,
  equirect_vert: nh,
  linedashed_frag: ih,
  linedashed_vert: rh,
  meshbasic_frag: sh,
  meshbasic_vert: ah,
  meshlambert_frag: oh,
  meshlambert_vert: ch,
  meshmatcap_frag: lh,
  meshmatcap_vert: hh,
  meshtoon_frag: uh,
  meshtoon_vert: dh,
  meshphong_frag: fh,
  meshphong_vert: ph,
  meshphysical_frag: mh,
  meshphysical_vert: gh,
  normal_frag: xh,
  normal_vert: yh,
  points_frag: _h,
  points_vert: vh,
  shadow_frag: Mh,
  shadow_vert: wh,
  sprite_frag: bh,
  sprite_vert: Sh
}, nt = {
  common: {
    diffuse: { value: new at(15658734) },
    opacity: { value: 1 },
    map: { value: null },
    uvTransform: { value: new ee() },
    uv2Transform: { value: new ee() },
    alphaMap: { value: null }
  },
  specularmap: {
    specularMap: { value: null }
  },
  envmap: {
    envMap: { value: null },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    refractionRatio: { value: 0.98 },
    maxMipLevel: { value: 0 }
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 }
  },
  emissivemap: {
    emissiveMap: { value: null }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalScale: { value: new J(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  roughnessmap: {
    roughnessMap: { value: null }
  },
  metalnessmap: {
    metalnessMap: { value: null }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: new at(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotShadowMap: { value: [] },
    spotShadowMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: new at(15658734) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    uvTransform: { value: new ee() }
  },
  sprite: {
    diffuse: { value: new at(15658734) },
    opacity: { value: 1 },
    center: { value: new J(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    alphaMap: { value: null },
    uvTransform: { value: new ee() }
  }
}, Ce = {
  basic: {
    uniforms: ie([
      nt.common,
      nt.specularmap,
      nt.envmap,
      nt.aomap,
      nt.lightmap,
      nt.fog
    ]),
    vertexShader: St.meshbasic_vert,
    fragmentShader: St.meshbasic_frag
  },
  lambert: {
    uniforms: ie([
      nt.common,
      nt.specularmap,
      nt.envmap,
      nt.aomap,
      nt.lightmap,
      nt.emissivemap,
      nt.fog,
      nt.lights,
      {
        emissive: { value: new at(0) }
      }
    ]),
    vertexShader: St.meshlambert_vert,
    fragmentShader: St.meshlambert_frag
  },
  phong: {
    uniforms: ie([
      nt.common,
      nt.specularmap,
      nt.envmap,
      nt.aomap,
      nt.lightmap,
      nt.emissivemap,
      nt.bumpmap,
      nt.normalmap,
      nt.displacementmap,
      nt.fog,
      nt.lights,
      {
        emissive: { value: new at(0) },
        specular: { value: new at(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: St.meshphong_vert,
    fragmentShader: St.meshphong_frag
  },
  standard: {
    uniforms: ie([
      nt.common,
      nt.envmap,
      nt.aomap,
      nt.lightmap,
      nt.emissivemap,
      nt.bumpmap,
      nt.normalmap,
      nt.displacementmap,
      nt.roughnessmap,
      nt.metalnessmap,
      nt.fog,
      nt.lights,
      {
        emissive: { value: new at(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
        // temporary
      }
    ]),
    vertexShader: St.meshphysical_vert,
    fragmentShader: St.meshphysical_frag
  },
  toon: {
    uniforms: ie([
      nt.common,
      nt.aomap,
      nt.lightmap,
      nt.emissivemap,
      nt.bumpmap,
      nt.normalmap,
      nt.displacementmap,
      nt.gradientmap,
      nt.fog,
      nt.lights,
      {
        emissive: { value: new at(0) }
      }
    ]),
    vertexShader: St.meshtoon_vert,
    fragmentShader: St.meshtoon_frag
  },
  matcap: {
    uniforms: ie([
      nt.common,
      nt.bumpmap,
      nt.normalmap,
      nt.displacementmap,
      nt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: St.meshmatcap_vert,
    fragmentShader: St.meshmatcap_frag
  },
  points: {
    uniforms: ie([
      nt.points,
      nt.fog
    ]),
    vertexShader: St.points_vert,
    fragmentShader: St.points_frag
  },
  dashed: {
    uniforms: ie([
      nt.common,
      nt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: St.linedashed_vert,
    fragmentShader: St.linedashed_frag
  },
  depth: {
    uniforms: ie([
      nt.common,
      nt.displacementmap
    ]),
    vertexShader: St.depth_vert,
    fragmentShader: St.depth_frag
  },
  normal: {
    uniforms: ie([
      nt.common,
      nt.bumpmap,
      nt.normalmap,
      nt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: St.normal_vert,
    fragmentShader: St.normal_frag
  },
  sprite: {
    uniforms: ie([
      nt.sprite,
      nt.fog
    ]),
    vertexShader: St.sprite_vert,
    fragmentShader: St.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: new ee() },
      t2D: { value: null }
    },
    vertexShader: St.background_vert,
    fragmentShader: St.background_frag
  },
  /* -------------------------------------------------------------------------
  //	Cube map shader
   ------------------------------------------------------------------------- */
  cube: {
    uniforms: ie([
      nt.envmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: St.cube_vert,
    fragmentShader: St.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: St.equirect_vert,
    fragmentShader: St.equirect_frag
  },
  distanceRGBA: {
    uniforms: ie([
      nt.common,
      nt.displacementmap,
      {
        referencePosition: { value: new T() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: St.distanceRGBA_vert,
    fragmentShader: St.distanceRGBA_frag
  },
  shadow: {
    uniforms: ie([
      nt.lights,
      nt.fog,
      {
        color: { value: new at(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: St.shadow_vert,
    fragmentShader: St.shadow_frag
  }
};
Ce.physical = {
  uniforms: ie([
    Ce.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatNormalScale: { value: new J(1, 1) },
      clearcoatNormalMap: { value: null },
      sheen: { value: new at(0) },
      transmission: { value: 0 },
      transmissionMap: { value: null }
    }
  ]),
  vertexShader: St.meshphysical_vert,
  fragmentShader: St.meshphysical_frag
};
function Th(r, t, e, n, i) {
  const s = new at(0);
  let a = 0, o, c, l = null, d = 0, h = null;
  function u(p, x, y, g) {
    let m = x.isScene === !0 ? x.background : null;
    m && m.isTexture && (m = t.get(m));
    const S = r.xr, b = S.getSession && S.getSession();
    b && b.environmentBlendMode === "additive" && (m = null), m === null ? f(s, a) : m && m.isColor && (f(m, 1), g = !0), (r.autoClear || g) && r.clear(r.autoClearColor, r.autoClearDepth, r.autoClearStencil), m && (m.isCubeTexture || m.mapping === 306) ? (c === void 0 && (c = new $t(
      new ke(1, 1, 1),
      new hn({
        name: "BackgroundCubeMaterial",
        uniforms: Dn(Ce.cube.uniforms),
        vertexShader: Ce.cube.vertexShader,
        fragmentShader: Ce.cube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(w, _, L) {
      this.matrixWorld.copyPosition(L.matrixWorld);
    }, Object.defineProperty(c.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), n.update(c)), c.material.uniforms.envMap.value = m, c.material.uniforms.flipEnvMap.value = m.isCubeTexture && m._needsFlipEnvMap ? -1 : 1, (l !== m || d !== m.version || h !== r.toneMapping) && (c.material.needsUpdate = !0, l = m, d = m.version, h = r.toneMapping), p.unshift(c, c.geometry, c.material, 0, 0, null)) : m && m.isTexture && (o === void 0 && (o = new $t(
      new Ga(2, 2),
      new hn({
        name: "BackgroundMaterial",
        uniforms: Dn(Ce.background.uniforms),
        vertexShader: Ce.background.vertexShader,
        fragmentShader: Ce.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), o.geometry.deleteAttribute("normal"), Object.defineProperty(o.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), n.update(o)), o.material.uniforms.t2D.value = m, m.matrixAutoUpdate === !0 && m.updateMatrix(), o.material.uniforms.uvTransform.value.copy(m.matrix), (l !== m || d !== m.version || h !== r.toneMapping) && (o.material.needsUpdate = !0, l = m, d = m.version, h = r.toneMapping), p.unshift(o, o.geometry, o.material, 0, 0, null));
  }
  function f(p, x) {
    e.buffers.color.setClear(p.r, p.g, p.b, x, i);
  }
  return {
    getClearColor: function() {
      return s;
    },
    setClearColor: function(p, x = 1) {
      s.set(p), a = x, f(s, a);
    },
    getClearAlpha: function() {
      return a;
    },
    setClearAlpha: function(p) {
      a = p, f(s, a);
    },
    render: u
  };
}
function Eh(r, t, e, n) {
  const i = r.getParameter(34921), s = n.isWebGL2 ? null : t.get("OES_vertex_array_object"), a = n.isWebGL2 || s !== null, o = {}, c = x(null);
  let l = c;
  function d(A, D, P, C, k) {
    let Y = !1;
    if (a) {
      const X = p(C, P, D);
      l !== X && (l = X, u(l.object)), Y = y(C, k), Y && g(C, k);
    } else {
      const X = D.wireframe === !0;
      (l.geometry !== C.id || l.program !== P.id || l.wireframe !== X) && (l.geometry = C.id, l.program = P.id, l.wireframe = X, Y = !0);
    }
    A.isInstancedMesh === !0 && (Y = !0), k !== null && e.update(k, 34963), Y && (L(A, D, P, C), k !== null && r.bindBuffer(34963, e.get(k).buffer));
  }
  function h() {
    return n.isWebGL2 ? r.createVertexArray() : s.createVertexArrayOES();
  }
  function u(A) {
    return n.isWebGL2 ? r.bindVertexArray(A) : s.bindVertexArrayOES(A);
  }
  function f(A) {
    return n.isWebGL2 ? r.deleteVertexArray(A) : s.deleteVertexArrayOES(A);
  }
  function p(A, D, P) {
    const C = P.wireframe === !0;
    let k = o[A.id];
    k === void 0 && (k = {}, o[A.id] = k);
    let Y = k[D.id];
    Y === void 0 && (Y = {}, k[D.id] = Y);
    let X = Y[C];
    return X === void 0 && (X = x(h()), Y[C] = X), X;
  }
  function x(A) {
    const D = [], P = [], C = [];
    for (let k = 0; k < i; k++)
      D[k] = 0, P[k] = 0, C[k] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: D,
      enabledAttributes: P,
      attributeDivisors: C,
      object: A,
      attributes: {},
      index: null
    };
  }
  function y(A, D) {
    const P = l.attributes, C = A.attributes;
    let k = 0;
    for (const Y in C) {
      const X = P[Y], it = C[Y];
      if (X === void 0 || X.attribute !== it || X.data !== it.data) return !0;
      k++;
    }
    return l.attributesNum !== k || l.index !== D;
  }
  function g(A, D) {
    const P = {}, C = A.attributes;
    let k = 0;
    for (const Y in C) {
      const X = C[Y], it = {};
      it.attribute = X, X.data && (it.data = X.data), P[Y] = it, k++;
    }
    l.attributes = P, l.attributesNum = k, l.index = D;
  }
  function m() {
    const A = l.newAttributes;
    for (let D = 0, P = A.length; D < P; D++)
      A[D] = 0;
  }
  function S(A) {
    b(A, 0);
  }
  function b(A, D) {
    const P = l.newAttributes, C = l.enabledAttributes, k = l.attributeDivisors;
    P[A] = 1, C[A] === 0 && (r.enableVertexAttribArray(A), C[A] = 1), k[A] !== D && ((n.isWebGL2 ? r : t.get("ANGLE_instanced_arrays"))[n.isWebGL2 ? "vertexAttribDivisor" : "vertexAttribDivisorANGLE"](A, D), k[A] = D);
  }
  function w() {
    const A = l.newAttributes, D = l.enabledAttributes;
    for (let P = 0, C = D.length; P < C; P++)
      D[P] !== A[P] && (r.disableVertexAttribArray(P), D[P] = 0);
  }
  function _(A, D, P, C, k, Y) {
    n.isWebGL2 === !0 && (P === 5124 || P === 5125) ? r.vertexAttribIPointer(A, D, P, k, Y) : r.vertexAttribPointer(A, D, P, C, k, Y);
  }
  function L(A, D, P, C) {
    if (n.isWebGL2 === !1 && (A.isInstancedMesh || C.isInstancedBufferGeometry) && t.get("ANGLE_instanced_arrays") === null)
      return;
    m();
    const k = C.attributes, Y = P.getAttributes(), X = D.defaultAttributeValues;
    for (const it in Y) {
      const K = Y[it];
      if (K >= 0) {
        const lt = k[it];
        if (lt !== void 0) {
          const pt = lt.normalized, H = lt.itemSize, Tt = e.get(lt);
          if (Tt === void 0) continue;
          const At = Tt.buffer, mt = Tt.type, ht = Tt.bytesPerElement;
          if (lt.isInterleavedBufferAttribute) {
            const Et = lt.data, Mt = Et.stride, wt = lt.offset;
            Et && Et.isInstancedInterleavedBuffer ? (b(K, Et.meshPerAttribute), C._maxInstanceCount === void 0 && (C._maxInstanceCount = Et.meshPerAttribute * Et.count)) : S(K), r.bindBuffer(34962, At), _(K, H, mt, pt, Mt * ht, wt * ht);
          } else
            lt.isInstancedBufferAttribute ? (b(K, lt.meshPerAttribute), C._maxInstanceCount === void 0 && (C._maxInstanceCount = lt.meshPerAttribute * lt.count)) : S(K), r.bindBuffer(34962, At), _(K, H, mt, pt, 0, 0);
        } else if (it === "instanceMatrix") {
          const pt = e.get(A.instanceMatrix);
          if (pt === void 0) continue;
          const H = pt.buffer, Tt = pt.type;
          b(K + 0, 1), b(K + 1, 1), b(K + 2, 1), b(K + 3, 1), r.bindBuffer(34962, H), r.vertexAttribPointer(K + 0, 4, Tt, !1, 64, 0), r.vertexAttribPointer(K + 1, 4, Tt, !1, 64, 16), r.vertexAttribPointer(K + 2, 4, Tt, !1, 64, 32), r.vertexAttribPointer(K + 3, 4, Tt, !1, 64, 48);
        } else if (it === "instanceColor") {
          const pt = e.get(A.instanceColor);
          if (pt === void 0) continue;
          const H = pt.buffer, Tt = pt.type;
          b(K, 1), r.bindBuffer(34962, H), r.vertexAttribPointer(K, 3, Tt, !1, 12, 0);
        } else if (X !== void 0) {
          const pt = X[it];
          if (pt !== void 0)
            switch (pt.length) {
              case 2:
                r.vertexAttrib2fv(K, pt);
                break;
              case 3:
                r.vertexAttrib3fv(K, pt);
                break;
              case 4:
                r.vertexAttrib4fv(K, pt);
                break;
              default:
                r.vertexAttrib1fv(K, pt);
            }
        }
      }
    }
    w();
  }
  function F() {
    G();
    for (const A in o) {
      const D = o[A];
      for (const P in D) {
        const C = D[P];
        for (const k in C)
          f(C[k].object), delete C[k];
        delete D[P];
      }
      delete o[A];
    }
  }
  function I(A) {
    if (o[A.id] === void 0) return;
    const D = o[A.id];
    for (const P in D) {
      const C = D[P];
      for (const k in C)
        f(C[k].object), delete C[k];
      delete D[P];
    }
    delete o[A.id];
  }
  function z(A) {
    for (const D in o) {
      const P = o[D];
      if (P[A.id] === void 0) continue;
      const C = P[A.id];
      for (const k in C)
        f(C[k].object), delete C[k];
      delete P[A.id];
    }
  }
  function G() {
    N(), l !== c && (l = c, u(l.object));
  }
  function N() {
    c.geometry = null, c.program = null, c.wireframe = !1;
  }
  return {
    setup: d,
    reset: G,
    resetDefaultState: N,
    dispose: F,
    releaseStatesOfGeometry: I,
    releaseStatesOfProgram: z,
    initAttributes: m,
    enableAttribute: S,
    disableUnusedAttributes: w
  };
}
function Ah(r, t, e, n) {
  const i = n.isWebGL2;
  let s;
  function a(l) {
    s = l;
  }
  function o(l, d) {
    r.drawArrays(s, l, d), e.update(d, s, 1);
  }
  function c(l, d, h) {
    if (h === 0) return;
    let u, f;
    if (i)
      u = r, f = "drawArraysInstanced";
    else if (u = t.get("ANGLE_instanced_arrays"), f = "drawArraysInstancedANGLE", u === null) {
      console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
      return;
    }
    u[f](s, l, d, h), e.update(d, s, h);
  }
  this.setMode = a, this.render = o, this.renderInstances = c;
}
function Lh(r, t, e) {
  let n;
  function i() {
    if (n !== void 0) return n;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const _ = t.get("EXT_texture_filter_anisotropic");
      n = r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      n = 0;
    return n;
  }
  function s(_) {
    if (_ === "highp") {
      if (r.getShaderPrecisionFormat(35633, 36338).precision > 0 && r.getShaderPrecisionFormat(35632, 36338).precision > 0)
        return "highp";
      _ = "mediump";
    }
    return _ === "mediump" && r.getShaderPrecisionFormat(35633, 36337).precision > 0 && r.getShaderPrecisionFormat(35632, 36337).precision > 0 ? "mediump" : "lowp";
  }
  const a = typeof WebGL2RenderingContext < "u" && r instanceof WebGL2RenderingContext || typeof WebGL2ComputeRenderingContext < "u" && r instanceof WebGL2ComputeRenderingContext;
  let o = e.precision !== void 0 ? e.precision : "highp";
  const c = s(o);
  c !== o && (console.warn("THREE.WebGLRenderer:", o, "not supported, using", c, "instead."), o = c);
  const l = e.logarithmicDepthBuffer === !0, d = r.getParameter(34930), h = r.getParameter(35660), u = r.getParameter(3379), f = r.getParameter(34076), p = r.getParameter(34921), x = r.getParameter(36347), y = r.getParameter(36348), g = r.getParameter(36349), m = h > 0, S = a || t.has("OES_texture_float"), b = m && S, w = a ? r.getParameter(36183) : 0;
  return {
    isWebGL2: a,
    getMaxAnisotropy: i,
    getMaxPrecision: s,
    precision: o,
    logarithmicDepthBuffer: l,
    maxTextures: d,
    maxVertexTextures: h,
    maxTextureSize: u,
    maxCubemapSize: f,
    maxAttributes: p,
    maxVertexUniforms: x,
    maxVaryings: y,
    maxFragmentUniforms: g,
    vertexTextures: m,
    floatFragmentTextures: S,
    floatVertexTextures: b,
    maxSamples: w
  };
}
function Rh(r) {
  const t = this;
  let e = null, n = 0, i = !1, s = !1;
  const a = new Re(), o = new ee(), c = { value: null, needsUpdate: !1 };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(h, u, f) {
    const p = h.length !== 0 || u || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || i;
    return i = u, e = d(h, f, 0), n = h.length, p;
  }, this.beginShadows = function() {
    s = !0, d(null);
  }, this.endShadows = function() {
    s = !1, l();
  }, this.setState = function(h, u, f) {
    const p = h.clippingPlanes, x = h.clipIntersection, y = h.clipShadows, g = r.get(h);
    if (!i || p === null || p.length === 0 || s && !y)
      s ? d(null) : l();
    else {
      const m = s ? 0 : n, S = m * 4;
      let b = g.clippingState || null;
      c.value = b, b = d(p, u, S, f);
      for (let w = 0; w !== S; ++w)
        b[w] = e[w];
      g.clippingState = b, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += m;
    }
  };
  function l() {
    c.value !== e && (c.value = e, c.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function d(h, u, f, p) {
    const x = h !== null ? h.length : 0;
    let y = null;
    if (x !== 0) {
      if (y = c.value, p !== !0 || y === null) {
        const g = f + x * 4, m = u.matrixWorldInverse;
        o.getNormalMatrix(m), (y === null || y.length < g) && (y = new Float32Array(g));
        for (let S = 0, b = f; S !== x; ++S, b += 4)
          a.copy(h[S]).applyMatrix4(m, o), a.normal.toArray(y, b), y[b + 3] = a.constant;
      }
      c.value = y, c.needsUpdate = !0;
    }
    return t.numPlanes = x, t.numIntersection = 0, y;
  }
}
function Ch(r) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, o) {
    return o === 303 ? a.mapping = 301 : o === 304 && (a.mapping = 302), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      const o = a.mapping;
      if (o === 303 || o === 304)
        if (t.has(a)) {
          const c = t.get(a).texture;
          return e(c, a.mapping);
        } else {
          const c = a.image;
          if (c && c.height > 0) {
            const l = r.getRenderTarget(), d = new Ba(c.height / 2);
            return d.fromEquirectangularTexture(r, a), t.set(a, d), r.setRenderTarget(l), a.addEventListener("dispose", i), e(d.texture, a.mapping);
          } else
            return null;
        }
    }
    return a;
  }
  function i(a) {
    const o = a.target;
    o.removeEventListener("dispose", i);
    const c = t.get(o);
    c !== void 0 && (t.delete(o), c.dispose());
  }
  function s() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: s
  };
}
function Ph(r) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let i;
    switch (n) {
      case "WEBGL_depth_texture":
        i = r.getExtension("WEBGL_depth_texture") || r.getExtension("MOZ_WEBGL_depth_texture") || r.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        i = r.getExtension("EXT_texture_filter_anisotropic") || r.getExtension("MOZ_EXT_texture_filter_anisotropic") || r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        i = r.getExtension("WEBGL_compressed_texture_s3tc") || r.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        i = r.getExtension("WEBGL_compressed_texture_pvrtc") || r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        i = r.getExtension(n);
    }
    return t[n] = i, i;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function(n) {
      n.isWebGL2 ? e("EXT_color_buffer_float") : (e("WEBGL_depth_texture"), e("OES_texture_float"), e("OES_texture_half_float"), e("OES_texture_half_float_linear"), e("OES_standard_derivatives"), e("OES_element_index_uint"), e("OES_vertex_array_object"), e("ANGLE_instanced_arrays")), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float");
    },
    get: function(n) {
      const i = e(n);
      return i === null && console.warn("THREE.WebGLRenderer: " + n + " extension not supported."), i;
    }
  };
}
function Dh(r, t, e, n) {
  const i = {}, s = /* @__PURE__ */ new WeakMap();
  function a(h) {
    const u = h.target;
    u.index !== null && t.remove(u.index);
    for (const p in u.attributes)
      t.remove(u.attributes[p]);
    u.removeEventListener("dispose", a), delete i[u.id];
    const f = s.get(u);
    f && (t.remove(f), s.delete(u)), n.releaseStatesOfGeometry(u), u.isInstancedBufferGeometry === !0 && delete u._maxInstanceCount, e.memory.geometries--;
  }
  function o(h, u) {
    return i[u.id] === !0 || (u.addEventListener("dispose", a), i[u.id] = !0, e.memory.geometries++), u;
  }
  function c(h) {
    const u = h.attributes;
    for (const p in u)
      t.update(u[p], 34962);
    const f = h.morphAttributes;
    for (const p in f) {
      const x = f[p];
      for (let y = 0, g = x.length; y < g; y++)
        t.update(x[y], 34962);
    }
  }
  function l(h) {
    const u = [], f = h.index, p = h.attributes.position;
    let x = 0;
    if (f !== null) {
      const m = f.array;
      x = f.version;
      for (let S = 0, b = m.length; S < b; S += 3) {
        const w = m[S + 0], _ = m[S + 1], L = m[S + 2];
        u.push(w, _, _, L, L, w);
      }
    } else {
      const m = p.array;
      x = p.version;
      for (let S = 0, b = m.length / 3 - 1; S < b; S += 3) {
        const w = S + 0, _ = S + 1, L = S + 2;
        u.push(w, _, _, L, L, w);
      }
    }
    const y = new (Ia(u) > 65535 ? Na : Fa)(u, 1);
    y.version = x;
    const g = s.get(h);
    g && t.remove(g), s.set(h, y);
  }
  function d(h) {
    const u = s.get(h);
    if (u) {
      const f = h.index;
      f !== null && u.version < f.version && l(h);
    } else
      l(h);
    return s.get(h);
  }
  return {
    get: o,
    update: c,
    getWireframeAttribute: d
  };
}
function Fh(r, t, e, n) {
  const i = n.isWebGL2;
  let s;
  function a(u) {
    s = u;
  }
  let o, c;
  function l(u) {
    o = u.type, c = u.bytesPerElement;
  }
  function d(u, f) {
    r.drawElements(s, f, o, u * c), e.update(f, s, 1);
  }
  function h(u, f, p) {
    if (p === 0) return;
    let x, y;
    if (i)
      x = r, y = "drawElementsInstanced";
    else if (x = t.get("ANGLE_instanced_arrays"), y = "drawElementsInstancedANGLE", x === null) {
      console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
      return;
    }
    x[y](s, f, o, u * c, p), e.update(f, s, p);
  }
  this.setMode = a, this.setIndex = l, this.render = d, this.renderInstances = h;
}
function Nh(r) {
  const t = {
    geometries: 0,
    textures: 0
  }, e = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(s, a, o) {
    switch (e.calls++, a) {
      case 4:
        e.triangles += o * (s / 3);
        break;
      case 1:
        e.lines += o * (s / 2);
        break;
      case 3:
        e.lines += o * (s - 1);
        break;
      case 2:
        e.lines += o * s;
        break;
      case 0:
        e.points += o * s;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function i() {
    e.frame++, e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: i,
    update: n
  };
}
function Ih(r, t) {
  return r[0] - t[0];
}
function Bh(r, t) {
  return Math.abs(t[1]) - Math.abs(r[1]);
}
function zh(r) {
  const t = {}, e = new Float32Array(8), n = [];
  for (let s = 0; s < 8; s++)
    n[s] = [s, 0];
  function i(s, a, o, c) {
    const l = s.morphTargetInfluences, d = l === void 0 ? 0 : l.length;
    let h = t[a.id];
    if (h === void 0) {
      h = [];
      for (let y = 0; y < d; y++)
        h[y] = [y, 0];
      t[a.id] = h;
    }
    for (let y = 0; y < d; y++) {
      const g = h[y];
      g[0] = y, g[1] = l[y];
    }
    h.sort(Bh);
    for (let y = 0; y < 8; y++)
      y < d && h[y][1] ? (n[y][0] = h[y][0], n[y][1] = h[y][1]) : (n[y][0] = Number.MAX_SAFE_INTEGER, n[y][1] = 0);
    n.sort(Ih);
    const u = o.morphTargets && a.morphAttributes.position, f = o.morphNormals && a.morphAttributes.normal;
    let p = 0;
    for (let y = 0; y < 8; y++) {
      const g = n[y], m = g[0], S = g[1];
      m !== Number.MAX_SAFE_INTEGER && S ? (u && a.getAttribute("morphTarget" + y) !== u[m] && a.setAttribute("morphTarget" + y, u[m]), f && a.getAttribute("morphNormal" + y) !== f[m] && a.setAttribute("morphNormal" + y, f[m]), e[y] = S, p += S) : (u && a.hasAttribute("morphTarget" + y) === !0 && a.deleteAttribute("morphTarget" + y), f && a.hasAttribute("morphNormal" + y) === !0 && a.deleteAttribute("morphNormal" + y), e[y] = 0);
    }
    const x = a.morphTargetsRelative ? 1 : 1 - p;
    c.getUniforms().setValue(r, "morphTargetBaseInfluence", x), c.getUniforms().setValue(r, "morphTargetInfluences", e);
  }
  return {
    update: i
  };
}
function Uh(r, t, e, n) {
  let i = /* @__PURE__ */ new WeakMap();
  function s(c) {
    const l = n.render.frame, d = c.geometry, h = t.get(c, d);
    return i.get(h) !== l && (t.update(h), i.set(h, l)), c.isInstancedMesh && (c.hasEventListener("dispose", o) === !1 && c.addEventListener("dispose", o), e.update(c.instanceMatrix, 34962), c.instanceColor !== null && e.update(c.instanceColor, 34962)), h;
  }
  function a() {
    i = /* @__PURE__ */ new WeakMap();
  }
  function o(c) {
    const l = c.target;
    l.removeEventListener("dispose", o), e.remove(l.instanceMatrix), l.instanceColor !== null && e.remove(l.instanceColor);
  }
  return {
    update: s,
    dispose: a
  };
}
class Ha extends ne {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.needsUpdate = !0;
  }
}
Ha.prototype.isDataTexture2DArray = !0;
class ka extends ne {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.needsUpdate = !0;
  }
}
ka.prototype.isDataTexture3D = !0;
const Oa = new ne(), Gh = new Ha(), Hh = new ka(), Va = new Yi(), Ds = [], Fs = [], Ns = new Float32Array(16), Is = new Float32Array(9), Bs = new Float32Array(4);
function Gn(r, t, e) {
  const n = r[0];
  if (n <= 0 || n > 0) return r;
  const i = t * e;
  let s = Ds[i];
  if (s === void 0 && (s = new Float32Array(i), Ds[i] = s), t !== 0) {
    n.toArray(s, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, r[a].toArray(s, o);
  }
  return s;
}
function le(r, t) {
  if (r.length !== t.length) return !1;
  for (let e = 0, n = r.length; e < n; e++)
    if (r[e] !== t[e]) return !1;
  return !0;
}
function ae(r, t) {
  for (let e = 0, n = t.length; e < n; e++)
    r[e] = t[e];
}
function Wa(r, t) {
  let e = Fs[t];
  e === void 0 && (e = new Int32Array(t), Fs[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = r.allocateTextureUnit();
  return e;
}
function kh(r, t) {
  const e = this.cache;
  e[0] !== t && (r.uniform1f(this.addr, t), e[0] = t);
}
function Oh(r, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (r.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (le(e, t)) return;
    r.uniform2fv(this.addr, t), ae(e, t);
  }
}
function Vh(r, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (r.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (r.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (le(e, t)) return;
    r.uniform3fv(this.addr, t), ae(e, t);
  }
}
function Wh(r, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (r.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (le(e, t)) return;
    r.uniform4fv(this.addr, t), ae(e, t);
  }
}
function qh(r, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (le(e, t)) return;
    r.uniformMatrix2fv(this.addr, !1, t), ae(e, t);
  } else {
    if (le(e, n)) return;
    Bs.set(n), r.uniformMatrix2fv(this.addr, !1, Bs), ae(e, n);
  }
}
function Xh(r, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (le(e, t)) return;
    r.uniformMatrix3fv(this.addr, !1, t), ae(e, t);
  } else {
    if (le(e, n)) return;
    Is.set(n), r.uniformMatrix3fv(this.addr, !1, Is), ae(e, n);
  }
}
function Yh(r, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (le(e, t)) return;
    r.uniformMatrix4fv(this.addr, !1, t), ae(e, t);
  } else {
    if (le(e, n)) return;
    Ns.set(n), r.uniformMatrix4fv(this.addr, !1, Ns), ae(e, n);
  }
}
function jh(r, t) {
  const e = this.cache;
  e[0] !== t && (r.uniform1i(this.addr, t), e[0] = t);
}
function Zh(r, t) {
  const e = this.cache;
  le(e, t) || (r.uniform2iv(this.addr, t), ae(e, t));
}
function Jh(r, t) {
  const e = this.cache;
  le(e, t) || (r.uniform3iv(this.addr, t), ae(e, t));
}
function $h(r, t) {
  const e = this.cache;
  le(e, t) || (r.uniform4iv(this.addr, t), ae(e, t));
}
function Qh(r, t) {
  const e = this.cache;
  e[0] !== t && (r.uniform1ui(this.addr, t), e[0] = t);
}
function Kh(r, t) {
  const e = this.cache;
  le(e, t) || (r.uniform2uiv(this.addr, t), ae(e, t));
}
function tu(r, t) {
  const e = this.cache;
  le(e, t) || (r.uniform3uiv(this.addr, t), ae(e, t));
}
function eu(r, t) {
  const e = this.cache;
  le(e, t) || (r.uniform4uiv(this.addr, t), ae(e, t));
}
function nu(r, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), e.safeSetTexture2D(t || Oa, i);
}
function iu(r, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || Hh, i);
}
function ru(r, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), e.safeSetTextureCube(t || Va, i);
}
function su(r, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || Gh, i);
}
function au(r) {
  switch (r) {
    case 5126:
      return kh;
    case 35664:
      return Oh;
    case 35665:
      return Vh;
    case 35666:
      return Wh;
    case 35674:
      return qh;
    case 35675:
      return Xh;
    case 35676:
      return Yh;
    case 5124:
    case 35670:
      return jh;
    case 35667:
    case 35671:
      return Zh;
    case 35668:
    case 35672:
      return Jh;
    case 35669:
    case 35673:
      return $h;
    case 5125:
      return Qh;
    case 36294:
      return Kh;
    case 36295:
      return tu;
    case 36296:
      return eu;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return nu;
    case 35679:
    case 36299:
    case 36307:
      return iu;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return ru;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return su;
  }
}
function ou(r, t) {
  r.uniform1fv(this.addr, t);
}
function cu(r, t) {
  const e = Gn(t, this.size, 2);
  r.uniform2fv(this.addr, e);
}
function lu(r, t) {
  const e = Gn(t, this.size, 3);
  r.uniform3fv(this.addr, e);
}
function hu(r, t) {
  const e = Gn(t, this.size, 4);
  r.uniform4fv(this.addr, e);
}
function uu(r, t) {
  const e = Gn(t, this.size, 4);
  r.uniformMatrix2fv(this.addr, !1, e);
}
function du(r, t) {
  const e = Gn(t, this.size, 9);
  r.uniformMatrix3fv(this.addr, !1, e);
}
function fu(r, t) {
  const e = Gn(t, this.size, 16);
  r.uniformMatrix4fv(this.addr, !1, e);
}
function pu(r, t) {
  r.uniform1iv(this.addr, t);
}
function mu(r, t) {
  r.uniform2iv(this.addr, t);
}
function gu(r, t) {
  r.uniform3iv(this.addr, t);
}
function xu(r, t) {
  r.uniform4iv(this.addr, t);
}
function yu(r, t) {
  r.uniform1uiv(this.addr, t);
}
function _u(r, t) {
  r.uniform2uiv(this.addr, t);
}
function vu(r, t) {
  r.uniform3uiv(this.addr, t);
}
function Mu(r, t) {
  r.uniform4uiv(this.addr, t);
}
function wu(r, t, e) {
  const n = t.length, i = Wa(e, n);
  r.uniform1iv(this.addr, i);
  for (let s = 0; s !== n; ++s)
    e.safeSetTexture2D(t[s] || Oa, i[s]);
}
function bu(r, t, e) {
  const n = t.length, i = Wa(e, n);
  r.uniform1iv(this.addr, i);
  for (let s = 0; s !== n; ++s)
    e.safeSetTextureCube(t[s] || Va, i[s]);
}
function Su(r) {
  switch (r) {
    case 5126:
      return ou;
    case 35664:
      return cu;
    case 35665:
      return lu;
    case 35666:
      return hu;
    case 35674:
      return uu;
    case 35675:
      return du;
    case 35676:
      return fu;
    case 5124:
    case 35670:
      return pu;
    case 35667:
    case 35671:
      return mu;
    case 35668:
    case 35672:
      return gu;
    case 35669:
    case 35673:
      return xu;
    case 5125:
      return yu;
    case 36294:
      return _u;
    case 36295:
      return vu;
    case 36296:
      return Mu;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return wu;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return bu;
  }
}
function Tu(r, t, e) {
  this.id = r, this.addr = e, this.cache = [], this.setValue = au(t.type);
}
function qa(r, t, e) {
  this.id = r, this.addr = e, this.cache = [], this.size = t.size, this.setValue = Su(t.type);
}
qa.prototype.updateCache = function(r) {
  const t = this.cache;
  r instanceof Float32Array && t.length !== r.length && (this.cache = new Float32Array(r.length)), ae(t, r);
};
function Xa(r) {
  this.id = r, this.seq = [], this.map = {};
}
Xa.prototype.setValue = function(r, t, e) {
  const n = this.seq;
  for (let i = 0, s = n.length; i !== s; ++i) {
    const a = n[i];
    a.setValue(r, t[a.id], e);
  }
};
const Lr = /(\w+)(\])?(\[|\.)?/g;
function zs(r, t) {
  r.seq.push(t), r.map[t.id] = t;
}
function Eu(r, t, e) {
  const n = r.name, i = n.length;
  for (Lr.lastIndex = 0; ; ) {
    const s = Lr.exec(n), a = Lr.lastIndex;
    let o = s[1];
    const c = s[2] === "]", l = s[3];
    if (c && (o = o | 0), l === void 0 || l === "[" && a + 2 === i) {
      zs(e, l === void 0 ? new Tu(o, r, t) : new qa(o, r, t));
      break;
    } else {
      let h = e.map[o];
      h === void 0 && (h = new Xa(o), zs(e, h)), e = h;
    }
  }
}
function Je(r, t) {
  this.seq = [], this.map = {};
  const e = r.getProgramParameter(t, 35718);
  for (let n = 0; n < e; ++n) {
    const i = r.getActiveUniform(t, n), s = r.getUniformLocation(t, i.name);
    Eu(i, s, this);
  }
}
Je.prototype.setValue = function(r, t, e, n) {
  const i = this.map[t];
  i !== void 0 && i.setValue(r, e, n);
};
Je.prototype.setOptional = function(r, t, e) {
  const n = t[e];
  n !== void 0 && this.setValue(r, e, n);
};
Je.upload = function(r, t, e, n) {
  for (let i = 0, s = t.length; i !== s; ++i) {
    const a = t[i], o = e[a.id];
    o.needsUpdate !== !1 && a.setValue(r, o.value, n);
  }
};
Je.seqWithValue = function(r, t) {
  const e = [];
  for (let n = 0, i = r.length; n !== i; ++n) {
    const s = r[n];
    s.id in t && e.push(s);
  }
  return e;
};
function Us(r, t, e) {
  const n = r.createShader(t);
  return r.shaderSource(n, e), r.compileShader(n), n;
}
let Au = 0;
function Lu(r) {
  const t = r.split(`
`);
  for (let e = 0; e < t.length; e++)
    t[e] = e + 1 + ": " + t[e];
  return t.join(`
`);
}
function Ya(r) {
  switch (r) {
    case 3e3:
      return ["Linear", "( value )"];
    case 3001:
      return ["sRGB", "( value )"];
    case 3002:
      return ["RGBE", "( value )"];
    case 3004:
      return ["RGBM", "( value, 7.0 )"];
    case 3005:
      return ["RGBM", "( value, 16.0 )"];
    case 3006:
      return ["RGBD", "( value, 256.0 )"];
    case 3007:
      return ["Gamma", "( value, float( GAMMA_FACTOR ) )"];
    case 3003:
      return ["LogLuv", "( value )"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported encoding:", r), ["Linear", "( value )"];
  }
}
function Gs(r, t, e) {
  const n = r.getShaderParameter(t, 35713), i = r.getShaderInfoLog(t).trim();
  if (n && i === "") return "";
  const s = r.getShaderSource(t);
  return "THREE.WebGLShader: gl.getShaderInfoLog() " + e + `
` + i + Lu(s);
}
function Yn(r, t) {
  const e = Ya(t);
  return "vec4 " + r + "( vec4 value ) { return " + e[0] + "ToLinear" + e[1] + "; }";
}
function Ru(r, t) {
  const e = Ya(t);
  return "vec4 " + r + "( vec4 value ) { return LinearTo" + e[0] + e[1] + "; }";
}
function Cu(r, t) {
  let e;
  switch (t) {
    case 1:
      e = "Linear";
      break;
    case 2:
      e = "Reinhard";
      break;
    case 3:
      e = "OptimizedCineon";
      break;
    case 4:
      e = "ACESFilmic";
      break;
    case 5:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + r + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
function Pu(r) {
  return [
    r.extensionDerivatives || r.envMapCubeUV || r.bumpMap || r.tangentSpaceNormalMap || r.clearcoatNormalMap || r.flatShading || r.shaderID === "physical" ? "#extension GL_OES_standard_derivatives : enable" : "",
    (r.extensionFragDepth || r.logarithmicDepthBuffer) && r.rendererExtensionFragDepth ? "#extension GL_EXT_frag_depth : enable" : "",
    r.extensionDrawBuffers && r.rendererExtensionDrawBuffers ? "#extension GL_EXT_draw_buffers : require" : "",
    (r.extensionShaderTextureLOD || r.envMap) && r.rendererExtensionShaderTextureLod ? "#extension GL_EXT_shader_texture_lod : enable" : ""
  ].filter(ni).join(`
`);
}
function Du(r) {
  const t = [];
  for (const e in r) {
    const n = r[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function Fu(r, t) {
  const e = {}, n = r.getProgramParameter(t, 35721);
  for (let i = 0; i < n; i++) {
    const a = r.getActiveAttrib(t, i).name;
    e[a] = r.getAttribLocation(t, a);
  }
  return e;
}
function ni(r) {
  return r !== "";
}
function Hs(r, t) {
  return r.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function ks(r, t) {
  return r.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const Nu = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Vr(r) {
  return r.replace(Nu, Iu);
}
function Iu(r, t) {
  const e = St[t];
  if (e === void 0)
    throw new Error("Can not resolve #include <" + t + ">");
  return Vr(e);
}
const Bu = /#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g, zu = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Os(r) {
  return r.replace(zu, ja).replace(Bu, Uu);
}
function Uu(r, t, e, n) {
  return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."), ja(r, t, e, n);
}
function ja(r, t, e, n) {
  let i = "";
  for (let s = parseInt(t); s < parseInt(e); s++)
    i += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return i;
}
function Vs(r) {
  let t = "precision " + r.precision + ` float;
precision ` + r.precision + " int;";
  return r.precision === "highp" ? t += `
#define HIGH_PRECISION` : r.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : r.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function Gu(r) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return r.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : r.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : r.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Hu(r) {
  let t = "ENVMAP_TYPE_CUBE";
  if (r.envMap)
    switch (r.envMapMode) {
      case 301:
      case 302:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case 306:
      case 307:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function ku(r) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (r.envMap)
    switch (r.envMapMode) {
      case 302:
      case 307:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function Ou(r) {
  let t = "ENVMAP_BLENDING_NONE";
  if (r.envMap)
    switch (r.combine) {
      case 0:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case 1:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case 2:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function Vu(r, t, e, n) {
  const i = r.getContext(), s = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const c = Gu(e), l = Hu(e), d = ku(e), h = Ou(e), u = r.gammaFactor > 0 ? r.gammaFactor : 1, f = e.isWebGL2 ? "" : Pu(e), p = Du(s), x = i.createProgram();
  let y, g, m = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (y = [
    p
  ].filter(ni).join(`
`), y.length > 0 && (y += `
`), g = [
    f,
    p
  ].filter(ni).join(`
`), g.length > 0 && (g += `
`)) : (y = [
    Vs(e),
    "#define SHADER_NAME " + e.shaderName,
    p,
    e.instancing ? "#define USE_INSTANCING" : "",
    e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    e.supportsVertexTextures ? "#define VERTEX_TEXTURES" : "",
    "#define GAMMA_FACTOR " + u,
    "#define MAX_BONES " + e.maxBones,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + d : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMap && e.objectSpaceNormalMap ? "#define OBJECTSPACE_NORMALMAP" : "",
    e.normalMap && e.tangentSpaceNormalMap ? "#define TANGENTSPACE_NORMALMAP" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.displacementMap && e.supportsVertexTextures ? "#define USE_DISPLACEMENTMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.vertexTangents ? "#define USE_TANGENT" : "",
    e.vertexColors ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUvs ? "#define USE_UV" : "",
    e.uvsVertexOnly ? "#define UVS_VERTEX_ONLY" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.skinning ? "#define USE_SKINNING" : "",
    e.useVertexTexture ? "#define BONE_TEXTURE" : "",
    e.morphTargets ? "#define USE_MORPHTARGETS" : "",
    e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + c : "",
    e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.logarithmicDepthBuffer && e.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_MORPHTARGETS",
    "	attribute vec3 morphTarget0;",
    "	attribute vec3 morphTarget1;",
    "	attribute vec3 morphTarget2;",
    "	attribute vec3 morphTarget3;",
    "	#ifdef USE_MORPHNORMALS",
    "		attribute vec3 morphNormal0;",
    "		attribute vec3 morphNormal1;",
    "		attribute vec3 morphNormal2;",
    "		attribute vec3 morphNormal3;",
    "	#else",
    "		attribute vec3 morphTarget4;",
    "		attribute vec3 morphTarget5;",
    "		attribute vec3 morphTarget6;",
    "		attribute vec3 morphTarget7;",
    "	#endif",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(ni).join(`
`), g = [
    f,
    Vs(e),
    "#define SHADER_NAME " + e.shaderName,
    p,
    e.alphaTest ? "#define ALPHATEST " + e.alphaTest + (e.alphaTest % 1 ? "" : ".0") : "",
    // add '.0' if integer
    "#define GAMMA_FACTOR " + u,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.matcap ? "#define USE_MATCAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + l : "",
    e.envMap ? "#define " + d : "",
    e.envMap ? "#define " + h : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMap && e.objectSpaceNormalMap ? "#define OBJECTSPACE_NORMALMAP" : "",
    e.normalMap && e.tangentSpaceNormalMap ? "#define TANGENTSPACE_NORMALMAP" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.sheen ? "#define USE_SHEEN" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.vertexTangents ? "#define USE_TANGENT" : "",
    e.vertexColors || e.instancingColor ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUvs ? "#define USE_UV" : "",
    e.uvsVertexOnly ? "#define UVS_VERTEX_ONLY" : "",
    e.gradientMap ? "#define USE_GRADIENTMAP" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + c : "",
    e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    e.physicallyCorrectLights ? "#define PHYSICALLY_CORRECT_LIGHTS" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.logarithmicDepthBuffer && e.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
    (e.extensionShaderTextureLOD || e.envMap) && e.rendererExtensionShaderTextureLod ? "#define TEXTURE_LOD_EXT" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    e.toneMapping !== 0 ? "#define TONE_MAPPING" : "",
    e.toneMapping !== 0 ? St.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? Cu("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    St.encodings_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    e.map ? Yn("mapTexelToLinear", e.mapEncoding) : "",
    e.matcap ? Yn("matcapTexelToLinear", e.matcapEncoding) : "",
    e.envMap ? Yn("envMapTexelToLinear", e.envMapEncoding) : "",
    e.emissiveMap ? Yn("emissiveMapTexelToLinear", e.emissiveMapEncoding) : "",
    e.lightMap ? Yn("lightMapTexelToLinear", e.lightMapEncoding) : "",
    Ru("linearToOutputTexel", e.outputEncoding),
    e.depthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(ni).join(`
`)), a = Vr(a), a = Hs(a, e), a = ks(a, e), o = Vr(o), o = Hs(o, e), o = ks(o, e), a = Os(a), o = Os(o), e.isWebGL2 && e.isRawShaderMaterial !== !0 && (m = `#version 300 es
`, y = [
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + y, g = [
    "#define varying in",
    e.glslVersion === _s ? "" : "out highp vec4 pc_fragColor;",
    e.glslVersion === _s ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + g);
  const S = m + y + a, b = m + g + o, w = Us(i, 35633, S), _ = Us(i, 35632, b);
  if (i.attachShader(x, w), i.attachShader(x, _), e.index0AttributeName !== void 0 ? i.bindAttribLocation(x, 0, e.index0AttributeName) : e.morphTargets === !0 && i.bindAttribLocation(x, 0, "position"), i.linkProgram(x), r.debug.checkShaderErrors) {
    const I = i.getProgramInfoLog(x).trim(), z = i.getShaderInfoLog(w).trim(), G = i.getShaderInfoLog(_).trim();
    let N = !0, A = !0;
    if (i.getProgramParameter(x, 35714) === !1) {
      N = !1;
      const D = Gs(i, w, "vertex"), P = Gs(i, _, "fragment");
      console.error("THREE.WebGLProgram: shader error: ", i.getError(), "35715", i.getProgramParameter(x, 35715), "gl.getProgramInfoLog", I, D, P);
    } else I !== "" ? console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()", I) : (z === "" || G === "") && (A = !1);
    A && (this.diagnostics = {
      runnable: N,
      programLog: I,
      vertexShader: {
        log: z,
        prefix: y
      },
      fragmentShader: {
        log: G,
        prefix: g
      }
    });
  }
  i.deleteShader(w), i.deleteShader(_);
  let L;
  this.getUniforms = function() {
    return L === void 0 && (L = new Je(i, x)), L;
  };
  let F;
  return this.getAttributes = function() {
    return F === void 0 && (F = Fu(i, x)), F;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(x), this.program = void 0;
  }, this.name = e.shaderName, this.id = Au++, this.cacheKey = t, this.usedTimes = 1, this.program = x, this.vertexShader = w, this.fragmentShader = _, this;
}
function Wu(r, t, e, n, i, s) {
  const a = [], o = n.isWebGL2, c = n.logarithmicDepthBuffer, l = n.floatVertexTextures, d = n.maxVertexUniforms, h = n.vertexTextures;
  let u = n.precision;
  const f = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  }, p = [
    "precision",
    "isWebGL2",
    "supportsVertexTextures",
    "outputEncoding",
    "instancing",
    "instancingColor",
    "map",
    "mapEncoding",
    "matcap",
    "matcapEncoding",
    "envMap",
    "envMapMode",
    "envMapEncoding",
    "envMapCubeUV",
    "lightMap",
    "lightMapEncoding",
    "aoMap",
    "emissiveMap",
    "emissiveMapEncoding",
    "bumpMap",
    "normalMap",
    "objectSpaceNormalMap",
    "tangentSpaceNormalMap",
    "clearcoatMap",
    "clearcoatRoughnessMap",
    "clearcoatNormalMap",
    "displacementMap",
    "specularMap",
    "roughnessMap",
    "metalnessMap",
    "gradientMap",
    "alphaMap",
    "combine",
    "vertexColors",
    "vertexAlphas",
    "vertexTangents",
    "vertexUvs",
    "uvsVertexOnly",
    "fog",
    "useFog",
    "fogExp2",
    "flatShading",
    "sizeAttenuation",
    "logarithmicDepthBuffer",
    "skinning",
    "maxBones",
    "useVertexTexture",
    "morphTargets",
    "morphNormals",
    "premultipliedAlpha",
    "numDirLights",
    "numPointLights",
    "numSpotLights",
    "numHemiLights",
    "numRectAreaLights",
    "numDirLightShadows",
    "numPointLightShadows",
    "numSpotLightShadows",
    "shadowMapEnabled",
    "shadowMapType",
    "toneMapping",
    "physicallyCorrectLights",
    "alphaTest",
    "doubleSided",
    "flipSided",
    "numClippingPlanes",
    "numClipIntersection",
    "depthPacking",
    "dithering",
    "sheen",
    "transmissionMap"
  ];
  function x(_) {
    const F = _.skeleton.bones;
    if (l)
      return 1024;
    {
      const z = Math.floor((d - 20) / 4), G = Math.min(z, F.length);
      return G < F.length ? (console.warn("THREE.WebGLRenderer: Skeleton has " + F.length + " bones. This GPU supports " + G + "."), 0) : G;
    }
  }
  function y(_) {
    let L;
    return _ && _.isTexture ? L = _.encoding : _ && _.isWebGLRenderTarget ? (console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."), L = _.texture.encoding) : L = 3e3, L;
  }
  function g(_, L, F, I, z) {
    const G = I.fog, N = _.isMeshStandardMaterial ? I.environment : null, A = t.get(_.envMap || N), D = f[_.type], P = z.isSkinnedMesh ? x(z) : 0;
    _.precision !== null && (u = n.getMaxPrecision(_.precision), u !== _.precision && console.warn("THREE.WebGLProgram.getParameters:", _.precision, "not supported, using", u, "instead."));
    let C, k;
    if (D) {
      const it = Ce[D];
      C = it.vertexShader, k = it.fragmentShader;
    } else
      C = _.vertexShader, k = _.fragmentShader;
    const Y = r.getRenderTarget();
    return {
      isWebGL2: o,
      shaderID: D,
      shaderName: _.type,
      vertexShader: C,
      fragmentShader: k,
      defines: _.defines,
      isRawShaderMaterial: _.isRawShaderMaterial === !0,
      glslVersion: _.glslVersion,
      precision: u,
      instancing: z.isInstancedMesh === !0,
      instancingColor: z.isInstancedMesh === !0 && z.instanceColor !== null,
      supportsVertexTextures: h,
      outputEncoding: Y !== null ? y(Y.texture) : r.outputEncoding,
      map: !!_.map,
      mapEncoding: y(_.map),
      matcap: !!_.matcap,
      matcapEncoding: y(_.matcap),
      envMap: !!A,
      envMapMode: A && A.mapping,
      envMapEncoding: y(A),
      envMapCubeUV: !!A && (A.mapping === 306 || A.mapping === 307),
      lightMap: !!_.lightMap,
      lightMapEncoding: y(_.lightMap),
      aoMap: !!_.aoMap,
      emissiveMap: !!_.emissiveMap,
      emissiveMapEncoding: y(_.emissiveMap),
      bumpMap: !!_.bumpMap,
      normalMap: !!_.normalMap,
      objectSpaceNormalMap: _.normalMapType === 1,
      tangentSpaceNormalMap: _.normalMapType === 0,
      clearcoatMap: !!_.clearcoatMap,
      clearcoatRoughnessMap: !!_.clearcoatRoughnessMap,
      clearcoatNormalMap: !!_.clearcoatNormalMap,
      displacementMap: !!_.displacementMap,
      roughnessMap: !!_.roughnessMap,
      metalnessMap: !!_.metalnessMap,
      specularMap: !!_.specularMap,
      alphaMap: !!_.alphaMap,
      gradientMap: !!_.gradientMap,
      sheen: !!_.sheen,
      transmissionMap: !!_.transmissionMap,
      combine: _.combine,
      vertexTangents: _.normalMap && _.vertexTangents,
      vertexColors: _.vertexColors,
      vertexAlphas: _.vertexColors === !0 && z.geometry && z.geometry.attributes.color && z.geometry.attributes.color.itemSize === 4,
      vertexUvs: !!_.map || !!_.bumpMap || !!_.normalMap || !!_.specularMap || !!_.alphaMap || !!_.emissiveMap || !!_.roughnessMap || !!_.metalnessMap || !!_.clearcoatMap || !!_.clearcoatRoughnessMap || !!_.clearcoatNormalMap || !!_.displacementMap || !!_.transmissionMap,
      uvsVertexOnly: !(_.map || _.bumpMap || _.normalMap || _.specularMap || _.alphaMap || _.emissiveMap || _.roughnessMap || _.metalnessMap || _.clearcoatNormalMap || _.transmissionMap) && !!_.displacementMap,
      fog: !!G,
      useFog: _.fog,
      fogExp2: G && G.isFogExp2,
      flatShading: !!_.flatShading,
      sizeAttenuation: _.sizeAttenuation,
      logarithmicDepthBuffer: c,
      skinning: _.skinning && P > 0,
      maxBones: P,
      useVertexTexture: l,
      morphTargets: _.morphTargets,
      morphNormals: _.morphNormals,
      numDirLights: L.directional.length,
      numPointLights: L.point.length,
      numSpotLights: L.spot.length,
      numRectAreaLights: L.rectArea.length,
      numHemiLights: L.hemi.length,
      numDirLightShadows: L.directionalShadowMap.length,
      numPointLightShadows: L.pointShadowMap.length,
      numSpotLightShadows: L.spotShadowMap.length,
      numClippingPlanes: s.numPlanes,
      numClipIntersection: s.numIntersection,
      dithering: _.dithering,
      shadowMapEnabled: r.shadowMap.enabled && F.length > 0,
      shadowMapType: r.shadowMap.type,
      toneMapping: _.toneMapped ? r.toneMapping : 0,
      physicallyCorrectLights: r.physicallyCorrectLights,
      premultipliedAlpha: _.premultipliedAlpha,
      alphaTest: _.alphaTest,
      doubleSided: _.side === 2,
      flipSided: _.side === 1,
      depthPacking: _.depthPacking !== void 0 ? _.depthPacking : !1,
      index0AttributeName: _.index0AttributeName,
      extensionDerivatives: _.extensions && _.extensions.derivatives,
      extensionFragDepth: _.extensions && _.extensions.fragDepth,
      extensionDrawBuffers: _.extensions && _.extensions.drawBuffers,
      extensionShaderTextureLOD: _.extensions && _.extensions.shaderTextureLOD,
      rendererExtensionFragDepth: o || e.has("EXT_frag_depth"),
      rendererExtensionDrawBuffers: o || e.has("WEBGL_draw_buffers"),
      rendererExtensionShaderTextureLod: o || e.has("EXT_shader_texture_lod"),
      customProgramCacheKey: _.customProgramCacheKey()
    };
  }
  function m(_) {
    const L = [];
    if (_.shaderID ? L.push(_.shaderID) : (L.push(_.fragmentShader), L.push(_.vertexShader)), _.defines !== void 0)
      for (const F in _.defines)
        L.push(F), L.push(_.defines[F]);
    if (_.isRawShaderMaterial === !1) {
      for (let F = 0; F < p.length; F++)
        L.push(_[p[F]]);
      L.push(r.outputEncoding), L.push(r.gammaFactor);
    }
    return L.push(_.customProgramCacheKey), L.join();
  }
  function S(_) {
    const L = f[_.type];
    let F;
    if (L) {
      const I = Ce[L];
      F = tc.clone(I.uniforms);
    } else
      F = _.uniforms;
    return F;
  }
  function b(_, L) {
    let F;
    for (let I = 0, z = a.length; I < z; I++) {
      const G = a[I];
      if (G.cacheKey === L) {
        F = G, ++F.usedTimes;
        break;
      }
    }
    return F === void 0 && (F = new Vu(r, L, _, i), a.push(F)), F;
  }
  function w(_) {
    if (--_.usedTimes === 0) {
      const L = a.indexOf(_);
      a[L] = a[a.length - 1], a.pop(), _.destroy();
    }
  }
  return {
    getParameters: g,
    getProgramCacheKey: m,
    getUniforms: S,
    acquireProgram: b,
    releaseProgram: w,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: a
  };
}
function qu() {
  let r = /* @__PURE__ */ new WeakMap();
  function t(s) {
    let a = r.get(s);
    return a === void 0 && (a = {}, r.set(s, a)), a;
  }
  function e(s) {
    r.delete(s);
  }
  function n(s, a, o) {
    r.get(s)[a] = o;
  }
  function i() {
    r = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    remove: e,
    update: n,
    dispose: i
  };
}
function Xu(r, t) {
  return r.groupOrder !== t.groupOrder ? r.groupOrder - t.groupOrder : r.renderOrder !== t.renderOrder ? r.renderOrder - t.renderOrder : r.program !== t.program ? r.program.id - t.program.id : r.material.id !== t.material.id ? r.material.id - t.material.id : r.z !== t.z ? r.z - t.z : r.id - t.id;
}
function Yu(r, t) {
  return r.groupOrder !== t.groupOrder ? r.groupOrder - t.groupOrder : r.renderOrder !== t.renderOrder ? r.renderOrder - t.renderOrder : r.z !== t.z ? t.z - r.z : r.id - t.id;
}
function Ws(r) {
  const t = [];
  let e = 0;
  const n = [], i = [], s = { id: -1 };
  function a() {
    e = 0, n.length = 0, i.length = 0;
  }
  function o(u, f, p, x, y, g) {
    let m = t[e];
    const S = r.get(p);
    return m === void 0 ? (m = {
      id: u.id,
      object: u,
      geometry: f,
      material: p,
      program: S.program || s,
      groupOrder: x,
      renderOrder: u.renderOrder,
      z: y,
      group: g
    }, t[e] = m) : (m.id = u.id, m.object = u, m.geometry = f, m.material = p, m.program = S.program || s, m.groupOrder = x, m.renderOrder = u.renderOrder, m.z = y, m.group = g), e++, m;
  }
  function c(u, f, p, x, y, g) {
    const m = o(u, f, p, x, y, g);
    (p.transparent === !0 ? i : n).push(m);
  }
  function l(u, f, p, x, y, g) {
    const m = o(u, f, p, x, y, g);
    (p.transparent === !0 ? i : n).unshift(m);
  }
  function d(u, f) {
    n.length > 1 && n.sort(u || Xu), i.length > 1 && i.sort(f || Yu);
  }
  function h() {
    for (let u = e, f = t.length; u < f; u++) {
      const p = t[u];
      if (p.id === null) break;
      p.id = null, p.object = null, p.geometry = null, p.material = null, p.program = null, p.group = null;
    }
  }
  return {
    opaque: n,
    transparent: i,
    init: a,
    push: c,
    unshift: l,
    finish: h,
    sort: d
  };
}
function ju(r) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, s) {
    let a;
    return t.has(i) === !1 ? (a = new Ws(r), t.set(i, [a])) : s >= t.get(i).length ? (a = new Ws(r), t.get(i).push(a)) : a = t.get(i)[s], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
function Zu() {
  const r = {};
  return {
    get: function(t) {
      if (r[t.id] !== void 0)
        return r[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new T(),
            color: new at()
          };
          break;
        case "SpotLight":
          e = {
            position: new T(),
            direction: new T(),
            color: new at(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new T(),
            color: new at(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new T(),
            skyColor: new at(),
            groundColor: new at()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new at(),
            position: new T(),
            halfWidth: new T(),
            halfHeight: new T()
          };
          break;
      }
      return r[t.id] = e, e;
    }
  };
}
function Ju() {
  const r = {};
  return {
    get: function(t) {
      if (r[t.id] !== void 0)
        return r[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new J()
          };
          break;
        case "SpotLight":
          e = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new J()
          };
          break;
        case "PointLight":
          e = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new J(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return r[t.id] = e, e;
    }
  };
}
let $u = 0;
function Qu(r, t) {
  return (t.castShadow ? 1 : 0) - (r.castShadow ? 1 : 0);
}
function Ku(r, t) {
  const e = new Zu(), n = Ju(), i = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotShadow: [],
    spotShadowMap: [],
    spotShadowMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: []
  };
  for (let d = 0; d < 9; d++) i.probe.push(new T());
  const s = new T(), a = new dt(), o = new dt();
  function c(d) {
    let h = 0, u = 0, f = 0;
    for (let L = 0; L < 9; L++) i.probe[L].set(0, 0, 0);
    let p = 0, x = 0, y = 0, g = 0, m = 0, S = 0, b = 0, w = 0;
    d.sort(Qu);
    for (let L = 0, F = d.length; L < F; L++) {
      const I = d[L], z = I.color, G = I.intensity, N = I.distance, A = I.shadow && I.shadow.map ? I.shadow.map.texture : null;
      if (I.isAmbientLight)
        h += z.r * G, u += z.g * G, f += z.b * G;
      else if (I.isLightProbe)
        for (let D = 0; D < 9; D++)
          i.probe[D].addScaledVector(I.sh.coefficients[D], G);
      else if (I.isDirectionalLight) {
        const D = e.get(I);
        if (D.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow) {
          const P = I.shadow, C = n.get(I);
          C.shadowBias = P.bias, C.shadowNormalBias = P.normalBias, C.shadowRadius = P.radius, C.shadowMapSize = P.mapSize, i.directionalShadow[p] = C, i.directionalShadowMap[p] = A, i.directionalShadowMatrix[p] = I.shadow.matrix, S++;
        }
        i.directional[p] = D, p++;
      } else if (I.isSpotLight) {
        const D = e.get(I);
        if (D.position.setFromMatrixPosition(I.matrixWorld), D.color.copy(z).multiplyScalar(G), D.distance = N, D.coneCos = Math.cos(I.angle), D.penumbraCos = Math.cos(I.angle * (1 - I.penumbra)), D.decay = I.decay, I.castShadow) {
          const P = I.shadow, C = n.get(I);
          C.shadowBias = P.bias, C.shadowNormalBias = P.normalBias, C.shadowRadius = P.radius, C.shadowMapSize = P.mapSize, i.spotShadow[y] = C, i.spotShadowMap[y] = A, i.spotShadowMatrix[y] = I.shadow.matrix, w++;
        }
        i.spot[y] = D, y++;
      } else if (I.isRectAreaLight) {
        const D = e.get(I);
        D.color.copy(z).multiplyScalar(G), D.halfWidth.set(I.width * 0.5, 0, 0), D.halfHeight.set(0, I.height * 0.5, 0), i.rectArea[g] = D, g++;
      } else if (I.isPointLight) {
        const D = e.get(I);
        if (D.color.copy(I.color).multiplyScalar(I.intensity), D.distance = I.distance, D.decay = I.decay, I.castShadow) {
          const P = I.shadow, C = n.get(I);
          C.shadowBias = P.bias, C.shadowNormalBias = P.normalBias, C.shadowRadius = P.radius, C.shadowMapSize = P.mapSize, C.shadowCameraNear = P.camera.near, C.shadowCameraFar = P.camera.far, i.pointShadow[x] = C, i.pointShadowMap[x] = A, i.pointShadowMatrix[x] = I.shadow.matrix, b++;
        }
        i.point[x] = D, x++;
      } else if (I.isHemisphereLight) {
        const D = e.get(I);
        D.skyColor.copy(I.color).multiplyScalar(G), D.groundColor.copy(I.groundColor).multiplyScalar(G), i.hemi[m] = D, m++;
      }
    }
    g > 0 && (t.isWebGL2 || r.has("OES_texture_float_linear") === !0 ? (i.rectAreaLTC1 = nt.LTC_FLOAT_1, i.rectAreaLTC2 = nt.LTC_FLOAT_2) : r.has("OES_texture_half_float_linear") === !0 ? (i.rectAreaLTC1 = nt.LTC_HALF_1, i.rectAreaLTC2 = nt.LTC_HALF_2) : console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")), i.ambient[0] = h, i.ambient[1] = u, i.ambient[2] = f;
    const _ = i.hash;
    (_.directionalLength !== p || _.pointLength !== x || _.spotLength !== y || _.rectAreaLength !== g || _.hemiLength !== m || _.numDirectionalShadows !== S || _.numPointShadows !== b || _.numSpotShadows !== w) && (i.directional.length = p, i.spot.length = y, i.rectArea.length = g, i.point.length = x, i.hemi.length = m, i.directionalShadow.length = S, i.directionalShadowMap.length = S, i.pointShadow.length = b, i.pointShadowMap.length = b, i.spotShadow.length = w, i.spotShadowMap.length = w, i.directionalShadowMatrix.length = S, i.pointShadowMatrix.length = b, i.spotShadowMatrix.length = w, _.directionalLength = p, _.pointLength = x, _.spotLength = y, _.rectAreaLength = g, _.hemiLength = m, _.numDirectionalShadows = S, _.numPointShadows = b, _.numSpotShadows = w, i.version = $u++);
  }
  function l(d, h) {
    let u = 0, f = 0, p = 0, x = 0, y = 0;
    const g = h.matrixWorldInverse;
    for (let m = 0, S = d.length; m < S; m++) {
      const b = d[m];
      if (b.isDirectionalLight) {
        const w = i.directional[u];
        w.direction.setFromMatrixPosition(b.matrixWorld), s.setFromMatrixPosition(b.target.matrixWorld), w.direction.sub(s), w.direction.transformDirection(g), u++;
      } else if (b.isSpotLight) {
        const w = i.spot[p];
        w.position.setFromMatrixPosition(b.matrixWorld), w.position.applyMatrix4(g), w.direction.setFromMatrixPosition(b.matrixWorld), s.setFromMatrixPosition(b.target.matrixWorld), w.direction.sub(s), w.direction.transformDirection(g), p++;
      } else if (b.isRectAreaLight) {
        const w = i.rectArea[x];
        w.position.setFromMatrixPosition(b.matrixWorld), w.position.applyMatrix4(g), o.identity(), a.copy(b.matrixWorld), a.premultiply(g), o.extractRotation(a), w.halfWidth.set(b.width * 0.5, 0, 0), w.halfHeight.set(0, b.height * 0.5, 0), w.halfWidth.applyMatrix4(o), w.halfHeight.applyMatrix4(o), x++;
      } else if (b.isPointLight) {
        const w = i.point[f];
        w.position.setFromMatrixPosition(b.matrixWorld), w.position.applyMatrix4(g), f++;
      } else if (b.isHemisphereLight) {
        const w = i.hemi[y];
        w.direction.setFromMatrixPosition(b.matrixWorld), w.direction.transformDirection(g), w.direction.normalize(), y++;
      }
    }
  }
  return {
    setup: c,
    setupView: l,
    state: i
  };
}
function qs(r, t) {
  const e = new Ku(r, t), n = [], i = [];
  function s() {
    n.length = 0, i.length = 0;
  }
  function a(h) {
    n.push(h);
  }
  function o(h) {
    i.push(h);
  }
  function c() {
    e.setup(n);
  }
  function l(h) {
    e.setupView(n, h);
  }
  return {
    init: s,
    state: {
      lightsArray: n,
      shadowsArray: i,
      lights: e
    },
    setupLights: c,
    setupLightsView: l,
    pushLight: a,
    pushShadow: o
  };
}
function td(r, t) {
  let e = /* @__PURE__ */ new WeakMap();
  function n(s, a = 0) {
    let o;
    return e.has(s) === !1 ? (o = new qs(r, t), e.set(s, [o])) : a >= e.get(s).length ? (o = new qs(r, t), e.get(s).push(o)) : o = e.get(s)[a], o;
  }
  function i() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: i
  };
}
class Za extends Kt {
  constructor(t) {
    super(), this.type = "MeshDepthMaterial", this.depthPacking = 3200, this.skinning = !1, this.morphTargets = !1, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
Za.prototype.isMeshDepthMaterial = !0;
class Ja extends Kt {
  constructor(t) {
    super(), this.type = "MeshDistanceMaterial", this.referencePosition = new T(), this.nearDistance = 1, this.farDistance = 1e3, this.skinning = !1, this.morphTargets = !1, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.fog = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.referencePosition.copy(t.referencePosition), this.nearDistance = t.nearDistance, this.farDistance = t.farDistance, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
Ja.prototype.isMeshDistanceMaterial = !0;
var ed = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	float mean = 0.0;
	float squared_mean = 0.0;
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );
	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`, nd = `void main() {
	gl_Position = vec4( position, 1.0 );
}`;
function $a(r, t, e) {
  let n = new ji();
  const i = new J(), s = new J(), a = new Bt(), o = [], c = [], l = {}, d = e.maxTextureSize, h = { 0: 1, 1: 0, 2: 2 }, u = new hn({
    defines: {
      SAMPLE_RATE: 2 / 8,
      HALF_SAMPLE_RATE: 1 / 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new J() },
      radius: { value: 4 }
    },
    vertexShader: nd,
    fragmentShader: ed
  }), f = u.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const p = new It();
  p.setAttribute(
    "position",
    new Qt(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const x = new $t(p, u), y = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1, this.render = function(_, L, F) {
    if (y.enabled === !1 || y.autoUpdate === !1 && y.needsUpdate === !1 || _.length === 0) return;
    const I = r.getRenderTarget(), z = r.getActiveCubeFace(), G = r.getActiveMipmapLevel(), N = r.state;
    N.setBlending(0), N.buffers.color.setClear(1, 1, 1, 1), N.buffers.depth.setTest(!0), N.setScissorTest(!1);
    for (let A = 0, D = _.length; A < D; A++) {
      const P = _[A], C = P.shadow;
      if (C === void 0) {
        console.warn("THREE.WebGLShadowMap:", P, "has no shadow.");
        continue;
      }
      if (C.autoUpdate === !1 && C.needsUpdate === !1) continue;
      i.copy(C.mapSize);
      const k = C.getFrameExtents();
      if (i.multiply(k), s.copy(C.mapSize), (i.x > d || i.y > d) && (i.x > d && (s.x = Math.floor(d / k.x), i.x = s.x * k.x, C.mapSize.x = s.x), i.y > d && (s.y = Math.floor(d / k.y), i.y = s.y * k.y, C.mapSize.y = s.y)), C.map === null && !C.isPointLightShadow && this.type === 3) {
        const X = { minFilter: 1006, magFilter: 1006, format: 1023 };
        C.map = new ln(i.x, i.y, X), C.map.texture.name = P.name + ".shadowMap", C.mapPass = new ln(i.x, i.y, X), C.camera.updateProjectionMatrix();
      }
      if (C.map === null) {
        const X = { minFilter: 1003, magFilter: 1003, format: 1023 };
        C.map = new ln(i.x, i.y, X), C.map.texture.name = P.name + ".shadowMap", C.camera.updateProjectionMatrix();
      }
      r.setRenderTarget(C.map), r.clear();
      const Y = C.getViewportCount();
      for (let X = 0; X < Y; X++) {
        const it = C.getViewport(X);
        a.set(
          s.x * it.x,
          s.y * it.y,
          s.x * it.z,
          s.y * it.w
        ), N.viewport(a), C.updateMatrices(P, X), n = C.getFrustum(), w(L, F, C.camera, P, this.type);
      }
      !C.isPointLightShadow && this.type === 3 && g(C, F), C.needsUpdate = !1;
    }
    y.needsUpdate = !1, r.setRenderTarget(I, z, G);
  };
  function g(_, L) {
    const F = t.update(x);
    u.uniforms.shadow_pass.value = _.map.texture, u.uniforms.resolution.value = _.mapSize, u.uniforms.radius.value = _.radius, r.setRenderTarget(_.mapPass), r.clear(), r.renderBufferDirect(L, null, F, u, x, null), f.uniforms.shadow_pass.value = _.mapPass.texture, f.uniforms.resolution.value = _.mapSize, f.uniforms.radius.value = _.radius, r.setRenderTarget(_.map), r.clear(), r.renderBufferDirect(L, null, F, f, x, null);
  }
  function m(_, L, F) {
    const I = _ << 0 | L << 1 | F << 2;
    let z = o[I];
    return z === void 0 && (z = new Za({
      depthPacking: 3201,
      morphTargets: _,
      skinning: L
    }), o[I] = z), z;
  }
  function S(_, L, F) {
    const I = _ << 0 | L << 1 | F << 2;
    let z = c[I];
    return z === void 0 && (z = new Ja({
      morphTargets: _,
      skinning: L
    }), c[I] = z), z;
  }
  function b(_, L, F, I, z, G, N) {
    let A = null, D = m, P = _.customDepthMaterial;
    if (I.isPointLight === !0 && (D = S, P = _.customDistanceMaterial), P === void 0) {
      let C = !1;
      F.morphTargets === !0 && (C = L.morphAttributes && L.morphAttributes.position && L.morphAttributes.position.length > 0);
      let k = !1;
      _.isSkinnedMesh === !0 && (F.skinning === !0 ? k = !0 : console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:", _));
      const Y = _.isInstancedMesh === !0;
      A = D(C, k, Y);
    } else
      A = P;
    if (r.localClippingEnabled && F.clipShadows === !0 && F.clippingPlanes.length !== 0) {
      const C = A.uuid, k = F.uuid;
      let Y = l[C];
      Y === void 0 && (Y = {}, l[C] = Y);
      let X = Y[k];
      X === void 0 && (X = A.clone(), Y[k] = X), A = X;
    }
    return A.visible = F.visible, A.wireframe = F.wireframe, N === 3 ? A.side = F.shadowSide !== null ? F.shadowSide : F.side : A.side = F.shadowSide !== null ? F.shadowSide : h[F.side], A.clipShadows = F.clipShadows, A.clippingPlanes = F.clippingPlanes, A.clipIntersection = F.clipIntersection, A.wireframeLinewidth = F.wireframeLinewidth, A.linewidth = F.linewidth, I.isPointLight === !0 && A.isMeshDistanceMaterial === !0 && (A.referencePosition.setFromMatrixPosition(I.matrixWorld), A.nearDistance = z, A.farDistance = G), A;
  }
  function w(_, L, F, I, z) {
    if (_.visible === !1) return;
    if (_.layers.test(L.layers) && (_.isMesh || _.isLine || _.isPoints) && (_.castShadow || _.receiveShadow && z === 3) && (!_.frustumCulled || n.intersectsObject(_))) {
      _.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse, _.matrixWorld);
      const A = t.update(_), D = _.material;
      if (Array.isArray(D)) {
        const P = A.groups;
        for (let C = 0, k = P.length; C < k; C++) {
          const Y = P[C], X = D[Y.materialIndex];
          if (X && X.visible) {
            const it = b(_, A, X, I, F.near, F.far, z);
            r.renderBufferDirect(F, null, A, it, _, Y);
          }
        }
      } else if (D.visible) {
        const P = b(_, A, D, I, F.near, F.far, z);
        r.renderBufferDirect(F, null, A, P, _, null);
      }
    }
    const N = _.children;
    for (let A = 0, D = N.length; A < D; A++)
      w(N[A], L, F, I, z);
  }
}
function id(r, t, e) {
  const n = e.isWebGL2;
  function i() {
    let R = !1;
    const Z = new Bt();
    let Q = null;
    const ut = new Bt(0, 0, 0, 0);
    return {
      setMask: function(q) {
        Q !== q && !R && (r.colorMask(q, q, q, q), Q = q);
      },
      setLocked: function(q) {
        R = q;
      },
      setClear: function(q, gt, Dt, qt, en) {
        en === !0 && (q *= qt, gt *= qt, Dt *= qt), Z.set(q, gt, Dt, qt), ut.equals(Z) === !1 && (r.clearColor(q, gt, Dt, qt), ut.copy(Z));
      },
      reset: function() {
        R = !1, Q = null, ut.set(-1, 0, 0, 0);
      }
    };
  }
  function s() {
    let R = !1, Z = null, Q = null, ut = null;
    return {
      setTest: function(q) {
        q ? lt(2929) : pt(2929);
      },
      setMask: function(q) {
        Z !== q && !R && (r.depthMask(q), Z = q);
      },
      setFunc: function(q) {
        if (Q !== q) {
          if (q)
            switch (q) {
              case 0:
                r.depthFunc(512);
                break;
              case 1:
                r.depthFunc(519);
                break;
              case 2:
                r.depthFunc(513);
                break;
              case 3:
                r.depthFunc(515);
                break;
              case 4:
                r.depthFunc(514);
                break;
              case 5:
                r.depthFunc(518);
                break;
              case 6:
                r.depthFunc(516);
                break;
              case 7:
                r.depthFunc(517);
                break;
              default:
                r.depthFunc(515);
            }
          else
            r.depthFunc(515);
          Q = q;
        }
      },
      setLocked: function(q) {
        R = q;
      },
      setClear: function(q) {
        ut !== q && (r.clearDepth(q), ut = q);
      },
      reset: function() {
        R = !1, Z = null, Q = null, ut = null;
      }
    };
  }
  function a() {
    let R = !1, Z = null, Q = null, ut = null, q = null, gt = null, Dt = null, qt = null, en = null;
    return {
      setTest: function(Vt) {
        R || (Vt ? lt(2960) : pt(2960));
      },
      setMask: function(Vt) {
        Z !== Vt && !R && (r.stencilMask(Vt), Z = Vt);
      },
      setFunc: function(Vt, Ne, ye) {
        (Q !== Vt || ut !== Ne || q !== ye) && (r.stencilFunc(Vt, Ne, ye), Q = Vt, ut = Ne, q = ye);
      },
      setOp: function(Vt, Ne, ye) {
        (gt !== Vt || Dt !== Ne || qt !== ye) && (r.stencilOp(Vt, Ne, ye), gt = Vt, Dt = Ne, qt = ye);
      },
      setLocked: function(Vt) {
        R = Vt;
      },
      setClear: function(Vt) {
        en !== Vt && (r.clearStencil(Vt), en = Vt);
      },
      reset: function() {
        R = !1, Z = null, Q = null, ut = null, q = null, gt = null, Dt = null, qt = null, en = null;
      }
    };
  }
  const o = new i(), c = new s(), l = new a();
  let d = {}, h = null, u = {}, f = null, p = !1, x = null, y = null, g = null, m = null, S = null, b = null, w = null, _ = !1, L = null, F = null, I = null, z = null, G = null;
  const N = r.getParameter(35661);
  let A = !1, D = 0;
  const P = r.getParameter(7938);
  P.indexOf("WebGL") !== -1 ? (D = parseFloat(/^WebGL (\d)/.exec(P)[1]), A = D >= 1) : P.indexOf("OpenGL ES") !== -1 && (D = parseFloat(/^OpenGL ES (\d)/.exec(P)[1]), A = D >= 2);
  let C = null, k = {};
  const Y = new Bt(0, 0, r.canvas.width, r.canvas.height), X = new Bt(0, 0, r.canvas.width, r.canvas.height);
  function it(R, Z, Q) {
    const ut = new Uint8Array(4), q = r.createTexture();
    r.bindTexture(R, q), r.texParameteri(R, 10241, 9728), r.texParameteri(R, 10240, 9728);
    for (let gt = 0; gt < Q; gt++)
      r.texImage2D(Z + gt, 0, 6408, 1, 1, 0, 6408, 5121, ut);
    return q;
  }
  const K = {};
  K[3553] = it(3553, 3553, 1), K[34067] = it(34067, 34069, 6), o.setClear(0, 0, 0, 1), c.setClear(1), l.setClear(0), lt(2929), c.setFunc(3), wt(!1), j(1), lt(2884), Et(0);
  function lt(R) {
    d[R] !== !0 && (r.enable(R), d[R] = !0);
  }
  function pt(R) {
    d[R] !== !1 && (r.disable(R), d[R] = !1);
  }
  function H(R) {
    R !== h && (r.bindFramebuffer(36160, R), h = R);
  }
  function Tt(R, Z) {
    Z === null && h !== null && (Z = h), u[R] !== Z && (r.bindFramebuffer(R, Z), u[R] = Z, n && (R === 36009 && (u[36160] = Z), R === 36160 && (u[36009] = Z)));
  }
  function At(R) {
    return f !== R ? (r.useProgram(R), f = R, !0) : !1;
  }
  const mt = {
    100: 32774,
    101: 32778,
    102: 32779
  };
  if (n)
    mt[103] = 32775, mt[104] = 32776;
  else {
    const R = t.get("EXT_blend_minmax");
    R !== null && (mt[103] = R.MIN_EXT, mt[104] = R.MAX_EXT);
  }
  const ht = {
    200: 0,
    201: 1,
    202: 768,
    204: 770,
    210: 776,
    208: 774,
    206: 772,
    203: 769,
    205: 771,
    209: 775,
    207: 773
  };
  function Et(R, Z, Q, ut, q, gt, Dt, qt) {
    if (R === 0) {
      p === !0 && (pt(3042), p = !1);
      return;
    }
    if (p === !1 && (lt(3042), p = !0), R !== 5) {
      if (R !== x || qt !== _) {
        if ((y !== 100 || S !== 100) && (r.blendEquation(32774), y = 100, S = 100), qt)
          switch (R) {
            case 1:
              r.blendFuncSeparate(1, 771, 1, 771);
              break;
            case 2:
              r.blendFunc(1, 1);
              break;
            case 3:
              r.blendFuncSeparate(0, 0, 769, 771);
              break;
            case 4:
              r.blendFuncSeparate(0, 768, 0, 770);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", R);
              break;
          }
        else
          switch (R) {
            case 1:
              r.blendFuncSeparate(770, 771, 1, 771);
              break;
            case 2:
              r.blendFunc(770, 1);
              break;
            case 3:
              r.blendFunc(0, 769);
              break;
            case 4:
              r.blendFunc(0, 768);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", R);
              break;
          }
        g = null, m = null, b = null, w = null, x = R, _ = qt;
      }
      return;
    }
    q = q || Z, gt = gt || Q, Dt = Dt || ut, (Z !== y || q !== S) && (r.blendEquationSeparate(mt[Z], mt[q]), y = Z, S = q), (Q !== g || ut !== m || gt !== b || Dt !== w) && (r.blendFuncSeparate(ht[Q], ht[ut], ht[gt], ht[Dt]), g = Q, m = ut, b = gt, w = Dt), x = R, _ = null;
  }
  function Mt(R, Z) {
    R.side === 2 ? pt(2884) : lt(2884);
    let Q = R.side === 1;
    Z && (Q = !Q), wt(Q), R.blending === 1 && R.transparent === !1 ? Et(0) : Et(R.blending, R.blendEquation, R.blendSrc, R.blendDst, R.blendEquationAlpha, R.blendSrcAlpha, R.blendDstAlpha, R.premultipliedAlpha), c.setFunc(R.depthFunc), c.setTest(R.depthTest), c.setMask(R.depthWrite), o.setMask(R.colorWrite);
    const ut = R.stencilWrite;
    l.setTest(ut), ut && (l.setMask(R.stencilWriteMask), l.setFunc(R.stencilFunc, R.stencilRef, R.stencilFuncMask), l.setOp(R.stencilFail, R.stencilZFail, R.stencilZPass)), tt(R.polygonOffset, R.polygonOffsetFactor, R.polygonOffsetUnits), R.alphaToCoverage === !0 ? lt(32926) : pt(32926);
  }
  function wt(R) {
    L !== R && (R ? r.frontFace(2304) : r.frontFace(2305), L = R);
  }
  function j(R) {
    R !== 0 ? (lt(2884), R !== F && (R === 1 ? r.cullFace(1029) : R === 2 ? r.cullFace(1028) : r.cullFace(1032))) : pt(2884), F = R;
  }
  function $(R) {
    R !== I && (A && r.lineWidth(R), I = R);
  }
  function tt(R, Z, Q) {
    R ? (lt(32823), (z !== Z || G !== Q) && (r.polygonOffset(Z, Q), z = Z, G = Q)) : pt(32823);
  }
  function ct(R) {
    R ? lt(3089) : pt(3089);
  }
  function et(R) {
    R === void 0 && (R = 33984 + N - 1), C !== R && (r.activeTexture(R), C = R);
  }
  function E(R, Z) {
    C === null && et();
    let Q = k[C];
    Q === void 0 && (Q = { type: void 0, texture: void 0 }, k[C] = Q), (Q.type !== R || Q.texture !== Z) && (r.bindTexture(R, Z || K[R]), Q.type = R, Q.texture = Z);
  }
  function M() {
    const R = k[C];
    R !== void 0 && R.type !== void 0 && (r.bindTexture(R.type, null), R.type = void 0, R.texture = void 0);
  }
  function V() {
    try {
      r.compressedTexImage2D.apply(r, arguments);
    } catch (R) {
      console.error("THREE.WebGLState:", R);
    }
  }
  function W() {
    try {
      r.texImage2D.apply(r, arguments);
    } catch (R) {
      console.error("THREE.WebGLState:", R);
    }
  }
  function rt() {
    try {
      r.texImage3D.apply(r, arguments);
    } catch (R) {
      console.error("THREE.WebGLState:", R);
    }
  }
  function ot(R) {
    Y.equals(R) === !1 && (r.scissor(R.x, R.y, R.z, R.w), Y.copy(R));
  }
  function bt(R) {
    X.equals(R) === !1 && (r.viewport(R.x, R.y, R.z, R.w), X.copy(R));
  }
  function ft() {
    r.disable(3042), r.disable(2884), r.disable(2929), r.disable(32823), r.disable(3089), r.disable(2960), r.disable(32926), r.blendEquation(32774), r.blendFunc(1, 0), r.blendFuncSeparate(1, 0, 1, 0), r.colorMask(!0, !0, !0, !0), r.clearColor(0, 0, 0, 0), r.depthMask(!0), r.depthFunc(513), r.clearDepth(1), r.stencilMask(4294967295), r.stencilFunc(519, 0, 4294967295), r.stencilOp(7680, 7680, 7680), r.clearStencil(0), r.cullFace(1029), r.frontFace(2305), r.polygonOffset(0, 0), r.activeTexture(33984), r.bindFramebuffer(36160, null), n === !0 && (r.bindFramebuffer(36009, null), r.bindFramebuffer(36008, null)), r.useProgram(null), r.lineWidth(1), r.scissor(0, 0, r.canvas.width, r.canvas.height), r.viewport(0, 0, r.canvas.width, r.canvas.height), d = {}, C = null, k = {}, h = null, u = {}, f = null, p = !1, x = null, y = null, g = null, m = null, S = null, b = null, w = null, _ = !1, L = null, F = null, I = null, z = null, G = null, Y.set(0, 0, r.canvas.width, r.canvas.height), X.set(0, 0, r.canvas.width, r.canvas.height), o.reset(), c.reset(), l.reset();
  }
  return {
    buffers: {
      color: o,
      depth: c,
      stencil: l
    },
    enable: lt,
    disable: pt,
    bindFramebuffer: Tt,
    bindXRFramebuffer: H,
    useProgram: At,
    setBlending: Et,
    setMaterial: Mt,
    setFlipSided: wt,
    setCullFace: j,
    setLineWidth: $,
    setPolygonOffset: tt,
    setScissorTest: ct,
    activeTexture: et,
    bindTexture: E,
    unbindTexture: M,
    compressedTexImage2D: V,
    texImage2D: W,
    texImage3D: rt,
    scissor: ot,
    viewport: bt,
    reset: ft
  };
}
function rd(r, t, e, n, i, s, a) {
  const o = i.isWebGL2, c = i.maxTextures, l = i.maxCubemapSize, d = i.maxTextureSize, h = i.maxSamples, u = /* @__PURE__ */ new WeakMap();
  let f, p = !1;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function x(E, M) {
    return p ? new OffscreenCanvas(E, M) : document.createElementNS("http://www.w3.org/1999/xhtml", "canvas");
  }
  function y(E, M, V, W) {
    let rt = 1;
    if ((E.width > W || E.height > W) && (rt = W / Math.max(E.width, E.height)), rt < 1 || M === !0)
      if (typeof HTMLImageElement < "u" && E instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && E instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && E instanceof ImageBitmap) {
        const ot = M ? zo : Math.floor, bt = ot(rt * E.width), ft = ot(rt * E.height);
        f === void 0 && (f = x(bt, ft));
        const R = V ? x(bt, ft) : f;
        return R.width = bt, R.height = ft, R.getContext("2d").drawImage(E, 0, 0, bt, ft), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + E.width + "x" + E.height + ") to (" + bt + "x" + ft + ")."), R;
      } else
        return "data" in E && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + E.width + "x" + E.height + ")."), E;
    return E;
  }
  function g(E) {
    return vs(E.width) && vs(E.height);
  }
  function m(E) {
    return o ? !1 : E.wrapS !== 1001 || E.wrapT !== 1001 || E.minFilter !== 1003 && E.minFilter !== 1006;
  }
  function S(E, M) {
    return E.generateMipmaps && M && E.minFilter !== 1003 && E.minFilter !== 1006;
  }
  function b(E, M, V, W) {
    r.generateMipmap(E);
    const rt = n.get(M);
    rt.__maxMipLevel = Math.log2(Math.max(V, W));
  }
  function w(E, M, V) {
    if (o === !1) return M;
    if (E !== null) {
      if (r[E] !== void 0) return r[E];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + E + "'");
    }
    let W = M;
    return M === 6403 && (V === 5126 && (W = 33326), V === 5131 && (W = 33325), V === 5121 && (W = 33321)), M === 6407 && (V === 5126 && (W = 34837), V === 5131 && (W = 34843), V === 5121 && (W = 32849)), M === 6408 && (V === 5126 && (W = 34836), V === 5131 && (W = 34842), V === 5121 && (W = 32856)), (W === 33325 || W === 33326 || W === 34842 || W === 34836) && t.get("EXT_color_buffer_float"), W;
  }
  function _(E) {
    return E === 1003 || E === 1004 || E === 1005 ? 9728 : 9729;
  }
  function L(E) {
    const M = E.target;
    M.removeEventListener("dispose", L), I(M), M.isVideoTexture && u.delete(M), a.memory.textures--;
  }
  function F(E) {
    const M = E.target;
    M.removeEventListener("dispose", F), z(M), a.memory.textures--;
  }
  function I(E) {
    const M = n.get(E);
    M.__webglInit !== void 0 && (r.deleteTexture(M.__webglTexture), n.remove(E));
  }
  function z(E) {
    const M = E.texture, V = n.get(E), W = n.get(M);
    if (E) {
      if (W.__webglTexture !== void 0 && r.deleteTexture(W.__webglTexture), E.depthTexture && E.depthTexture.dispose(), E.isWebGLCubeRenderTarget)
        for (let rt = 0; rt < 6; rt++)
          r.deleteFramebuffer(V.__webglFramebuffer[rt]), V.__webglDepthbuffer && r.deleteRenderbuffer(V.__webglDepthbuffer[rt]);
      else
        r.deleteFramebuffer(V.__webglFramebuffer), V.__webglDepthbuffer && r.deleteRenderbuffer(V.__webglDepthbuffer), V.__webglMultisampledFramebuffer && r.deleteFramebuffer(V.__webglMultisampledFramebuffer), V.__webglColorRenderbuffer && r.deleteRenderbuffer(V.__webglColorRenderbuffer), V.__webglDepthRenderbuffer && r.deleteRenderbuffer(V.__webglDepthRenderbuffer);
      n.remove(M), n.remove(E);
    }
  }
  let G = 0;
  function N() {
    G = 0;
  }
  function A() {
    const E = G;
    return E >= c && console.warn("THREE.WebGLTextures: Trying to use " + E + " texture units while this GPU supports only " + c), G += 1, E;
  }
  function D(E, M) {
    const V = n.get(E);
    if (E.isVideoTexture && j(E), E.version > 0 && V.__version !== E.version) {
      const W = E.image;
      if (W === void 0)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");
      else if (W.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        lt(V, E, M);
        return;
      }
    }
    e.activeTexture(33984 + M), e.bindTexture(3553, V.__webglTexture);
  }
  function P(E, M) {
    const V = n.get(E);
    if (E.version > 0 && V.__version !== E.version) {
      lt(V, E, M);
      return;
    }
    e.activeTexture(33984 + M), e.bindTexture(35866, V.__webglTexture);
  }
  function C(E, M) {
    const V = n.get(E);
    if (E.version > 0 && V.__version !== E.version) {
      lt(V, E, M);
      return;
    }
    e.activeTexture(33984 + M), e.bindTexture(32879, V.__webglTexture);
  }
  function k(E, M) {
    const V = n.get(E);
    if (E.version > 0 && V.__version !== E.version) {
      pt(V, E, M);
      return;
    }
    e.activeTexture(33984 + M), e.bindTexture(34067, V.__webglTexture);
  }
  const Y = {
    1e3: 10497,
    1001: 33071,
    1002: 33648
  }, X = {
    1003: 9728,
    1004: 9984,
    1005: 9986,
    1006: 9729,
    1007: 9985,
    1008: 9987
  };
  function it(E, M, V) {
    if (V ? (r.texParameteri(E, 10242, Y[M.wrapS]), r.texParameteri(E, 10243, Y[M.wrapT]), (E === 32879 || E === 35866) && r.texParameteri(E, 32882, Y[M.wrapR]), r.texParameteri(E, 10240, X[M.magFilter]), r.texParameteri(E, 10241, X[M.minFilter])) : (r.texParameteri(E, 10242, 33071), r.texParameteri(E, 10243, 33071), (E === 32879 || E === 35866) && r.texParameteri(E, 32882, 33071), (M.wrapS !== 1001 || M.wrapT !== 1001) && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."), r.texParameteri(E, 10240, _(M.magFilter)), r.texParameteri(E, 10241, _(M.minFilter)), M.minFilter !== 1003 && M.minFilter !== 1006 && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")), t.has("EXT_texture_filter_anisotropic") === !0) {
      const W = t.get("EXT_texture_filter_anisotropic");
      if (M.type === 1015 && t.has("OES_texture_float_linear") === !1 || o === !1 && M.type === 1016 && t.has("OES_texture_half_float_linear") === !1) return;
      (M.anisotropy > 1 || n.get(M).__currentAnisotropy) && (r.texParameterf(E, W.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(M.anisotropy, i.getMaxAnisotropy())), n.get(M).__currentAnisotropy = M.anisotropy);
    }
  }
  function K(E, M) {
    E.__webglInit === void 0 && (E.__webglInit = !0, M.addEventListener("dispose", L), E.__webglTexture = r.createTexture(), a.memory.textures++);
  }
  function lt(E, M, V) {
    let W = 3553;
    M.isDataTexture2DArray && (W = 35866), M.isDataTexture3D && (W = 32879), K(E, M), e.activeTexture(33984 + V), e.bindTexture(W, E.__webglTexture), r.pixelStorei(37440, M.flipY), r.pixelStorei(37441, M.premultiplyAlpha), r.pixelStorei(3317, M.unpackAlignment), r.pixelStorei(37443, 0);
    const rt = m(M) && g(M.image) === !1, ot = y(M.image, rt, !1, d), bt = g(ot) || o, ft = s.convert(M.format);
    let R = s.convert(M.type), Z = w(M.internalFormat, ft, R);
    it(W, M, bt);
    let Q;
    const ut = M.mipmaps;
    if (M.isDepthTexture)
      Z = 6402, o ? M.type === 1015 ? Z = 36012 : M.type === 1014 ? Z = 33190 : M.type === 1020 ? Z = 35056 : Z = 33189 : M.type === 1015 && console.error("WebGLRenderer: Floating point depth texture requires WebGL2."), M.format === 1026 && Z === 6402 && M.type !== 1012 && M.type !== 1014 && (console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."), M.type = 1012, R = s.convert(M.type)), M.format === 1027 && Z === 6402 && (Z = 34041, M.type !== 1020 && (console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."), M.type = 1020, R = s.convert(M.type))), e.texImage2D(3553, 0, Z, ot.width, ot.height, 0, ft, R, null);
    else if (M.isDataTexture)
      if (ut.length > 0 && bt) {
        for (let q = 0, gt = ut.length; q < gt; q++)
          Q = ut[q], e.texImage2D(3553, q, Z, Q.width, Q.height, 0, ft, R, Q.data);
        M.generateMipmaps = !1, E.__maxMipLevel = ut.length - 1;
      } else
        e.texImage2D(3553, 0, Z, ot.width, ot.height, 0, ft, R, ot.data), E.__maxMipLevel = 0;
    else if (M.isCompressedTexture) {
      for (let q = 0, gt = ut.length; q < gt; q++)
        Q = ut[q], M.format !== 1023 && M.format !== 1022 ? ft !== null ? e.compressedTexImage2D(3553, q, Z, Q.width, Q.height, 0, Q.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : e.texImage2D(3553, q, Z, Q.width, Q.height, 0, ft, R, Q.data);
      E.__maxMipLevel = ut.length - 1;
    } else if (M.isDataTexture2DArray)
      e.texImage3D(35866, 0, Z, ot.width, ot.height, ot.depth, 0, ft, R, ot.data), E.__maxMipLevel = 0;
    else if (M.isDataTexture3D)
      e.texImage3D(32879, 0, Z, ot.width, ot.height, ot.depth, 0, ft, R, ot.data), E.__maxMipLevel = 0;
    else if (ut.length > 0 && bt) {
      for (let q = 0, gt = ut.length; q < gt; q++)
        Q = ut[q], e.texImage2D(3553, q, Z, ft, R, Q);
      M.generateMipmaps = !1, E.__maxMipLevel = ut.length - 1;
    } else
      e.texImage2D(3553, 0, Z, ft, R, ot), E.__maxMipLevel = 0;
    S(M, bt) && b(W, M, ot.width, ot.height), E.__version = M.version, M.onUpdate && M.onUpdate(M);
  }
  function pt(E, M, V) {
    if (M.image.length !== 6) return;
    K(E, M), e.activeTexture(33984 + V), e.bindTexture(34067, E.__webglTexture), r.pixelStorei(37440, M.flipY), r.pixelStorei(37441, M.premultiplyAlpha), r.pixelStorei(3317, M.unpackAlignment), r.pixelStorei(37443, 0);
    const W = M && (M.isCompressedTexture || M.image[0].isCompressedTexture), rt = M.image[0] && M.image[0].isDataTexture, ot = [];
    for (let q = 0; q < 6; q++)
      !W && !rt ? ot[q] = y(M.image[q], !1, !0, l) : ot[q] = rt ? M.image[q].image : M.image[q];
    const bt = ot[0], ft = g(bt) || o, R = s.convert(M.format), Z = s.convert(M.type), Q = w(M.internalFormat, R, Z);
    it(34067, M, ft);
    let ut;
    if (W) {
      for (let q = 0; q < 6; q++) {
        ut = ot[q].mipmaps;
        for (let gt = 0; gt < ut.length; gt++) {
          const Dt = ut[gt];
          M.format !== 1023 && M.format !== 1022 ? R !== null ? e.compressedTexImage2D(34069 + q, gt, Q, Dt.width, Dt.height, 0, Dt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : e.texImage2D(34069 + q, gt, Q, Dt.width, Dt.height, 0, R, Z, Dt.data);
        }
      }
      E.__maxMipLevel = ut.length - 1;
    } else {
      ut = M.mipmaps;
      for (let q = 0; q < 6; q++)
        if (rt) {
          e.texImage2D(34069 + q, 0, Q, ot[q].width, ot[q].height, 0, R, Z, ot[q].data);
          for (let gt = 0; gt < ut.length; gt++) {
            const qt = ut[gt].image[q].image;
            e.texImage2D(34069 + q, gt + 1, Q, qt.width, qt.height, 0, R, Z, qt.data);
          }
        } else {
          e.texImage2D(34069 + q, 0, Q, R, Z, ot[q]);
          for (let gt = 0; gt < ut.length; gt++) {
            const Dt = ut[gt];
            e.texImage2D(34069 + q, gt + 1, Q, R, Z, Dt.image[q]);
          }
        }
      E.__maxMipLevel = ut.length;
    }
    S(M, ft) && b(34067, M, bt.width, bt.height), E.__version = M.version, M.onUpdate && M.onUpdate(M);
  }
  function H(E, M, V, W) {
    const rt = M.texture, ot = s.convert(rt.format), bt = s.convert(rt.type), ft = w(rt.internalFormat, ot, bt);
    W === 32879 || W === 35866 ? e.texImage3D(W, 0, ft, M.width, M.height, M.depth, 0, ot, bt, null) : e.texImage2D(W, 0, ft, M.width, M.height, 0, ot, bt, null), e.bindFramebuffer(36160, E), r.framebufferTexture2D(36160, V, W, n.get(rt).__webglTexture, 0), e.bindFramebuffer(36160, null);
  }
  function Tt(E, M, V) {
    if (r.bindRenderbuffer(36161, E), M.depthBuffer && !M.stencilBuffer) {
      let W = 33189;
      if (V) {
        const rt = M.depthTexture;
        rt && rt.isDepthTexture && (rt.type === 1015 ? W = 36012 : rt.type === 1014 && (W = 33190));
        const ot = wt(M);
        r.renderbufferStorageMultisample(36161, ot, W, M.width, M.height);
      } else
        r.renderbufferStorage(36161, W, M.width, M.height);
      r.framebufferRenderbuffer(36160, 36096, 36161, E);
    } else if (M.depthBuffer && M.stencilBuffer) {
      if (V) {
        const W = wt(M);
        r.renderbufferStorageMultisample(36161, W, 35056, M.width, M.height);
      } else
        r.renderbufferStorage(36161, 34041, M.width, M.height);
      r.framebufferRenderbuffer(36160, 33306, 36161, E);
    } else {
      const W = M.texture, rt = s.convert(W.format), ot = s.convert(W.type), bt = w(W.internalFormat, rt, ot);
      if (V) {
        const ft = wt(M);
        r.renderbufferStorageMultisample(36161, ft, bt, M.width, M.height);
      } else
        r.renderbufferStorage(36161, bt, M.width, M.height);
    }
    r.bindRenderbuffer(36161, null);
  }
  function At(E, M) {
    if (M && M.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(36160, E), !(M.depthTexture && M.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    (!n.get(M.depthTexture).__webglTexture || M.depthTexture.image.width !== M.width || M.depthTexture.image.height !== M.height) && (M.depthTexture.image.width = M.width, M.depthTexture.image.height = M.height, M.depthTexture.needsUpdate = !0), D(M.depthTexture, 0);
    const W = n.get(M.depthTexture).__webglTexture;
    if (M.depthTexture.format === 1026)
      r.framebufferTexture2D(36160, 36096, 3553, W, 0);
    else if (M.depthTexture.format === 1027)
      r.framebufferTexture2D(36160, 33306, 3553, W, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function mt(E) {
    const M = n.get(E), V = E.isWebGLCubeRenderTarget === !0;
    if (E.depthTexture) {
      if (V) throw new Error("target.depthTexture not supported in Cube render targets");
      At(M.__webglFramebuffer, E);
    } else if (V) {
      M.__webglDepthbuffer = [];
      for (let W = 0; W < 6; W++)
        e.bindFramebuffer(36160, M.__webglFramebuffer[W]), M.__webglDepthbuffer[W] = r.createRenderbuffer(), Tt(M.__webglDepthbuffer[W], E, !1);
    } else
      e.bindFramebuffer(36160, M.__webglFramebuffer), M.__webglDepthbuffer = r.createRenderbuffer(), Tt(M.__webglDepthbuffer, E, !1);
    e.bindFramebuffer(36160, null);
  }
  function ht(E) {
    const M = E.texture, V = n.get(E), W = n.get(M);
    E.addEventListener("dispose", F), W.__webglTexture = r.createTexture(), W.__version = M.version, a.memory.textures++;
    const rt = E.isWebGLCubeRenderTarget === !0, ot = E.isWebGLMultisampleRenderTarget === !0, bt = M.isDataTexture3D || M.isDataTexture2DArray, ft = g(E) || o;
    if (o && M.format === 1022 && (M.type === 1015 || M.type === 1016) && (M.format = 1023, console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")), rt) {
      V.__webglFramebuffer = [];
      for (let R = 0; R < 6; R++)
        V.__webglFramebuffer[R] = r.createFramebuffer();
    } else if (V.__webglFramebuffer = r.createFramebuffer(), ot)
      if (o) {
        V.__webglMultisampledFramebuffer = r.createFramebuffer(), V.__webglColorRenderbuffer = r.createRenderbuffer(), r.bindRenderbuffer(36161, V.__webglColorRenderbuffer);
        const R = s.convert(M.format), Z = s.convert(M.type), Q = w(M.internalFormat, R, Z), ut = wt(E);
        r.renderbufferStorageMultisample(36161, ut, Q, E.width, E.height), e.bindFramebuffer(36160, V.__webglMultisampledFramebuffer), r.framebufferRenderbuffer(36160, 36064, 36161, V.__webglColorRenderbuffer), r.bindRenderbuffer(36161, null), E.depthBuffer && (V.__webglDepthRenderbuffer = r.createRenderbuffer(), Tt(V.__webglDepthRenderbuffer, E, !0)), e.bindFramebuffer(36160, null);
      } else
        console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");
    if (rt) {
      e.bindTexture(34067, W.__webglTexture), it(34067, M, ft);
      for (let R = 0; R < 6; R++)
        H(V.__webglFramebuffer[R], E, 36064, 34069 + R);
      S(M, ft) && b(34067, M, E.width, E.height), e.bindTexture(34067, null);
    } else {
      let R = 3553;
      bt && (o ? R = M.isDataTexture3D ? 32879 : 35866 : console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")), e.bindTexture(R, W.__webglTexture), it(R, M, ft), H(V.__webglFramebuffer, E, 36064, R), S(M, ft) && b(3553, M, E.width, E.height), e.bindTexture(3553, null);
    }
    E.depthBuffer && mt(E);
  }
  function Et(E) {
    const M = E.texture, V = g(E) || o;
    if (S(M, V)) {
      const W = E.isWebGLCubeRenderTarget ? 34067 : 3553, rt = n.get(M).__webglTexture;
      e.bindTexture(W, rt), b(W, M, E.width, E.height), e.bindTexture(W, null);
    }
  }
  function Mt(E) {
    if (E.isWebGLMultisampleRenderTarget)
      if (o) {
        const M = E.width, V = E.height;
        let W = 16384;
        E.depthBuffer && (W |= 256), E.stencilBuffer && (W |= 1024);
        const rt = n.get(E);
        e.bindFramebuffer(36008, rt.__webglMultisampledFramebuffer), e.bindFramebuffer(36009, rt.__webglFramebuffer), r.blitFramebuffer(0, 0, M, V, 0, 0, M, V, W, 9728), e.bindFramebuffer(36008, null), e.bindFramebuffer(36009, rt.__webglMultisampledFramebuffer);
      } else
        console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");
  }
  function wt(E) {
    return o && E.isWebGLMultisampleRenderTarget ? Math.min(h, E.samples) : 0;
  }
  function j(E) {
    const M = a.render.frame;
    u.get(E) !== M && (u.set(E, M), E.update());
  }
  let $ = !1, tt = !1;
  function ct(E, M) {
    E && E.isWebGLRenderTarget && ($ === !1 && (console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."), $ = !0), E = E.texture), D(E, M);
  }
  function et(E, M) {
    E && E.isWebGLCubeRenderTarget && (tt === !1 && (console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."), tt = !0), E = E.texture), k(E, M);
  }
  this.allocateTextureUnit = A, this.resetTextureUnits = N, this.setTexture2D = D, this.setTexture2DArray = P, this.setTexture3D = C, this.setTextureCube = k, this.setupRenderTarget = ht, this.updateRenderTargetMipmap = Et, this.updateMultisampleRenderTarget = Mt, this.safeSetTexture2D = ct, this.safeSetTextureCube = et;
}
function sd(r, t, e) {
  const n = e.isWebGL2;
  function i(s) {
    let a;
    if (s === 1009) return 5121;
    if (s === 1017) return 32819;
    if (s === 1018) return 32820;
    if (s === 1019) return 33635;
    if (s === 1010) return 5120;
    if (s === 1011) return 5122;
    if (s === 1012) return 5123;
    if (s === 1013) return 5124;
    if (s === 1014) return 5125;
    if (s === 1015) return 5126;
    if (s === 1016)
      return n ? 5131 : (a = t.get("OES_texture_half_float"), a !== null ? a.HALF_FLOAT_OES : null);
    if (s === 1021) return 6406;
    if (s === 1022) return 6407;
    if (s === 1023) return 6408;
    if (s === 1024) return 6409;
    if (s === 1025) return 6410;
    if (s === 1026) return 6402;
    if (s === 1027) return 34041;
    if (s === 1028) return 6403;
    if (s === 1029) return 36244;
    if (s === 1030) return 33319;
    if (s === 1031) return 33320;
    if (s === 1032) return 36248;
    if (s === 1033) return 36249;
    if (s === 33776 || s === 33777 || s === 33778 || s === 33779)
      if (a = t.get("WEBGL_compressed_texture_s3tc"), a !== null) {
        if (s === 33776) return a.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (s === 33777) return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (s === 33778) return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (s === 33779) return a.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (s === 35840 || s === 35841 || s === 35842 || s === 35843)
      if (a = t.get("WEBGL_compressed_texture_pvrtc"), a !== null) {
        if (s === 35840) return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (s === 35841) return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (s === 35842) return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (s === 35843) return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (s === 36196)
      return a = t.get("WEBGL_compressed_texture_etc1"), a !== null ? a.COMPRESSED_RGB_ETC1_WEBGL : null;
    if ((s === 37492 || s === 37496) && (a = t.get("WEBGL_compressed_texture_etc"), a !== null)) {
      if (s === 37492) return a.COMPRESSED_RGB8_ETC2;
      if (s === 37496) return a.COMPRESSED_RGBA8_ETC2_EAC;
    }
    if (s === 37808 || s === 37809 || s === 37810 || s === 37811 || s === 37812 || s === 37813 || s === 37814 || s === 37815 || s === 37816 || s === 37817 || s === 37818 || s === 37819 || s === 37820 || s === 37821 || s === 37840 || s === 37841 || s === 37842 || s === 37843 || s === 37844 || s === 37845 || s === 37846 || s === 37847 || s === 37848 || s === 37849 || s === 37850 || s === 37851 || s === 37852 || s === 37853)
      return a = t.get("WEBGL_compressed_texture_astc"), a !== null ? s : null;
    if (s === 36492)
      return a = t.get("EXT_texture_compression_bptc"), a !== null ? s : null;
    if (s === 1020)
      return n ? 34042 : (a = t.get("WEBGL_depth_texture"), a !== null ? a.UNSIGNED_INT_24_8_WEBGL : null);
  }
  return { convert: i };
}
class Qa extends ue {
  constructor(t = []) {
    super(), this.cameras = t;
  }
}
Qa.prototype.isArrayCamera = !0;
class Yt extends Rt {
  constructor() {
    super(), this.type = "Group";
  }
}
Yt.prototype.isGroup = !0;
const ad = { type: "move" };
class Rr {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Yt(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Yt(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new T(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new T()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Yt(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new T(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new T()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(t, e, n) {
    let i = null, s = null, a = null;
    const o = this._targetRay, c = this._grip, l = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred")
      if (o !== null && (i = e.getPose(t.targetRaySpace, n), i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), i.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = !1, i.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(ad))), l && t.hand) {
        a = !0;
        for (const x of t.hand.values()) {
          const y = e.getJointPose(x, n);
          if (l.joints[x.jointName] === void 0) {
            const m = new Yt();
            m.matrixAutoUpdate = !1, m.visible = !1, l.joints[x.jointName] = m, l.add(m);
          }
          const g = l.joints[x.jointName];
          y !== null && (g.matrix.fromArray(y.transform.matrix), g.matrix.decompose(g.position, g.rotation, g.scale), g.jointRadius = y.radius), g.visible = y !== null;
        }
        const d = l.joints["index-finger-tip"], h = l.joints["thumb-tip"], u = d.position.distanceTo(h.position), f = 0.02, p = 5e-3;
        l.inputState.pinching && u > f + p ? (l.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !l.inputState.pinching && u <= f - p && (l.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        c !== null && t.gripSpace && (s = e.getPose(t.gripSpace, n), s !== null && (c.matrix.fromArray(s.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), s.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(s.linearVelocity)) : c.hasLinearVelocity = !1, s.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(s.angularVelocity)) : c.hasAngularVelocity = !1));
    return o !== null && (o.visible = i !== null), c !== null && (c.visible = s !== null), l !== null && (l.visible = a !== null), this;
  }
}
class od extends un {
  constructor(t, e) {
    super();
    const n = this, i = t.state;
    let s = null, a = 1, o = null, c = "local-floor", l = null;
    const d = [], h = /* @__PURE__ */ new Map(), u = new ue();
    u.layers.enable(1), u.viewport = new Bt();
    const f = new ue();
    f.layers.enable(2), f.viewport = new Bt();
    const p = [u, f], x = new Qa();
    x.layers.enable(1), x.layers.enable(2);
    let y = null, g = null;
    this.enabled = !1, this.isPresenting = !1, this.getController = function(N) {
      let A = d[N];
      return A === void 0 && (A = new Rr(), d[N] = A), A.getTargetRaySpace();
    }, this.getControllerGrip = function(N) {
      let A = d[N];
      return A === void 0 && (A = new Rr(), d[N] = A), A.getGripSpace();
    }, this.getHand = function(N) {
      let A = d[N];
      return A === void 0 && (A = new Rr(), d[N] = A), A.getHandSpace();
    };
    function m(N) {
      const A = h.get(N.inputSource);
      A && A.dispatchEvent({ type: N.type, data: N.inputSource });
    }
    function S() {
      h.forEach(function(N, A) {
        N.disconnect(A);
      }), h.clear(), y = null, g = null, i.bindXRFramebuffer(null), t.setRenderTarget(t.getRenderTarget()), G.stop(), n.isPresenting = !1, n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(N) {
      a = N, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(N) {
      c = N, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return o;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(N) {
      if (s = N, s !== null) {
        s.addEventListener("select", m), s.addEventListener("selectstart", m), s.addEventListener("selectend", m), s.addEventListener("squeeze", m), s.addEventListener("squeezestart", m), s.addEventListener("squeezeend", m), s.addEventListener("end", S), s.addEventListener("inputsourceschange", b);
        const A = e.getContextAttributes();
        A.xrCompatible !== !0 && await e.makeXRCompatible();
        const D = {
          antialias: A.antialias,
          alpha: A.alpha,
          depth: A.depth,
          stencil: A.stencil,
          framebufferScaleFactor: a
        }, P = new XRWebGLLayer(s, e, D);
        s.updateRenderState({ baseLayer: P }), o = await s.requestReferenceSpace(c), G.setContext(s), G.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    };
    function b(N) {
      const A = s.inputSources;
      for (let D = 0; D < d.length; D++)
        h.set(A[D], d[D]);
      for (let D = 0; D < N.removed.length; D++) {
        const P = N.removed[D], C = h.get(P);
        C && (C.dispatchEvent({ type: "disconnected", data: P }), h.delete(P));
      }
      for (let D = 0; D < N.added.length; D++) {
        const P = N.added[D], C = h.get(P);
        C && C.dispatchEvent({ type: "connected", data: P });
      }
    }
    const w = new T(), _ = new T();
    function L(N, A, D) {
      w.setFromMatrixPosition(A.matrixWorld), _.setFromMatrixPosition(D.matrixWorld);
      const P = w.distanceTo(_), C = A.projectionMatrix.elements, k = D.projectionMatrix.elements, Y = C[14] / (C[10] - 1), X = C[14] / (C[10] + 1), it = (C[9] + 1) / C[5], K = (C[9] - 1) / C[5], lt = (C[8] - 1) / C[0], pt = (k[8] + 1) / k[0], H = Y * lt, Tt = Y * pt, At = P / (-lt + pt), mt = At * -lt;
      A.matrixWorld.decompose(N.position, N.quaternion, N.scale), N.translateX(mt), N.translateZ(At), N.matrixWorld.compose(N.position, N.quaternion, N.scale), N.matrixWorldInverse.copy(N.matrixWorld).invert();
      const ht = Y + At, Et = X + At, Mt = H - mt, wt = Tt + (P - mt), j = it * X / Et * ht, $ = K * X / Et * ht;
      N.projectionMatrix.makePerspective(Mt, wt, j, $, ht, Et);
    }
    function F(N, A) {
      A === null ? N.matrixWorld.copy(N.matrix) : N.matrixWorld.multiplyMatrices(A.matrixWorld, N.matrix), N.matrixWorldInverse.copy(N.matrixWorld).invert();
    }
    this.getCamera = function(N) {
      x.near = f.near = u.near = N.near, x.far = f.far = u.far = N.far, (y !== x.near || g !== x.far) && (s.updateRenderState({
        depthNear: x.near,
        depthFar: x.far
      }), y = x.near, g = x.far);
      const A = N.parent, D = x.cameras;
      F(x, A);
      for (let C = 0; C < D.length; C++)
        F(D[C], A);
      N.matrixWorld.copy(x.matrixWorld), N.matrix.copy(x.matrix), N.matrix.decompose(N.position, N.quaternion, N.scale);
      const P = N.children;
      for (let C = 0, k = P.length; C < k; C++)
        P[C].updateMatrixWorld(!0);
      return D.length === 2 ? L(x, u, f) : x.projectionMatrix.copy(u.projectionMatrix), x;
    };
    let I = null;
    function z(N, A) {
      if (l = A.getViewerPose(o), l !== null) {
        const P = l.views, C = s.renderState.baseLayer;
        i.bindXRFramebuffer(C.framebuffer);
        let k = !1;
        P.length !== x.cameras.length && (x.cameras.length = 0, k = !0);
        for (let Y = 0; Y < P.length; Y++) {
          const X = P[Y], it = C.getViewport(X), K = p[Y];
          K.matrix.fromArray(X.transform.matrix), K.projectionMatrix.fromArray(X.projectionMatrix), K.viewport.set(it.x, it.y, it.width, it.height), Y === 0 && x.matrix.copy(K.matrix), k === !0 && x.cameras.push(K);
        }
      }
      const D = s.inputSources;
      for (let P = 0; P < d.length; P++) {
        const C = d[P], k = D[P];
        C.update(k, A, o);
      }
      I && I(N, A);
    }
    const G = new Ua();
    G.setAnimationLoop(z), this.setAnimationLoop = function(N) {
      I = N;
    }, this.dispose = function() {
    };
  }
}
function cd(r) {
  function t(g, m) {
    g.fogColor.value.copy(m.color), m.isFog ? (g.fogNear.value = m.near, g.fogFar.value = m.far) : m.isFogExp2 && (g.fogDensity.value = m.density);
  }
  function e(g, m, S, b) {
    m.isMeshBasicMaterial ? n(g, m) : m.isMeshLambertMaterial ? (n(g, m), c(g, m)) : m.isMeshToonMaterial ? (n(g, m), d(g, m)) : m.isMeshPhongMaterial ? (n(g, m), l(g, m)) : m.isMeshStandardMaterial ? (n(g, m), m.isMeshPhysicalMaterial ? u(g, m) : h(g, m)) : m.isMeshMatcapMaterial ? (n(g, m), f(g, m)) : m.isMeshDepthMaterial ? (n(g, m), p(g, m)) : m.isMeshDistanceMaterial ? (n(g, m), x(g, m)) : m.isMeshNormalMaterial ? (n(g, m), y(g, m)) : m.isLineBasicMaterial ? (i(g, m), m.isLineDashedMaterial && s(g, m)) : m.isPointsMaterial ? a(g, m, S, b) : m.isSpriteMaterial ? o(g, m) : m.isShadowMaterial ? (g.color.value.copy(m.color), g.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = !1);
  }
  function n(g, m) {
    g.opacity.value = m.opacity, m.color && g.diffuse.value.copy(m.color), m.emissive && g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity), m.map && (g.map.value = m.map), m.alphaMap && (g.alphaMap.value = m.alphaMap), m.specularMap && (g.specularMap.value = m.specularMap);
    const S = r.get(m).envMap;
    if (S) {
      g.envMap.value = S, g.flipEnvMap.value = S.isCubeTexture && S._needsFlipEnvMap ? -1 : 1, g.reflectivity.value = m.reflectivity, g.refractionRatio.value = m.refractionRatio;
      const _ = r.get(S).__maxMipLevel;
      _ !== void 0 && (g.maxMipLevel.value = _);
    }
    m.lightMap && (g.lightMap.value = m.lightMap, g.lightMapIntensity.value = m.lightMapIntensity), m.aoMap && (g.aoMap.value = m.aoMap, g.aoMapIntensity.value = m.aoMapIntensity);
    let b;
    m.map ? b = m.map : m.specularMap ? b = m.specularMap : m.displacementMap ? b = m.displacementMap : m.normalMap ? b = m.normalMap : m.bumpMap ? b = m.bumpMap : m.roughnessMap ? b = m.roughnessMap : m.metalnessMap ? b = m.metalnessMap : m.alphaMap ? b = m.alphaMap : m.emissiveMap ? b = m.emissiveMap : m.clearcoatMap ? b = m.clearcoatMap : m.clearcoatNormalMap ? b = m.clearcoatNormalMap : m.clearcoatRoughnessMap && (b = m.clearcoatRoughnessMap), b !== void 0 && (b.isWebGLRenderTarget && (b = b.texture), b.matrixAutoUpdate === !0 && b.updateMatrix(), g.uvTransform.value.copy(b.matrix));
    let w;
    m.aoMap ? w = m.aoMap : m.lightMap && (w = m.lightMap), w !== void 0 && (w.isWebGLRenderTarget && (w = w.texture), w.matrixAutoUpdate === !0 && w.updateMatrix(), g.uv2Transform.value.copy(w.matrix));
  }
  function i(g, m) {
    g.diffuse.value.copy(m.color), g.opacity.value = m.opacity;
  }
  function s(g, m) {
    g.dashSize.value = m.dashSize, g.totalSize.value = m.dashSize + m.gapSize, g.scale.value = m.scale;
  }
  function a(g, m, S, b) {
    g.diffuse.value.copy(m.color), g.opacity.value = m.opacity, g.size.value = m.size * S, g.scale.value = b * 0.5, m.map && (g.map.value = m.map), m.alphaMap && (g.alphaMap.value = m.alphaMap);
    let w;
    m.map ? w = m.map : m.alphaMap && (w = m.alphaMap), w !== void 0 && (w.matrixAutoUpdate === !0 && w.updateMatrix(), g.uvTransform.value.copy(w.matrix));
  }
  function o(g, m) {
    g.diffuse.value.copy(m.color), g.opacity.value = m.opacity, g.rotation.value = m.rotation, m.map && (g.map.value = m.map), m.alphaMap && (g.alphaMap.value = m.alphaMap);
    let S;
    m.map ? S = m.map : m.alphaMap && (S = m.alphaMap), S !== void 0 && (S.matrixAutoUpdate === !0 && S.updateMatrix(), g.uvTransform.value.copy(S.matrix));
  }
  function c(g, m) {
    m.emissiveMap && (g.emissiveMap.value = m.emissiveMap);
  }
  function l(g, m) {
    g.specular.value.copy(m.specular), g.shininess.value = Math.max(m.shininess, 1e-4), m.emissiveMap && (g.emissiveMap.value = m.emissiveMap), m.bumpMap && (g.bumpMap.value = m.bumpMap, g.bumpScale.value = m.bumpScale, m.side === 1 && (g.bumpScale.value *= -1)), m.normalMap && (g.normalMap.value = m.normalMap, g.normalScale.value.copy(m.normalScale), m.side === 1 && g.normalScale.value.negate()), m.displacementMap && (g.displacementMap.value = m.displacementMap, g.displacementScale.value = m.displacementScale, g.displacementBias.value = m.displacementBias);
  }
  function d(g, m) {
    m.gradientMap && (g.gradientMap.value = m.gradientMap), m.emissiveMap && (g.emissiveMap.value = m.emissiveMap), m.bumpMap && (g.bumpMap.value = m.bumpMap, g.bumpScale.value = m.bumpScale, m.side === 1 && (g.bumpScale.value *= -1)), m.normalMap && (g.normalMap.value = m.normalMap, g.normalScale.value.copy(m.normalScale), m.side === 1 && g.normalScale.value.negate()), m.displacementMap && (g.displacementMap.value = m.displacementMap, g.displacementScale.value = m.displacementScale, g.displacementBias.value = m.displacementBias);
  }
  function h(g, m) {
    g.roughness.value = m.roughness, g.metalness.value = m.metalness, m.roughnessMap && (g.roughnessMap.value = m.roughnessMap), m.metalnessMap && (g.metalnessMap.value = m.metalnessMap), m.emissiveMap && (g.emissiveMap.value = m.emissiveMap), m.bumpMap && (g.bumpMap.value = m.bumpMap, g.bumpScale.value = m.bumpScale, m.side === 1 && (g.bumpScale.value *= -1)), m.normalMap && (g.normalMap.value = m.normalMap, g.normalScale.value.copy(m.normalScale), m.side === 1 && g.normalScale.value.negate()), m.displacementMap && (g.displacementMap.value = m.displacementMap, g.displacementScale.value = m.displacementScale, g.displacementBias.value = m.displacementBias), r.get(m).envMap && (g.envMapIntensity.value = m.envMapIntensity);
  }
  function u(g, m) {
    h(g, m), g.reflectivity.value = m.reflectivity, g.clearcoat.value = m.clearcoat, g.clearcoatRoughness.value = m.clearcoatRoughness, m.sheen && g.sheen.value.copy(m.sheen), m.clearcoatMap && (g.clearcoatMap.value = m.clearcoatMap), m.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap), m.clearcoatNormalMap && (g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), g.clearcoatNormalMap.value = m.clearcoatNormalMap, m.side === 1 && g.clearcoatNormalScale.value.negate()), g.transmission.value = m.transmission, m.transmissionMap && (g.transmissionMap.value = m.transmissionMap);
  }
  function f(g, m) {
    m.matcap && (g.matcap.value = m.matcap), m.bumpMap && (g.bumpMap.value = m.bumpMap, g.bumpScale.value = m.bumpScale, m.side === 1 && (g.bumpScale.value *= -1)), m.normalMap && (g.normalMap.value = m.normalMap, g.normalScale.value.copy(m.normalScale), m.side === 1 && g.normalScale.value.negate()), m.displacementMap && (g.displacementMap.value = m.displacementMap, g.displacementScale.value = m.displacementScale, g.displacementBias.value = m.displacementBias);
  }
  function p(g, m) {
    m.displacementMap && (g.displacementMap.value = m.displacementMap, g.displacementScale.value = m.displacementScale, g.displacementBias.value = m.displacementBias);
  }
  function x(g, m) {
    m.displacementMap && (g.displacementMap.value = m.displacementMap, g.displacementScale.value = m.displacementScale, g.displacementBias.value = m.displacementBias), g.referencePosition.value.copy(m.referencePosition), g.nearDistance.value = m.nearDistance, g.farDistance.value = m.farDistance;
  }
  function y(g, m) {
    m.bumpMap && (g.bumpMap.value = m.bumpMap, g.bumpScale.value = m.bumpScale, m.side === 1 && (g.bumpScale.value *= -1)), m.normalMap && (g.normalMap.value = m.normalMap, g.normalScale.value.copy(m.normalScale), m.side === 1 && g.normalScale.value.negate()), m.displacementMap && (g.displacementMap.value = m.displacementMap, g.displacementScale.value = m.displacementScale, g.displacementBias.value = m.displacementBias);
  }
  return {
    refreshFogUniforms: t,
    refreshMaterialUniforms: e
  };
}
function ld() {
  const r = document.createElementNS("http://www.w3.org/1999/xhtml", "canvas");
  return r.style.display = "block", r;
}
function zt(r) {
  r = r || {};
  const t = r.canvas !== void 0 ? r.canvas : ld(), e = r.context !== void 0 ? r.context : null, n = r.alpha !== void 0 ? r.alpha : !1, i = r.depth !== void 0 ? r.depth : !0, s = r.stencil !== void 0 ? r.stencil : !0, a = r.antialias !== void 0 ? r.antialias : !1, o = r.premultipliedAlpha !== void 0 ? r.premultipliedAlpha : !0, c = r.preserveDrawingBuffer !== void 0 ? r.preserveDrawingBuffer : !1, l = r.powerPreference !== void 0 ? r.powerPreference : "default", d = r.failIfMajorPerformanceCaveat !== void 0 ? r.failIfMajorPerformanceCaveat : !1;
  let h = null, u = null;
  const f = [], p = [];
  this.domElement = t, this.debug = {
    /**
     * Enables error checking and reporting when shader programs are being compiled
     * @type {boolean}
     */
    checkShaderErrors: !0
  }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.gammaFactor = 2, this.outputEncoding = 3e3, this.physicallyCorrectLights = !1, this.toneMapping = 0, this.toneMappingExposure = 1;
  const x = this;
  let y = !1, g = 0, m = 0, S = null, b = -1, w = null;
  const _ = new Bt(), L = new Bt();
  let F = null, I = t.width, z = t.height, G = 1, N = null, A = null;
  const D = new Bt(0, 0, I, z), P = new Bt(0, 0, I, z);
  let C = !1;
  const k = new ji();
  let Y = !1, X = !1;
  const it = new dt(), K = new T(), lt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
  function pt() {
    return S === null ? G : 1;
  }
  let H = e;
  function Tt(v, U) {
    for (let B = 0; B < v.length; B++) {
      const O = v[B], st = t.getContext(O, U);
      if (st !== null) return st;
    }
    return null;
  }
  try {
    const v = {
      alpha: n,
      depth: i,
      stencil: s,
      antialias: a,
      premultipliedAlpha: o,
      preserveDrawingBuffer: c,
      powerPreference: l,
      failIfMajorPerformanceCaveat: d
    };
    if (t.addEventListener("webglcontextlost", gt, !1), t.addEventListener("webglcontextrestored", Dt, !1), H === null) {
      const U = ["webgl2", "webgl", "experimental-webgl"];
      if (x.isWebGL1Renderer === !0 && U.shift(), H = Tt(U, v), H === null)
        throw Tt(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
    }
    H.getShaderPrecisionFormat === void 0 && (H.getShaderPrecisionFormat = function() {
      return { rangeMin: 1, rangeMax: 1, precision: 1 };
    });
  } catch (v) {
    throw console.error("THREE.WebGLRenderer: " + v.message), v;
  }
  let At, mt, ht, Et, Mt, wt, j, $, tt, ct, et, E, M, V, W, rt, ot, bt, ft, R, Z, Q;
  function ut() {
    At = new Ph(H), mt = new Lh(H, At, r), At.init(mt), Z = new sd(H, At, mt), ht = new id(H, At, mt), Et = new Nh(), Mt = new qu(), wt = new rd(H, At, ht, Mt, mt, Z, Et), j = new Ch(x), $ = new ic(H, mt), Q = new Eh(H, At, $, mt), tt = new Dh(H, $, Et, Q), ct = new Uh(H, tt, $, Et), bt = new zh(H), W = new Rh(Mt), et = new Wu(x, j, At, mt, Q, W), E = new cd(Mt), M = new ju(Mt), V = new td(At, mt), ot = new Th(x, j, ht, ct, o), rt = new $a(x, ct, mt), ft = new Ah(H, At, Et, mt), R = new Fh(H, At, Et, mt), Et.programs = et.programs, x.capabilities = mt, x.extensions = At, x.properties = Mt, x.renderLists = M, x.shadowMap = rt, x.state = ht, x.info = Et;
  }
  ut();
  const q = new od(x, H);
  this.xr = q, this.getContext = function() {
    return H;
  }, this.getContextAttributes = function() {
    return H.getContextAttributes();
  }, this.forceContextLoss = function() {
    const v = At.get("WEBGL_lose_context");
    v && v.loseContext();
  }, this.forceContextRestore = function() {
    const v = At.get("WEBGL_lose_context");
    v && v.restoreContext();
  }, this.getPixelRatio = function() {
    return G;
  }, this.setPixelRatio = function(v) {
    v !== void 0 && (G = v, this.setSize(I, z, !1));
  }, this.getSize = function(v) {
    return v === void 0 && (console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"), v = new J()), v.set(I, z);
  }, this.setSize = function(v, U, B) {
    if (q.isPresenting) {
      console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
      return;
    }
    I = v, z = U, t.width = Math.floor(v * G), t.height = Math.floor(U * G), B !== !1 && (t.style.width = v + "px", t.style.height = U + "px"), this.setViewport(0, 0, v, U);
  }, this.getDrawingBufferSize = function(v) {
    return v === void 0 && (console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"), v = new J()), v.set(I * G, z * G).floor();
  }, this.setDrawingBufferSize = function(v, U, B) {
    I = v, z = U, G = B, t.width = Math.floor(v * B), t.height = Math.floor(U * B), this.setViewport(0, 0, v, U);
  }, this.getCurrentViewport = function(v) {
    return v === void 0 && (console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"), v = new Bt()), v.copy(_);
  }, this.getViewport = function(v) {
    return v.copy(D);
  }, this.setViewport = function(v, U, B, O) {
    v.isVector4 ? D.set(v.x, v.y, v.z, v.w) : D.set(v, U, B, O), ht.viewport(_.copy(D).multiplyScalar(G).floor());
  }, this.getScissor = function(v) {
    return v.copy(P);
  }, this.setScissor = function(v, U, B, O) {
    v.isVector4 ? P.set(v.x, v.y, v.z, v.w) : P.set(v, U, B, O), ht.scissor(L.copy(P).multiplyScalar(G).floor());
  }, this.getScissorTest = function() {
    return C;
  }, this.setScissorTest = function(v) {
    ht.setScissorTest(C = v);
  }, this.setOpaqueSort = function(v) {
    N = v;
  }, this.setTransparentSort = function(v) {
    A = v;
  }, this.getClearColor = function(v) {
    return v === void 0 && (console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"), v = new at()), v.copy(ot.getClearColor());
  }, this.setClearColor = function() {
    ot.setClearColor.apply(ot, arguments);
  }, this.getClearAlpha = function() {
    return ot.getClearAlpha();
  }, this.setClearAlpha = function() {
    ot.setClearAlpha.apply(ot, arguments);
  }, this.clear = function(v, U, B) {
    let O = 0;
    (v === void 0 || v) && (O |= 16384), (U === void 0 || U) && (O |= 256), (B === void 0 || B) && (O |= 1024), H.clear(O);
  }, this.clearColor = function() {
    this.clear(!0, !1, !1);
  }, this.clearDepth = function() {
    this.clear(!1, !0, !1);
  }, this.clearStencil = function() {
    this.clear(!1, !1, !0);
  }, this.dispose = function() {
    t.removeEventListener("webglcontextlost", gt, !1), t.removeEventListener("webglcontextrestored", Dt, !1), M.dispose(), V.dispose(), Mt.dispose(), j.dispose(), ct.dispose(), Q.dispose(), q.dispose(), q.removeEventListener("sessionstart", ds), q.removeEventListener("sessionend", fs), nn.stop();
  };
  function gt(v) {
    v.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), y = !0;
  }
  function Dt() {
    console.log("THREE.WebGLRenderer: Context Restored."), y = !1;
    const v = Et.autoReset, U = rt.enabled, B = rt.autoUpdate, O = rt.needsUpdate, st = rt.type;
    ut(), Et.autoReset = v, rt.enabled = U, rt.autoUpdate = B, rt.needsUpdate = O, rt.type = st;
  }
  function qt(v) {
    const U = v.target;
    U.removeEventListener("dispose", qt), en(U);
  }
  function en(v) {
    Vt(v), Mt.remove(v);
  }
  function Vt(v) {
    const U = Mt.get(v).programs;
    U !== void 0 && U.forEach(function(B) {
      et.releaseProgram(B);
    });
  }
  function Ne(v, U) {
    v.render(function(B) {
      x.renderBufferImmediate(B, U);
    });
  }
  this.renderBufferImmediate = function(v, U) {
    Q.initAttributes();
    const B = Mt.get(v);
    v.hasPositions && !B.position && (B.position = H.createBuffer()), v.hasNormals && !B.normal && (B.normal = H.createBuffer()), v.hasUvs && !B.uv && (B.uv = H.createBuffer()), v.hasColors && !B.color && (B.color = H.createBuffer());
    const O = U.getAttributes();
    v.hasPositions && (H.bindBuffer(34962, B.position), H.bufferData(34962, v.positionArray, 35048), Q.enableAttribute(O.position), H.vertexAttribPointer(O.position, 3, 5126, !1, 0, 0)), v.hasNormals && (H.bindBuffer(34962, B.normal), H.bufferData(34962, v.normalArray, 35048), Q.enableAttribute(O.normal), H.vertexAttribPointer(O.normal, 3, 5126, !1, 0, 0)), v.hasUvs && (H.bindBuffer(34962, B.uv), H.bufferData(34962, v.uvArray, 35048), Q.enableAttribute(O.uv), H.vertexAttribPointer(O.uv, 2, 5126, !1, 0, 0)), v.hasColors && (H.bindBuffer(34962, B.color), H.bufferData(34962, v.colorArray, 35048), Q.enableAttribute(O.color), H.vertexAttribPointer(O.color, 3, 5126, !1, 0, 0)), Q.disableUnusedAttributes(), H.drawArrays(4, 0, v.count), v.count = 0;
  }, this.renderBufferDirect = function(v, U, B, O, st, Lt) {
    U === null && (U = lt);
    const xt = st.isMesh && st.matrixWorld.determinant() < 0, vt = ys(v, U, O, st);
    ht.setMaterial(O, xt);
    let Ut = B.index;
    const _t = B.attributes.position;
    if (Ut === null) {
      if (_t === void 0 || _t.count === 0) return;
    } else if (Ut.count === 0)
      return;
    let Ct = 1;
    O.wireframe === !0 && (Ut = tt.getWireframeAttribute(B), Ct = 2), (O.morphTargets || O.morphNormals) && bt.update(st, B, O, vt), Q.setup(st, O, vt, B, Ut);
    let yt, Ft = ft;
    Ut !== null && (yt = $.get(Ut), Ft = R, Ft.setIndex(yt));
    const Ee = Ut !== null ? Ut.count : _t.count, oe = B.drawRange.start * Ct, rn = B.drawRange.count * Ct, jt = Lt !== null ? Lt.start * Ct : 0, sn = Lt !== null ? Lt.count * Ct : 1 / 0, Xt = Math.max(oe, jt), nr = Math.min(Ee, oe + rn, jt + sn) - 1, he = Math.max(0, nr - Xt + 1);
    if (he !== 0) {
      if (st.isMesh)
        O.wireframe === !0 ? (ht.setLineWidth(O.wireframeLinewidth * pt()), Ft.setMode(1)) : Ft.setMode(4);
      else if (st.isLine) {
        let Ie = O.linewidth;
        Ie === void 0 && (Ie = 1), ht.setLineWidth(Ie * pt()), st.isLineSegments ? Ft.setMode(1) : st.isLineLoop ? Ft.setMode(2) : Ft.setMode(3);
      } else st.isPoints ? Ft.setMode(0) : st.isSprite && Ft.setMode(4);
      if (st.isInstancedMesh)
        Ft.renderInstances(Xt, he, st.count);
      else if (B.isInstancedBufferGeometry) {
        const Ie = Math.min(B.instanceCount, B._maxInstanceCount);
        Ft.renderInstances(Xt, he, Ie);
      } else
        Ft.render(Xt, he);
    }
  }, this.compile = function(v, U) {
    u = V.get(v), u.init(), v.traverseVisible(function(B) {
      B.isLight && B.layers.test(U.layers) && (u.pushLight(B), B.castShadow && u.pushShadow(B));
    }), u.setupLights(), v.traverse(function(B) {
      const O = B.material;
      if (O)
        if (Array.isArray(O))
          for (let st = 0; st < O.length; st++) {
            const Lt = O[st];
            er(Lt, v, B);
          }
        else
          er(O, v, B);
    });
  };
  let ye = null;
  function Po(v) {
    ye && ye(v);
  }
  function ds() {
    nn.stop();
  }
  function fs() {
    nn.start();
  }
  const nn = new Ua();
  nn.setAnimationLoop(Po), typeof window < "u" && nn.setContext(window), this.setAnimationLoop = function(v) {
    ye = v, q.setAnimationLoop(v), v === null ? nn.stop() : nn.start();
  }, q.addEventListener("sessionstart", ds), q.addEventListener("sessionend", fs), this.render = function(v, U) {
    let B, O;
    if (arguments[2] !== void 0 && (console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."), B = arguments[2]), arguments[3] !== void 0 && (console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."), O = arguments[3]), U !== void 0 && U.isCamera !== !0) {
      console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
      return;
    }
    if (y === !0) return;
    v.autoUpdate === !0 && v.updateMatrixWorld(), U.parent === null && U.updateMatrixWorld(), q.enabled === !0 && q.isPresenting === !0 && (U = q.getCamera(U)), v.isScene === !0 && v.onBeforeRender(x, v, U, B || S), u = V.get(v, p.length), u.init(), p.push(u), it.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), k.setFromProjectionMatrix(it), X = this.localClippingEnabled, Y = W.init(this.clippingPlanes, X, U), h = M.get(v, f.length), h.init(), f.push(h), ps(v, U, 0, x.sortObjects), h.finish(), x.sortObjects === !0 && h.sort(N, A), Y === !0 && W.beginShadows();
    const st = u.state.shadowsArray;
    rt.render(st, v, U), u.setupLights(), u.setupLightsView(U), Y === !0 && W.endShadows(), this.info.autoReset === !0 && this.info.reset(), B !== void 0 && this.setRenderTarget(B), ot.render(h, v, U, O);
    const Lt = h.opaque, xt = h.transparent;
    Lt.length > 0 && ms(Lt, v, U), xt.length > 0 && ms(xt, v, U), S !== null && (wt.updateRenderTargetMipmap(S), wt.updateMultisampleRenderTarget(S)), v.isScene === !0 && v.onAfterRender(x, v, U), ht.buffers.depth.setTest(!0), ht.buffers.depth.setMask(!0), ht.buffers.color.setMask(!0), ht.setPolygonOffset(!1), Q.resetDefaultState(), b = -1, w = null, p.pop(), p.length > 0 ? u = p[p.length - 1] : u = null, f.pop(), f.length > 0 ? h = f[f.length - 1] : h = null;
  };
  function ps(v, U, B, O) {
    if (v.visible === !1) return;
    if (v.layers.test(U.layers)) {
      if (v.isGroup)
        B = v.renderOrder;
      else if (v.isLOD)
        v.autoUpdate === !0 && v.update(U);
      else if (v.isLight)
        u.pushLight(v), v.castShadow && u.pushShadow(v);
      else if (v.isSprite) {
        if (!v.frustumCulled || k.intersectsSprite(v)) {
          O && K.setFromMatrixPosition(v.matrixWorld).applyMatrix4(it);
          const xt = ct.update(v), vt = v.material;
          vt.visible && h.push(v, xt, vt, B, K.z, null);
        }
      } else if (v.isImmediateRenderObject)
        O && K.setFromMatrixPosition(v.matrixWorld).applyMatrix4(it), h.push(v, null, v.material, B, K.z, null);
      else if ((v.isMesh || v.isLine || v.isPoints) && (v.isSkinnedMesh && v.skeleton.frame !== Et.render.frame && (v.skeleton.update(), v.skeleton.frame = Et.render.frame), !v.frustumCulled || k.intersectsObject(v))) {
        O && K.setFromMatrixPosition(v.matrixWorld).applyMatrix4(it);
        const xt = ct.update(v), vt = v.material;
        if (Array.isArray(vt)) {
          const Ut = xt.groups;
          for (let _t = 0, Ct = Ut.length; _t < Ct; _t++) {
            const yt = Ut[_t], Ft = vt[yt.materialIndex];
            Ft && Ft.visible && h.push(v, xt, Ft, B, K.z, yt);
          }
        } else vt.visible && h.push(v, xt, vt, B, K.z, null);
      }
    }
    const Lt = v.children;
    for (let xt = 0, vt = Lt.length; xt < vt; xt++)
      ps(Lt[xt], U, B, O);
  }
  function ms(v, U, B) {
    const O = U.isScene === !0 ? U.overrideMaterial : null;
    for (let st = 0, Lt = v.length; st < Lt; st++) {
      const xt = v[st], vt = xt.object, Ut = xt.geometry, _t = O === null ? xt.material : O, Ct = xt.group;
      if (B.isArrayCamera) {
        const yt = B.cameras;
        for (let Ft = 0, Ee = yt.length; Ft < Ee; Ft++) {
          const oe = yt[Ft];
          vt.layers.test(oe.layers) && (ht.viewport(_.copy(oe.viewport)), u.setupLightsView(oe), gs(vt, U, oe, Ut, _t, Ct));
        }
      } else
        gs(vt, U, B, Ut, _t, Ct);
    }
  }
  function gs(v, U, B, O, st, Lt) {
    if (v.onBeforeRender(x, U, B, O, st, Lt), v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse, v.matrixWorld), v.normalMatrix.getNormalMatrix(v.modelViewMatrix), v.isImmediateRenderObject) {
      const xt = ys(B, U, st, v);
      ht.setMaterial(st), Q.reset(), Ne(v, xt);
    } else
      x.renderBufferDirect(B, U, O, st, v, Lt);
    v.onAfterRender(x, U, B, O, st, Lt);
  }
  function er(v, U, B) {
    U.isScene !== !0 && (U = lt);
    const O = Mt.get(v), st = u.state.lights, Lt = u.state.shadowsArray, xt = st.state.version, vt = et.getParameters(v, st.state, Lt, U, B), Ut = et.getProgramCacheKey(vt);
    let _t = O.programs;
    O.environment = v.isMeshStandardMaterial ? U.environment : null, O.fog = U.fog, O.envMap = j.get(v.envMap || O.environment), _t === void 0 && (v.addEventListener("dispose", qt), _t = /* @__PURE__ */ new Map(), O.programs = _t);
    let Ct = _t.get(Ut);
    if (Ct !== void 0) {
      if (O.currentProgram === Ct && O.lightsStateVersion === xt)
        return xs(v, vt), Ct;
    } else
      vt.uniforms = et.getUniforms(v), v.onBuild(vt, x), v.onBeforeCompile(vt, x), Ct = et.acquireProgram(vt, Ut), _t.set(Ut, Ct), O.uniforms = vt.uniforms;
    const yt = O.uniforms;
    (!v.isShaderMaterial && !v.isRawShaderMaterial || v.clipping === !0) && (yt.clippingPlanes = W.uniform), xs(v, vt), O.needsLights = Fo(v), O.lightsStateVersion = xt, O.needsLights && (yt.ambientLightColor.value = st.state.ambient, yt.lightProbe.value = st.state.probe, yt.directionalLights.value = st.state.directional, yt.directionalLightShadows.value = st.state.directionalShadow, yt.spotLights.value = st.state.spot, yt.spotLightShadows.value = st.state.spotShadow, yt.rectAreaLights.value = st.state.rectArea, yt.ltc_1.value = st.state.rectAreaLTC1, yt.ltc_2.value = st.state.rectAreaLTC2, yt.pointLights.value = st.state.point, yt.pointLightShadows.value = st.state.pointShadow, yt.hemisphereLights.value = st.state.hemi, yt.directionalShadowMap.value = st.state.directionalShadowMap, yt.directionalShadowMatrix.value = st.state.directionalShadowMatrix, yt.spotShadowMap.value = st.state.spotShadowMap, yt.spotShadowMatrix.value = st.state.spotShadowMatrix, yt.pointShadowMap.value = st.state.pointShadowMap, yt.pointShadowMatrix.value = st.state.pointShadowMatrix);
    const Ft = Ct.getUniforms(), Ee = Je.seqWithValue(Ft.seq, yt);
    return O.currentProgram = Ct, O.uniformsList = Ee, Ct;
  }
  function xs(v, U) {
    const B = Mt.get(v);
    B.outputEncoding = U.outputEncoding, B.instancing = U.instancing, B.numClippingPlanes = U.numClippingPlanes, B.numIntersection = U.numClipIntersection, B.vertexAlphas = U.vertexAlphas;
  }
  function ys(v, U, B, O) {
    U.isScene !== !0 && (U = lt), wt.resetTextureUnits();
    const st = U.fog, Lt = B.isMeshStandardMaterial ? U.environment : null, xt = S === null ? x.outputEncoding : S.texture.encoding, vt = j.get(B.envMap || Lt), Ut = B.vertexColors === !0 && O.geometry && O.geometry.attributes.color && O.geometry.attributes.color.itemSize === 4, _t = Mt.get(B), Ct = u.state.lights;
    if (Y === !0 && (X === !0 || v !== w)) {
      const Xt = v === w && B.id === b;
      W.setState(B, v, Xt);
    }
    let yt = !1;
    B.version === _t.__version ? (_t.needsLights && _t.lightsStateVersion !== Ct.state.version || _t.outputEncoding !== xt || O.isInstancedMesh && _t.instancing === !1 || !O.isInstancedMesh && _t.instancing === !0 || _t.envMap !== vt || B.fog && _t.fog !== st || _t.numClippingPlanes !== void 0 && (_t.numClippingPlanes !== W.numPlanes || _t.numIntersection !== W.numIntersection) || _t.vertexAlphas !== Ut) && (yt = !0) : (yt = !0, _t.__version = B.version);
    let Ft = _t.currentProgram;
    yt === !0 && (Ft = er(B, U, O));
    let Ee = !1, oe = !1, rn = !1;
    const jt = Ft.getUniforms(), sn = _t.uniforms;
    if (ht.useProgram(Ft.program) && (Ee = !0, oe = !0, rn = !0), B.id !== b && (b = B.id, oe = !0), Ee || w !== v) {
      if (jt.setValue(H, "projectionMatrix", v.projectionMatrix), mt.logarithmicDepthBuffer && jt.setValue(
        H,
        "logDepthBufFC",
        2 / (Math.log(v.far + 1) / Math.LN2)
      ), w !== v && (w = v, oe = !0, rn = !0), B.isShaderMaterial || B.isMeshPhongMaterial || B.isMeshToonMaterial || B.isMeshStandardMaterial || B.envMap) {
        const Xt = jt.map.cameraPosition;
        Xt !== void 0 && Xt.setValue(
          H,
          K.setFromMatrixPosition(v.matrixWorld)
        );
      }
      (B.isMeshPhongMaterial || B.isMeshToonMaterial || B.isMeshLambertMaterial || B.isMeshBasicMaterial || B.isMeshStandardMaterial || B.isShaderMaterial) && jt.setValue(H, "isOrthographic", v.isOrthographicCamera === !0), (B.isMeshPhongMaterial || B.isMeshToonMaterial || B.isMeshLambertMaterial || B.isMeshBasicMaterial || B.isMeshStandardMaterial || B.isShaderMaterial || B.isShadowMaterial || B.skinning) && jt.setValue(H, "viewMatrix", v.matrixWorldInverse);
    }
    if (B.skinning) {
      jt.setOptional(H, O, "bindMatrix"), jt.setOptional(H, O, "bindMatrixInverse");
      const Xt = O.skeleton;
      if (Xt) {
        const nr = Xt.bones;
        if (mt.floatVertexTextures) {
          if (Xt.boneTexture === null) {
            let he = Math.sqrt(nr.length * 4);
            he = Bo(he), he = Math.max(he, 4);
            const Ie = new Float32Array(he * he * 4);
            Ie.set(Xt.boneMatrices);
            const No = new za(Ie, he, he, 1023, 1015);
            Xt.boneMatrices = Ie, Xt.boneTexture = No, Xt.boneTextureSize = he;
          }
          jt.setValue(H, "boneTexture", Xt.boneTexture, wt), jt.setValue(H, "boneTextureSize", Xt.boneTextureSize);
        } else
          jt.setOptional(H, Xt, "boneMatrices");
      }
    }
    return (oe || _t.receiveShadow !== O.receiveShadow) && (_t.receiveShadow = O.receiveShadow, jt.setValue(H, "receiveShadow", O.receiveShadow)), oe && (jt.setValue(H, "toneMappingExposure", x.toneMappingExposure), _t.needsLights && Do(sn, rn), st && B.fog && E.refreshFogUniforms(sn, st), E.refreshMaterialUniforms(sn, B, G, z), Je.upload(H, _t.uniformsList, sn, wt)), B.isShaderMaterial && B.uniformsNeedUpdate === !0 && (Je.upload(H, _t.uniformsList, sn, wt), B.uniformsNeedUpdate = !1), B.isSpriteMaterial && jt.setValue(H, "center", O.center), jt.setValue(H, "modelViewMatrix", O.modelViewMatrix), jt.setValue(H, "normalMatrix", O.normalMatrix), jt.setValue(H, "modelMatrix", O.matrixWorld), Ft;
  }
  function Do(v, U) {
    v.ambientLightColor.needsUpdate = U, v.lightProbe.needsUpdate = U, v.directionalLights.needsUpdate = U, v.directionalLightShadows.needsUpdate = U, v.pointLights.needsUpdate = U, v.pointLightShadows.needsUpdate = U, v.spotLights.needsUpdate = U, v.spotLightShadows.needsUpdate = U, v.rectAreaLights.needsUpdate = U, v.hemisphereLights.needsUpdate = U;
  }
  function Fo(v) {
    return v.isMeshLambertMaterial || v.isMeshToonMaterial || v.isMeshPhongMaterial || v.isMeshStandardMaterial || v.isShadowMaterial || v.isShaderMaterial && v.lights === !0;
  }
  this.getActiveCubeFace = function() {
    return g;
  }, this.getActiveMipmapLevel = function() {
    return m;
  }, this.getRenderTarget = function() {
    return S;
  }, this.setRenderTarget = function(v, U = 0, B = 0) {
    S = v, g = U, m = B, v && Mt.get(v).__webglFramebuffer === void 0 && wt.setupRenderTarget(v);
    let O = null, st = !1, Lt = !1;
    if (v) {
      const xt = v.texture;
      (xt.isDataTexture3D || xt.isDataTexture2DArray) && (Lt = !0);
      const vt = Mt.get(v).__webglFramebuffer;
      v.isWebGLCubeRenderTarget ? (O = vt[U], st = !0) : v.isWebGLMultisampleRenderTarget ? O = Mt.get(v).__webglMultisampledFramebuffer : O = vt, _.copy(v.viewport), L.copy(v.scissor), F = v.scissorTest;
    } else
      _.copy(D).multiplyScalar(G).floor(), L.copy(P).multiplyScalar(G).floor(), F = C;
    if (ht.bindFramebuffer(36160, O), ht.viewport(_), ht.scissor(L), ht.setScissorTest(F), st) {
      const xt = Mt.get(v.texture);
      H.framebufferTexture2D(36160, 36064, 34069 + U, xt.__webglTexture, B);
    } else if (Lt) {
      const xt = Mt.get(v.texture), vt = U || 0;
      H.framebufferTextureLayer(36160, 36064, xt.__webglTexture, B || 0, vt);
    }
  }, this.readRenderTargetPixels = function(v, U, B, O, st, Lt, xt) {
    if (!(v && v.isWebGLRenderTarget)) {
      console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      return;
    }
    let vt = Mt.get(v).__webglFramebuffer;
    if (v.isWebGLCubeRenderTarget && xt !== void 0 && (vt = vt[xt]), vt) {
      ht.bindFramebuffer(36160, vt);
      try {
        const Ut = v.texture, _t = Ut.format, Ct = Ut.type;
        if (_t !== 1023 && Z.convert(_t) !== H.getParameter(35739)) {
          console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
          return;
        }
        const yt = Ct === 1016 && (At.has("EXT_color_buffer_half_float") || mt.isWebGL2 && At.has("EXT_color_buffer_float"));
        if (Ct !== 1009 && Z.convert(Ct) !== H.getParameter(35738) && // Edge and Chrome Mac < 52 (#9513)
        !(Ct === 1015 && (mt.isWebGL2 || At.has("OES_texture_float") || At.has("WEBGL_color_buffer_float"))) && // Chrome Mac >= 52 and Firefox
        !yt) {
          console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
          return;
        }
        H.checkFramebufferStatus(36160) === 36053 ? U >= 0 && U <= v.width - O && B >= 0 && B <= v.height - st && H.readPixels(U, B, O, st, Z.convert(_t), Z.convert(Ct), Lt) : console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.");
      } finally {
        const Ut = S !== null ? Mt.get(S).__webglFramebuffer : null;
        ht.bindFramebuffer(36160, Ut);
      }
    }
  }, this.copyFramebufferToTexture = function(v, U, B = 0) {
    const O = Math.pow(2, -B), st = Math.floor(U.image.width * O), Lt = Math.floor(U.image.height * O), xt = Z.convert(U.format);
    wt.setTexture2D(U, 0), H.copyTexImage2D(3553, B, xt, v.x, v.y, st, Lt, 0), ht.unbindTexture();
  }, this.copyTextureToTexture = function(v, U, B, O = 0) {
    const st = U.image.width, Lt = U.image.height, xt = Z.convert(B.format), vt = Z.convert(B.type);
    wt.setTexture2D(B, 0), H.pixelStorei(37440, B.flipY), H.pixelStorei(37441, B.premultiplyAlpha), H.pixelStorei(3317, B.unpackAlignment), U.isDataTexture ? H.texSubImage2D(3553, O, v.x, v.y, st, Lt, xt, vt, U.image.data) : U.isCompressedTexture ? H.compressedTexSubImage2D(3553, O, v.x, v.y, U.mipmaps[0].width, U.mipmaps[0].height, xt, U.mipmaps[0].data) : H.texSubImage2D(3553, O, v.x, v.y, xt, vt, U.image), O === 0 && B.generateMipmaps && H.generateMipmap(3553), ht.unbindTexture();
  }, this.copyTextureToTexture3D = function(v, U, B, O, st = 0) {
    if (x.isWebGL1Renderer) {
      console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");
      return;
    }
    const { width: Lt, height: xt, data: vt } = B.image, Ut = Z.convert(O.format), _t = Z.convert(O.type);
    let Ct;
    if (O.isDataTexture3D)
      wt.setTexture3D(O, 0), Ct = 32879;
    else if (O.isDataTexture2DArray)
      wt.setTexture2DArray(O, 0), Ct = 35866;
    else {
      console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");
      return;
    }
    H.pixelStorei(37440, O.flipY), H.pixelStorei(37441, O.premultiplyAlpha), H.pixelStorei(3317, O.unpackAlignment);
    const yt = H.getParameter(3314), Ft = H.getParameter(32878), Ee = H.getParameter(3316), oe = H.getParameter(3315), rn = H.getParameter(32877);
    H.pixelStorei(3314, Lt), H.pixelStorei(32878, xt), H.pixelStorei(3316, v.min.x), H.pixelStorei(3315, v.min.y), H.pixelStorei(32877, v.min.z), H.texSubImage3D(
      Ct,
      st,
      U.x,
      U.y,
      U.z,
      v.max.x - v.min.x + 1,
      v.max.y - v.min.y + 1,
      v.max.z - v.min.z + 1,
      Ut,
      _t,
      vt
    ), H.pixelStorei(3314, yt), H.pixelStorei(32878, Ft), H.pixelStorei(3316, Ee), H.pixelStorei(3315, oe), H.pixelStorei(32877, rn), st === 0 && O.generateMipmaps && H.generateMipmap(Ct), ht.unbindTexture();
  }, this.initTexture = function(v) {
    wt.setTexture2D(v, 0), ht.unbindTexture();
  }, this.resetState = function() {
    g = 0, m = 0, S = null, ht.reset(), Q.reset();
  }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
}
class hd extends zt {
}
hd.prototype.isWebGL1Renderer = !0;
class Zi {
  constructor(t, e = 25e-5) {
    this.name = "", this.color = new at(t), this.density = e;
  }
  clone() {
    return new Zi(this.color, this.density);
  }
  toJSON() {
    return {
      type: "FogExp2",
      color: this.color.getHex(),
      density: this.density
    };
  }
}
Zi.prototype.isFogExp2 = !0;
class es extends Rt {
  constructor() {
    super(), this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.overrideMaterial = null, this.autoUpdate = !0, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.autoUpdate = t.autoUpdate, this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.background !== null && (e.object.background = this.background.toJSON(t)), this.environment !== null && (e.object.environment = this.environment.toJSON(t)), this.fog !== null && (e.object.fog = this.fog.toJSON()), e;
  }
}
es.prototype.isScene = !0;
class dn {
  constructor(t, e) {
    this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRange = { offset: 0, count: -1 }, this.version = 0, this.uuid = Pe(), this.onUploadCallback = function() {
    };
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  copy(t) {
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, n) {
    t *= this.stride, n *= e.stride;
    for (let i = 0, s = this.stride; i < s; i++)
      this.array[t + i] = e.array[n + i];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Pe()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new dn(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Pe()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.prototype.slice.call(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
dn.prototype.isInterleavedBuffer = !0;
const Wt = new T();
class ai {
  constructor(t, e, n, i) {
    this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = i === !0;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.data.count; e < n; e++)
      Wt.x = this.getX(e), Wt.y = this.getY(e), Wt.z = this.getZ(e), Wt.applyMatrix4(t), this.setXYZ(e, Wt.x, Wt.y, Wt.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Wt.x = this.getX(e), Wt.y = this.getY(e), Wt.z = this.getZ(e), Wt.applyNormalMatrix(t), this.setXYZ(e, Wt.x, Wt.y, Wt.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Wt.x = this.getX(e), Wt.y = this.getY(e), Wt.z = this.getZ(e), Wt.transformDirection(t), this.setXYZ(e, Wt.x, Wt.y, Wt.z);
    return this;
  }
  setX(t, e) {
    return this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    return this.data.array[t * this.data.stride + this.offset];
  }
  getY(t) {
    return this.data.array[t * this.data.stride + this.offset + 1];
  }
  getZ(t) {
    return this.data.array[t * this.data.stride + this.offset + 2];
  }
  getW(t) {
    return this.data.array[t * this.data.stride + this.offset + 3];
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t = t * this.data.stride + this.offset, this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, s) {
    return t = t * this.data.stride + this.offset, this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this.data.array[t + 3] = s, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const i = n * this.data.stride + this.offset;
        for (let s = 0; s < this.itemSize; s++)
          e.push(this.data.array[i + s]);
      }
      return new Qt(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new ai(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const i = n * this.data.stride + this.offset;
        for (let s = 0; s < this.itemSize; s++)
          e.push(this.data.array[i + s]);
      }
      return {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: e,
        normalized: this.normalized
      };
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), {
        isInterleavedBufferAttribute: !0,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
  }
}
ai.prototype.isInterleavedBufferAttribute = !0;
class Ka extends Kt {
  constructor(t) {
    super(), this.type = "SpriteMaterial", this.color = new at(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this;
  }
}
Ka.prototype.isSpriteMaterial = !0;
let En;
const jn = /* @__PURE__ */ new T(), An = /* @__PURE__ */ new T(), Ln = /* @__PURE__ */ new T(), Rn = /* @__PURE__ */ new J(), Zn = /* @__PURE__ */ new J(), to = /* @__PURE__ */ new dt(), Ri = /* @__PURE__ */ new T(), Jn = /* @__PURE__ */ new T(), Ci = /* @__PURE__ */ new T(), Xs = /* @__PURE__ */ new J(), Cr = /* @__PURE__ */ new J(), Ys = /* @__PURE__ */ new J();
class ud extends Rt {
  constructor(t) {
    if (super(), this.type = "Sprite", En === void 0) {
      En = new It();
      const e = new Float32Array([
        -0.5,
        -0.5,
        0,
        0,
        0,
        0.5,
        -0.5,
        0,
        1,
        0,
        0.5,
        0.5,
        0,
        1,
        1,
        -0.5,
        0.5,
        0,
        0,
        1
      ]), n = new dn(e, 5);
      En.setIndex([0, 1, 2, 0, 2, 3]), En.setAttribute("position", new ai(n, 3, 0, !1)), En.setAttribute("uv", new ai(n, 2, 3, !1));
    }
    this.geometry = En, this.material = t !== void 0 ? t : new Ka(), this.center = new J(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), An.setFromMatrixScale(this.matrixWorld), to.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Ln.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && An.multiplyScalar(-Ln.z);
    const n = this.material.rotation;
    let i, s;
    n !== 0 && (s = Math.cos(n), i = Math.sin(n));
    const a = this.center;
    Pi(Ri.set(-0.5, -0.5, 0), Ln, a, An, i, s), Pi(Jn.set(0.5, -0.5, 0), Ln, a, An, i, s), Pi(Ci.set(0.5, 0.5, 0), Ln, a, An, i, s), Xs.set(0, 0), Cr.set(1, 0), Ys.set(1, 1);
    let o = t.ray.intersectTriangle(Ri, Jn, Ci, !1, jn);
    if (o === null && (Pi(Jn.set(-0.5, 0.5, 0), Ln, a, An, i, s), Cr.set(0, 1), o = t.ray.intersectTriangle(Ri, Ci, Jn, !1, jn), o === null))
      return;
    const c = t.ray.origin.distanceTo(jn);
    c < t.near || c > t.far || e.push({
      distance: c,
      point: jn.clone(),
      uv: Zt.getUV(jn, Ri, Jn, Ci, Xs, Cr, Ys, new J()),
      face: null,
      object: this
    });
  }
  copy(t) {
    return super.copy(t), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
ud.prototype.isSprite = !0;
function Pi(r, t, e, n, i, s) {
  Rn.subVectors(r, e).addScalar(0.5).multiply(n), i !== void 0 ? (Zn.x = s * Rn.x - i * Rn.y, Zn.y = i * Rn.x + s * Rn.y) : Zn.copy(Rn), r.copy(t), r.x += Zn.x, r.y += Zn.y, r.applyMatrix4(to);
}
const js = /* @__PURE__ */ new T(), Zs = /* @__PURE__ */ new Bt(), Js = /* @__PURE__ */ new Bt(), dd = /* @__PURE__ */ new T(), $s = /* @__PURE__ */ new dt();
class eo extends $t {
  constructor(t, e) {
    super(t, e), this.type = "SkinnedMesh", this.bindMode = "attached", this.bindMatrix = new dt(), this.bindMatrixInverse = new dt();
  }
  copy(t) {
    return super.copy(t), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, this;
  }
  bind(t, e) {
    this.skeleton = t, e === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), e = this.matrixWorld), this.bindMatrix.copy(e), this.bindMatrixInverse.copy(e).invert();
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    const t = new Bt(), e = this.geometry.attributes.skinWeight;
    for (let n = 0, i = e.count; n < i; n++) {
      t.x = e.getX(n), t.y = e.getY(n), t.z = e.getZ(n), t.w = e.getW(n);
      const s = 1 / t.manhattanLength();
      s !== 1 / 0 ? t.multiplyScalar(s) : t.set(1, 0, 0, 0), e.setXYZW(n, t.x, t.y, t.z, t.w);
    }
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.bindMode === "attached" ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === "detached" ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
  }
  boneTransform(t, e) {
    const n = this.skeleton, i = this.geometry;
    Zs.fromBufferAttribute(i.attributes.skinIndex, t), Js.fromBufferAttribute(i.attributes.skinWeight, t), js.fromBufferAttribute(i.attributes.position, t).applyMatrix4(this.bindMatrix), e.set(0, 0, 0);
    for (let s = 0; s < 4; s++) {
      const a = Js.getComponent(s);
      if (a !== 0) {
        const o = Zs.getComponent(s);
        $s.multiplyMatrices(n.bones[o].matrixWorld, n.boneInverses[o]), e.addScaledVector(dd.copy(js).applyMatrix4($s), a);
      }
    }
    return e.applyMatrix4(this.bindMatrixInverse);
  }
}
eo.prototype.isSkinnedMesh = !0;
class fd extends Rt {
  constructor() {
    super(), this.type = "Bone";
  }
}
fd.prototype.isBone = !0;
const Qs = /* @__PURE__ */ new dt(), Ks = /* @__PURE__ */ new dt(), Di = [], $n = /* @__PURE__ */ new $t();
class Ji extends $t {
  constructor(t, e, n) {
    super(t, e), this.instanceMatrix = new Qt(new Float32Array(n * 16), 16), this.instanceColor = null, this.count = n, this.frustumCulled = !1;
  }
  copy(t) {
    return super.copy(t), this.instanceMatrix.copy(t.instanceMatrix), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, this;
  }
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  raycast(t, e) {
    const n = this.matrixWorld, i = this.count;
    if ($n.geometry = this.geometry, $n.material = this.material, $n.material !== void 0)
      for (let s = 0; s < i; s++) {
        this.getMatrixAt(s, Qs), Ks.multiplyMatrices(n, Qs), $n.matrixWorld = Ks, $n.raycast(t, Di);
        for (let a = 0, o = Di.length; a < o; a++) {
          const c = Di[a];
          c.instanceId = s, c.object = this, e.push(c);
        }
        Di.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new Qt(new Float32Array(this.count * 3), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
Ji.prototype.isInstancedMesh = !0;
class Hn extends Kt {
  constructor(t) {
    super(), this.type = "LineBasicMaterial", this.color = new at(16777215), this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.morphTargets = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.morphTargets = t.morphTargets, this;
  }
}
Hn.prototype.isLineBasicMaterial = !0;
const ta = /* @__PURE__ */ new T(), ea = /* @__PURE__ */ new T(), na = /* @__PURE__ */ new dt(), Pr = /* @__PURE__ */ new zn(), Fi = /* @__PURE__ */ new Bn();
class ns extends Rt {
  constructor(t = new It(), e = new Hn()) {
    super(), this.type = "Line", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t) {
    return super.copy(t), this.material = t.material, this.geometry = t.geometry, this;
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.isBufferGeometry)
      if (t.index === null) {
        const e = t.attributes.position, n = [0];
        for (let i = 1, s = e.count; i < s; i++)
          ta.fromBufferAttribute(e, i - 1), ea.fromBufferAttribute(e, i), n[i] = n[i - 1], n[i] += ta.distanceTo(ea);
        t.setAttribute("lineDistance", new kt(n, 1));
      } else
        console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    else t.isGeometry && console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
    return this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, s = t.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Fi.copy(n.boundingSphere), Fi.applyMatrix4(i), Fi.radius += s, t.ray.intersectsSphere(Fi) === !1) return;
    na.copy(i).invert(), Pr.copy(t.ray).applyMatrix4(na);
    const o = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = o * o, l = new T(), d = new T(), h = new T(), u = new T(), f = this.isLineSegments ? 2 : 1;
    if (n.isBufferGeometry) {
      const p = n.index, y = n.attributes.position;
      if (p !== null) {
        const g = Math.max(0, a.start), m = Math.min(p.count, a.start + a.count);
        for (let S = g, b = m - 1; S < b; S += f) {
          const w = p.getX(S), _ = p.getX(S + 1);
          if (l.fromBufferAttribute(y, w), d.fromBufferAttribute(y, _), Pr.distanceSqToSegment(l, d, u, h) > c) continue;
          u.applyMatrix4(this.matrixWorld);
          const F = t.ray.origin.distanceTo(u);
          F < t.near || F > t.far || e.push({
            distance: F,
            // What do we want? intersection point on the ray or on the segment??
            // point: raycaster.ray.at( distance ),
            point: h.clone().applyMatrix4(this.matrixWorld),
            index: S,
            face: null,
            faceIndex: null,
            object: this
          });
        }
      } else {
        const g = Math.max(0, a.start), m = Math.min(y.count, a.start + a.count);
        for (let S = g, b = m - 1; S < b; S += f) {
          if (l.fromBufferAttribute(y, S), d.fromBufferAttribute(y, S + 1), Pr.distanceSqToSegment(l, d, u, h) > c) continue;
          u.applyMatrix4(this.matrixWorld);
          const _ = t.ray.origin.distanceTo(u);
          _ < t.near || _ > t.far || e.push({
            distance: _,
            // What do we want? intersection point on the ray or on the segment??
            // point: raycaster.ray.at( distance ),
            point: h.clone().applyMatrix4(this.matrixWorld),
            index: S,
            face: null,
            faceIndex: null,
            object: this
          });
        }
      }
    } else n.isGeometry && console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
  }
  updateMorphTargets() {
    const t = this.geometry;
    if (t.isBufferGeometry) {
      const e = t.morphAttributes, n = Object.keys(e);
      if (n.length > 0) {
        const i = e[n[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let s = 0, a = i.length; s < a; s++) {
            const o = i[s].name || String(s);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s;
          }
        }
      }
    } else {
      const e = t.morphTargets;
      e !== void 0 && e.length > 0 && console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.");
    }
  }
}
ns.prototype.isLine = !0;
const ia = /* @__PURE__ */ new T(), ra = /* @__PURE__ */ new T();
class is extends ns {
  constructor(t, e) {
    super(t, e), this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.isBufferGeometry)
      if (t.index === null) {
        const e = t.attributes.position, n = [];
        for (let i = 0, s = e.count; i < s; i += 2)
          ia.fromBufferAttribute(e, i), ra.fromBufferAttribute(e, i + 1), n[i] = i === 0 ? 0 : n[i - 1], n[i + 1] = n[i] + ia.distanceTo(ra);
        t.setAttribute("lineDistance", new kt(n, 1));
      } else
        console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    else t.isGeometry && console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
    return this;
  }
}
is.prototype.isLineSegments = !0;
class no extends ns {
  constructor(t, e) {
    super(t, e), this.type = "LineLoop";
  }
}
no.prototype.isLineLoop = !0;
class io extends Kt {
  constructor(t) {
    super(), this.type = "PointsMaterial", this.color = new at(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.morphTargets = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.morphTargets = t.morphTargets, this;
  }
}
io.prototype.isPointsMaterial = !0;
const sa = /* @__PURE__ */ new dt(), Wr = /* @__PURE__ */ new zn(), Ni = /* @__PURE__ */ new Bn(), Ii = /* @__PURE__ */ new T();
class pd extends Rt {
  constructor(t = new It(), e = new io()) {
    super(), this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t) {
    return super.copy(t), this.material = t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, s = t.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Ni.copy(n.boundingSphere), Ni.applyMatrix4(i), Ni.radius += s, t.ray.intersectsSphere(Ni) === !1) return;
    sa.copy(i).invert(), Wr.copy(t.ray).applyMatrix4(sa);
    const o = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = o * o;
    if (n.isBufferGeometry) {
      const l = n.index, h = n.attributes.position;
      if (l !== null) {
        const u = Math.max(0, a.start), f = Math.min(l.count, a.start + a.count);
        for (let p = u, x = f; p < x; p++) {
          const y = l.getX(p);
          Ii.fromBufferAttribute(h, y), aa(Ii, y, c, i, t, e, this);
        }
      } else {
        const u = Math.max(0, a.start), f = Math.min(h.count, a.start + a.count);
        for (let p = u, x = f; p < x; p++)
          Ii.fromBufferAttribute(h, p), aa(Ii, p, c, i, t, e, this);
      }
    } else
      console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
  }
  updateMorphTargets() {
    const t = this.geometry;
    if (t.isBufferGeometry) {
      const e = t.morphAttributes, n = Object.keys(e);
      if (n.length > 0) {
        const i = e[n[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let s = 0, a = i.length; s < a; s++) {
            const o = i[s].name || String(s);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s;
          }
        }
      }
    } else {
      const e = t.morphTargets;
      e !== void 0 && e.length > 0 && console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.");
    }
  }
}
pd.prototype.isPoints = !0;
function aa(r, t, e, n, i, s, a) {
  const o = Wr.distanceSqToPoint(r);
  if (o < e) {
    const c = new T();
    Wr.closestPointToPoint(r, c), c.applyMatrix4(n);
    const l = i.ray.origin.distanceTo(c);
    if (l < i.near || l > i.far) return;
    s.push({
      distance: l,
      distanceToRay: Math.sqrt(o),
      point: c,
      index: t,
      face: null,
      object: a
    });
  }
}
class md extends ne {
  constructor(t, e, n, i, s, a, o, c, l) {
    super(t, e, n, i, s, a, o, c, l), this.format = o !== void 0 ? o : 1022, this.minFilter = a !== void 0 ? a : 1006, this.magFilter = s !== void 0 ? s : 1006, this.generateMipmaps = !1;
    const d = this;
    function h() {
      d.needsUpdate = !0, t.requestVideoFrameCallback(h);
    }
    "requestVideoFrameCallback" in t && t.requestVideoFrameCallback(h);
  }
  clone() {
    return new this.constructor(this.image).copy(this);
  }
  update() {
    const t = this.image;
    "requestVideoFrameCallback" in t === !1 && t.readyState >= t.HAVE_CURRENT_DATA && (this.needsUpdate = !0);
  }
}
md.prototype.isVideoTexture = !0;
class gd extends ne {
  constructor(t, e, n, i, s, a, o, c, l, d, h, u) {
    super(null, a, o, c, l, d, i, s, h, u), this.image = { width: e, height: n }, this.mipmaps = t, this.flipY = !1, this.generateMipmaps = !1;
  }
}
gd.prototype.isCompressedTexture = !0;
class xd extends ne {
  constructor(t, e, n, i, s, a, o, c, l) {
    super(t, e, n, i, s, a, o, c, l), this.needsUpdate = !0;
  }
}
xd.prototype.isCanvasTexture = !0;
class yd extends ne {
  constructor(t, e, n, i, s, a, o, c, l, d) {
    if (d = d !== void 0 ? d : 1026, d !== 1026 && d !== 1027)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && d === 1026 && (n = 1012), n === void 0 && d === 1027 && (n = 1020), super(null, i, s, a, o, c, d, n, l), this.image = { width: t, height: e }, this.magFilter = o !== void 0 ? o : 1003, this.minFilter = c !== void 0 ? c : 1003, this.flipY = !1, this.generateMipmaps = !1;
  }
}
yd.prototype.isDepthTexture = !0;
const _d = {
  triangulate: function(r, t, e) {
    e = e || 2;
    const n = t && t.length, i = n ? t[0] * e : r.length;
    let s = ro(r, 0, i, e, !0);
    const a = [];
    if (!s || s.next === s.prev) return a;
    let o, c, l, d, h, u, f;
    if (n && (s = Sd(r, t, s, e)), r.length > 80 * e) {
      o = l = r[0], c = d = r[1];
      for (let p = e; p < i; p += e)
        h = r[p], u = r[p + 1], h < o && (o = h), u < c && (c = u), h > l && (l = h), u > d && (d = u);
      f = Math.max(l - o, d - c), f = f !== 0 ? 1 / f : 0;
    }
    return oi(s, a, e, o, c, f), a;
  }
};
function ro(r, t, e, n, i) {
  let s, a;
  if (i === Id(r, t, e, n) > 0)
    for (s = t; s < e; s += n) a = oa(s, r[s], r[s + 1], a);
  else
    for (s = e - n; s >= t; s -= n) a = oa(s, r[s], r[s + 1], a);
  return a && $i(a, a.next) && (li(a), a = a.next), a;
}
function Qe(r, t) {
  if (!r) return r;
  t || (t = r);
  let e = r, n;
  do
    if (n = !1, !e.steiner && ($i(e, e.next) || Ot(e.prev, e, e.next) === 0)) {
      if (li(e), e = t = e.prev, e === e.next) break;
      n = !0;
    } else
      e = e.next;
  while (n || e !== t);
  return t;
}
function oi(r, t, e, n, i, s, a) {
  if (!r) return;
  !a && s && Rd(r, n, i, s);
  let o = r, c, l;
  for (; r.prev !== r.next; ) {
    if (c = r.prev, l = r.next, s ? Md(r, n, i, s) : vd(r)) {
      t.push(c.i / e), t.push(r.i / e), t.push(l.i / e), li(r), r = l.next, o = l.next;
      continue;
    }
    if (r = l, r === o) {
      a ? a === 1 ? (r = wd(Qe(r), t, e), oi(r, t, e, n, i, s, 2)) : a === 2 && bd(r, t, e, n, i, s) : oi(Qe(r), t, e, n, i, s, 1);
      break;
    }
  }
}
function vd(r) {
  const t = r.prev, e = r, n = r.next;
  if (Ot(t, e, n) >= 0) return !1;
  let i = r.next.next;
  for (; i !== r.prev; ) {
    if (Pn(t.x, t.y, e.x, e.y, n.x, n.y, i.x, i.y) && Ot(i.prev, i, i.next) >= 0) return !1;
    i = i.next;
  }
  return !0;
}
function Md(r, t, e, n) {
  const i = r.prev, s = r, a = r.next;
  if (Ot(i, s, a) >= 0) return !1;
  const o = i.x < s.x ? i.x < a.x ? i.x : a.x : s.x < a.x ? s.x : a.x, c = i.y < s.y ? i.y < a.y ? i.y : a.y : s.y < a.y ? s.y : a.y, l = i.x > s.x ? i.x > a.x ? i.x : a.x : s.x > a.x ? s.x : a.x, d = i.y > s.y ? i.y > a.y ? i.y : a.y : s.y > a.y ? s.y : a.y, h = qr(o, c, t, e, n), u = qr(l, d, t, e, n);
  let f = r.prevZ, p = r.nextZ;
  for (; f && f.z >= h && p && p.z <= u; ) {
    if (f !== r.prev && f !== r.next && Pn(i.x, i.y, s.x, s.y, a.x, a.y, f.x, f.y) && Ot(f.prev, f, f.next) >= 0 || (f = f.prevZ, p !== r.prev && p !== r.next && Pn(i.x, i.y, s.x, s.y, a.x, a.y, p.x, p.y) && Ot(p.prev, p, p.next) >= 0)) return !1;
    p = p.nextZ;
  }
  for (; f && f.z >= h; ) {
    if (f !== r.prev && f !== r.next && Pn(i.x, i.y, s.x, s.y, a.x, a.y, f.x, f.y) && Ot(f.prev, f, f.next) >= 0) return !1;
    f = f.prevZ;
  }
  for (; p && p.z <= u; ) {
    if (p !== r.prev && p !== r.next && Pn(i.x, i.y, s.x, s.y, a.x, a.y, p.x, p.y) && Ot(p.prev, p, p.next) >= 0) return !1;
    p = p.nextZ;
  }
  return !0;
}
function wd(r, t, e) {
  let n = r;
  do {
    const i = n.prev, s = n.next.next;
    !$i(i, s) && so(i, n, n.next, s) && ci(i, s) && ci(s, i) && (t.push(i.i / e), t.push(n.i / e), t.push(s.i / e), li(n), li(n.next), n = r = s), n = n.next;
  } while (n !== r);
  return Qe(n);
}
function bd(r, t, e, n, i, s) {
  let a = r;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && Dd(a, o)) {
        let c = ao(a, o);
        a = Qe(a, a.next), c = Qe(c, c.next), oi(a, t, e, n, i, s), oi(c, t, e, n, i, s);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== r);
}
function Sd(r, t, e, n) {
  const i = [];
  let s, a, o, c, l;
  for (s = 0, a = t.length; s < a; s++)
    o = t[s] * n, c = s < a - 1 ? t[s + 1] * n : r.length, l = ro(r, o, c, n, !1), l === l.next && (l.steiner = !0), i.push(Pd(l));
  for (i.sort(Td), s = 0; s < i.length; s++)
    Ed(i[s], e), e = Qe(e, e.next);
  return e;
}
function Td(r, t) {
  return r.x - t.x;
}
function Ed(r, t) {
  if (t = Ad(r, t), t) {
    const e = ao(t, r);
    Qe(t, t.next), Qe(e, e.next);
  }
}
function Ad(r, t) {
  let e = t;
  const n = r.x, i = r.y;
  let s = -1 / 0, a;
  do {
    if (i <= e.y && i >= e.next.y && e.next.y !== e.y) {
      const u = e.x + (i - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (u <= n && u > s) {
        if (s = u, u === n) {
          if (i === e.y) return e;
          if (i === e.next.y) return e.next;
        }
        a = e.x < e.next.x ? e : e.next;
      }
    }
    e = e.next;
  } while (e !== t);
  if (!a) return null;
  if (n === s) return a;
  const o = a, c = a.x, l = a.y;
  let d = 1 / 0, h;
  e = a;
  do
    n >= e.x && e.x >= c && n !== e.x && Pn(i < l ? n : s, i, c, l, i < l ? s : n, i, e.x, e.y) && (h = Math.abs(i - e.y) / (n - e.x), ci(e, r) && (h < d || h === d && (e.x > a.x || e.x === a.x && Ld(a, e))) && (a = e, d = h)), e = e.next;
  while (e !== o);
  return a;
}
function Ld(r, t) {
  return Ot(r.prev, r, t.prev) < 0 && Ot(t.next, r, r.next) < 0;
}
function Rd(r, t, e, n) {
  let i = r;
  do
    i.z === null && (i.z = qr(i.x, i.y, t, e, n)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
  while (i !== r);
  i.prevZ.nextZ = null, i.prevZ = null, Cd(i);
}
function Cd(r) {
  let t, e, n, i, s, a, o, c, l = 1;
  do {
    for (e = r, r = null, s = null, a = 0; e; ) {
      for (a++, n = e, o = 0, t = 0; t < l && (o++, n = n.nextZ, !!n); t++)
        ;
      for (c = l; o > 0 || c > 0 && n; )
        o !== 0 && (c === 0 || !n || e.z <= n.z) ? (i = e, e = e.nextZ, o--) : (i = n, n = n.nextZ, c--), s ? s.nextZ = i : r = i, i.prevZ = s, s = i;
      e = n;
    }
    s.nextZ = null, l *= 2;
  } while (a > 1);
  return r;
}
function qr(r, t, e, n, i) {
  return r = 32767 * (r - e) * i, t = 32767 * (t - n) * i, r = (r | r << 8) & 16711935, r = (r | r << 4) & 252645135, r = (r | r << 2) & 858993459, r = (r | r << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, r | t << 1;
}
function Pd(r) {
  let t = r, e = r;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== r);
  return e;
}
function Pn(r, t, e, n, i, s, a, o) {
  return (i - a) * (t - o) - (r - a) * (s - o) >= 0 && (r - a) * (n - o) - (e - a) * (t - o) >= 0 && (e - a) * (s - o) - (i - a) * (n - o) >= 0;
}
function Dd(r, t) {
  return r.next.i !== t.i && r.prev.i !== t.i && !Fd(r, t) && // dones't intersect other edges
  (ci(r, t) && ci(t, r) && Nd(r, t) && // locally visible
  (Ot(r.prev, r, t.prev) || Ot(r, t.prev, t)) || // does not create opposite-facing sectors
  $i(r, t) && Ot(r.prev, r, r.next) > 0 && Ot(t.prev, t, t.next) > 0);
}
function Ot(r, t, e) {
  return (t.y - r.y) * (e.x - t.x) - (t.x - r.x) * (e.y - t.y);
}
function $i(r, t) {
  return r.x === t.x && r.y === t.y;
}
function so(r, t, e, n) {
  const i = zi(Ot(r, t, e)), s = zi(Ot(r, t, n)), a = zi(Ot(e, n, r)), o = zi(Ot(e, n, t));
  return !!(i !== s && a !== o || i === 0 && Bi(r, e, t) || s === 0 && Bi(r, n, t) || a === 0 && Bi(e, r, n) || o === 0 && Bi(e, t, n));
}
function Bi(r, t, e) {
  return t.x <= Math.max(r.x, e.x) && t.x >= Math.min(r.x, e.x) && t.y <= Math.max(r.y, e.y) && t.y >= Math.min(r.y, e.y);
}
function zi(r) {
  return r > 0 ? 1 : r < 0 ? -1 : 0;
}
function Fd(r, t) {
  let e = r;
  do {
    if (e.i !== r.i && e.next.i !== r.i && e.i !== t.i && e.next.i !== t.i && so(e, e.next, r, t)) return !0;
    e = e.next;
  } while (e !== r);
  return !1;
}
function ci(r, t) {
  return Ot(r.prev, r, r.next) < 0 ? Ot(r, t, r.next) >= 0 && Ot(r, r.prev, t) >= 0 : Ot(r, t, r.prev) < 0 || Ot(r, r.next, t) < 0;
}
function Nd(r, t) {
  let e = r, n = !1;
  const i = (r.x + t.x) / 2, s = (r.y + t.y) / 2;
  do
    e.y > s != e.next.y > s && e.next.y !== e.y && i < (e.next.x - e.x) * (s - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== r);
  return n;
}
function ao(r, t) {
  const e = new Xr(r.i, r.x, r.y), n = new Xr(t.i, t.x, t.y), i = r.next, s = t.prev;
  return r.next = t, t.prev = r, e.next = i, i.prev = e, n.next = e, e.prev = n, s.next = n, n.prev = s, n;
}
function oa(r, t, e, n) {
  const i = new Xr(r, t, e);
  return n ? (i.next = n.next, i.prev = n, n.next.prev = i, n.next = i) : (i.prev = i, i.next = i), i;
}
function li(r) {
  r.next.prev = r.prev, r.prev.next = r.next, r.prevZ && (r.prevZ.nextZ = r.nextZ), r.nextZ && (r.nextZ.prevZ = r.prevZ);
}
function Xr(r, t, e) {
  this.i = r, this.x = t, this.y = e, this.prev = null, this.next = null, this.z = null, this.prevZ = null, this.nextZ = null, this.steiner = !1;
}
function Id(r, t, e, n) {
  let i = 0;
  for (let s = t, a = e - n; s < e; s += n)
    i += (r[a] - r[s]) * (r[s + 1] + r[a + 1]), a = s;
  return i;
}
class $e {
  // calculate area of the contour polygon
  static area(t) {
    const e = t.length;
    let n = 0;
    for (let i = e - 1, s = 0; s < e; i = s++)
      n += t[i].x * t[s].y - t[s].x * t[i].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return $e.area(t) < 0;
  }
  static triangulateShape(t, e) {
    const n = [], i = [], s = [];
    ca(t), la(n, t);
    let a = t.length;
    e.forEach(ca);
    for (let c = 0; c < e.length; c++)
      i.push(a), a += e[c].length, la(n, e[c]);
    const o = _d.triangulate(n, i);
    for (let c = 0; c < o.length; c += 3)
      s.push(o.slice(c, c + 3));
    return s;
  }
}
function ca(r) {
  const t = r.length;
  t > 2 && r[t - 1].equals(r[0]) && r.pop();
}
function la(r, t) {
  for (let e = 0; e < t.length; e++)
    r.push(t[e].x), r.push(t[e].y);
}
class hi extends It {
  constructor(t, e) {
    super(), this.type = "ExtrudeGeometry", this.parameters = {
      shapes: t,
      options: e
    }, t = Array.isArray(t) ? t : [t];
    const n = this, i = [], s = [];
    for (let o = 0, c = t.length; o < c; o++) {
      const l = t[o];
      a(l);
    }
    this.setAttribute("position", new kt(i, 3)), this.setAttribute("uv", new kt(s, 2)), this.computeVertexNormals();
    function a(o) {
      const c = [], l = e.curveSegments !== void 0 ? e.curveSegments : 12, d = e.steps !== void 0 ? e.steps : 1;
      let h = e.depth !== void 0 ? e.depth : 100, u = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0, f = e.bevelThickness !== void 0 ? e.bevelThickness : 6, p = e.bevelSize !== void 0 ? e.bevelSize : f - 2, x = e.bevelOffset !== void 0 ? e.bevelOffset : 0, y = e.bevelSegments !== void 0 ? e.bevelSegments : 3;
      const g = e.extrudePath, m = e.UVGenerator !== void 0 ? e.UVGenerator : Bd;
      e.amount !== void 0 && (console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."), h = e.amount);
      let S, b = !1, w, _, L, F;
      g && (S = g.getSpacedPoints(d), b = !0, u = !1, w = g.computeFrenetFrames(d, !1), _ = new T(), L = new T(), F = new T()), u || (y = 0, f = 0, p = 0, x = 0);
      const I = o.extractPoints(l);
      let z = I.shape;
      const G = I.holes;
      if (!$e.isClockWise(z)) {
        z = z.reverse();
        for (let j = 0, $ = G.length; j < $; j++) {
          const tt = G[j];
          $e.isClockWise(tt) && (G[j] = tt.reverse());
        }
      }
      const A = $e.triangulateShape(z, G), D = z;
      for (let j = 0, $ = G.length; j < $; j++) {
        const tt = G[j];
        z = z.concat(tt);
      }
      function P(j, $, tt) {
        return $ || console.error("THREE.ExtrudeGeometry: vec does not exist"), $.clone().multiplyScalar(tt).add(j);
      }
      const C = z.length, k = A.length;
      function Y(j, $, tt) {
        let ct, et, E;
        const M = j.x - $.x, V = j.y - $.y, W = tt.x - j.x, rt = tt.y - j.y, ot = M * M + V * V, bt = M * rt - V * W;
        if (Math.abs(bt) > Number.EPSILON) {
          const ft = Math.sqrt(ot), R = Math.sqrt(W * W + rt * rt), Z = $.x - V / ft, Q = $.y + M / ft, ut = tt.x - rt / R, q = tt.y + W / R, gt = ((ut - Z) * rt - (q - Q) * W) / (M * rt - V * W);
          ct = Z + M * gt - j.x, et = Q + V * gt - j.y;
          const Dt = ct * ct + et * et;
          if (Dt <= 2)
            return new J(ct, et);
          E = Math.sqrt(Dt / 2);
        } else {
          let ft = !1;
          M > Number.EPSILON ? W > Number.EPSILON && (ft = !0) : M < -Number.EPSILON ? W < -Number.EPSILON && (ft = !0) : Math.sign(V) === Math.sign(rt) && (ft = !0), ft ? (ct = -V, et = M, E = Math.sqrt(ot)) : (ct = M, et = V, E = Math.sqrt(ot / 2));
        }
        return new J(ct / E, et / E);
      }
      const X = [];
      for (let j = 0, $ = D.length, tt = $ - 1, ct = j + 1; j < $; j++, tt++, ct++)
        tt === $ && (tt = 0), ct === $ && (ct = 0), X[j] = Y(D[j], D[tt], D[ct]);
      const it = [];
      let K, lt = X.concat();
      for (let j = 0, $ = G.length; j < $; j++) {
        const tt = G[j];
        K = [];
        for (let ct = 0, et = tt.length, E = et - 1, M = ct + 1; ct < et; ct++, E++, M++)
          E === et && (E = 0), M === et && (M = 0), K[ct] = Y(tt[ct], tt[E], tt[M]);
        it.push(K), lt = lt.concat(K);
      }
      for (let j = 0; j < y; j++) {
        const $ = j / y, tt = f * Math.cos($ * Math.PI / 2), ct = p * Math.sin($ * Math.PI / 2) + x;
        for (let et = 0, E = D.length; et < E; et++) {
          const M = P(D[et], X[et], ct);
          mt(M.x, M.y, -tt);
        }
        for (let et = 0, E = G.length; et < E; et++) {
          const M = G[et];
          K = it[et];
          for (let V = 0, W = M.length; V < W; V++) {
            const rt = P(M[V], K[V], ct);
            mt(rt.x, rt.y, -tt);
          }
        }
      }
      const pt = p + x;
      for (let j = 0; j < C; j++) {
        const $ = u ? P(z[j], lt[j], pt) : z[j];
        b ? (L.copy(w.normals[0]).multiplyScalar($.x), _.copy(w.binormals[0]).multiplyScalar($.y), F.copy(S[0]).add(L).add(_), mt(F.x, F.y, F.z)) : mt($.x, $.y, 0);
      }
      for (let j = 1; j <= d; j++)
        for (let $ = 0; $ < C; $++) {
          const tt = u ? P(z[$], lt[$], pt) : z[$];
          b ? (L.copy(w.normals[j]).multiplyScalar(tt.x), _.copy(w.binormals[j]).multiplyScalar(tt.y), F.copy(S[j]).add(L).add(_), mt(F.x, F.y, F.z)) : mt(tt.x, tt.y, h / d * j);
        }
      for (let j = y - 1; j >= 0; j--) {
        const $ = j / y, tt = f * Math.cos($ * Math.PI / 2), ct = p * Math.sin($ * Math.PI / 2) + x;
        for (let et = 0, E = D.length; et < E; et++) {
          const M = P(D[et], X[et], ct);
          mt(M.x, M.y, h + tt);
        }
        for (let et = 0, E = G.length; et < E; et++) {
          const M = G[et];
          K = it[et];
          for (let V = 0, W = M.length; V < W; V++) {
            const rt = P(M[V], K[V], ct);
            b ? mt(rt.x, rt.y + S[d - 1].y, S[d - 1].x + tt) : mt(rt.x, rt.y, h + tt);
          }
        }
      }
      H(), Tt();
      function H() {
        const j = i.length / 3;
        if (u) {
          let $ = 0, tt = C * $;
          for (let ct = 0; ct < k; ct++) {
            const et = A[ct];
            ht(et[2] + tt, et[1] + tt, et[0] + tt);
          }
          $ = d + y * 2, tt = C * $;
          for (let ct = 0; ct < k; ct++) {
            const et = A[ct];
            ht(et[0] + tt, et[1] + tt, et[2] + tt);
          }
        } else {
          for (let $ = 0; $ < k; $++) {
            const tt = A[$];
            ht(tt[2], tt[1], tt[0]);
          }
          for (let $ = 0; $ < k; $++) {
            const tt = A[$];
            ht(tt[0] + C * d, tt[1] + C * d, tt[2] + C * d);
          }
        }
        n.addGroup(j, i.length / 3 - j, 0);
      }
      function Tt() {
        const j = i.length / 3;
        let $ = 0;
        At(D, $), $ += D.length;
        for (let tt = 0, ct = G.length; tt < ct; tt++) {
          const et = G[tt];
          At(et, $), $ += et.length;
        }
        n.addGroup(j, i.length / 3 - j, 1);
      }
      function At(j, $) {
        let tt = j.length;
        for (; --tt >= 0; ) {
          const ct = tt;
          let et = tt - 1;
          et < 0 && (et = j.length - 1);
          for (let E = 0, M = d + y * 2; E < M; E++) {
            const V = C * E, W = C * (E + 1), rt = $ + ct + V, ot = $ + et + V, bt = $ + et + W, ft = $ + ct + W;
            Et(rt, ot, bt, ft);
          }
        }
      }
      function mt(j, $, tt) {
        c.push(j), c.push($), c.push(tt);
      }
      function ht(j, $, tt) {
        Mt(j), Mt($), Mt(tt);
        const ct = i.length / 3, et = m.generateTopUV(n, i, ct - 3, ct - 2, ct - 1);
        wt(et[0]), wt(et[1]), wt(et[2]);
      }
      function Et(j, $, tt, ct) {
        Mt(j), Mt($), Mt(ct), Mt($), Mt(tt), Mt(ct);
        const et = i.length / 3, E = m.generateSideWallUV(n, i, et - 6, et - 3, et - 2, et - 1);
        wt(E[0]), wt(E[1]), wt(E[3]), wt(E[1]), wt(E[2]), wt(E[3]);
      }
      function Mt(j) {
        i.push(c[j * 3 + 0]), i.push(c[j * 3 + 1]), i.push(c[j * 3 + 2]);
      }
      function wt(j) {
        s.push(j.x), s.push(j.y);
      }
    }
  }
  toJSON() {
    const t = It.prototype.toJSON.call(this), e = this.parameters.shapes, n = this.parameters.options;
    return zd(e, n, t);
  }
}
const Bd = {
  generateTopUV: function(r, t, e, n, i) {
    const s = t[e * 3], a = t[e * 3 + 1], o = t[n * 3], c = t[n * 3 + 1], l = t[i * 3], d = t[i * 3 + 1];
    return [
      new J(s, a),
      new J(o, c),
      new J(l, d)
    ];
  },
  generateSideWallUV: function(r, t, e, n, i, s) {
    const a = t[e * 3], o = t[e * 3 + 1], c = t[e * 3 + 2], l = t[n * 3], d = t[n * 3 + 1], h = t[n * 3 + 2], u = t[i * 3], f = t[i * 3 + 1], p = t[i * 3 + 2], x = t[s * 3], y = t[s * 3 + 1], g = t[s * 3 + 2];
    return Math.abs(o - d) < 0.01 ? [
      new J(a, 1 - c),
      new J(l, 1 - h),
      new J(u, 1 - p),
      new J(x, 1 - g)
    ] : [
      new J(o, 1 - c),
      new J(d, 1 - h),
      new J(f, 1 - p),
      new J(y, 1 - g)
    ];
  }
};
function zd(r, t, e) {
  if (e.shapes = [], Array.isArray(r))
    for (let n = 0, i = r.length; n < i; n++) {
      const s = r[n];
      e.shapes.push(s.uuid);
    }
  else
    e.shapes.push(r.uuid);
  return t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
class Ud extends It {
  constructor(t = 0.5, e = 1, n = 8, i = 1, s = 0, a = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = {
      innerRadius: t,
      outerRadius: e,
      thetaSegments: n,
      phiSegments: i,
      thetaStart: s,
      thetaLength: a
    }, n = Math.max(3, n), i = Math.max(1, i);
    const o = [], c = [], l = [], d = [];
    let h = t;
    const u = (e - t) / i, f = new T(), p = new J();
    for (let x = 0; x <= i; x++) {
      for (let y = 0; y <= n; y++) {
        const g = s + y / n * a;
        f.x = h * Math.cos(g), f.y = h * Math.sin(g), c.push(f.x, f.y, f.z), l.push(0, 0, 1), p.x = (f.x / e + 1) / 2, p.y = (f.y / e + 1) / 2, d.push(p.x, p.y);
      }
      h += u;
    }
    for (let x = 0; x < i; x++) {
      const y = x * (n + 1);
      for (let g = 0; g < n; g++) {
        const m = g + y, S = m, b = m + n + 1, w = m + n + 2, _ = m + 1;
        o.push(S, b, _), o.push(b, w, _);
      }
    }
    this.setIndex(o), this.setAttribute("position", new kt(c, 3)), this.setAttribute("normal", new kt(l, 3)), this.setAttribute("uv", new kt(d, 2));
  }
}
class Gd extends It {
  constructor(t, e = 12) {
    super(), this.type = "ShapeGeometry", this.parameters = {
      shapes: t,
      curveSegments: e
    };
    const n = [], i = [], s = [], a = [];
    let o = 0, c = 0;
    if (Array.isArray(t) === !1)
      l(t);
    else
      for (let d = 0; d < t.length; d++)
        l(t[d]), this.addGroup(o, c, d), o += c, c = 0;
    this.setIndex(n), this.setAttribute("position", new kt(i, 3)), this.setAttribute("normal", new kt(s, 3)), this.setAttribute("uv", new kt(a, 2));
    function l(d) {
      const h = i.length / 3, u = d.extractPoints(e);
      let f = u.shape;
      const p = u.holes;
      $e.isClockWise(f) === !1 && (f = f.reverse());
      for (let y = 0, g = p.length; y < g; y++) {
        const m = p[y];
        $e.isClockWise(m) === !0 && (p[y] = m.reverse());
      }
      const x = $e.triangulateShape(f, p);
      for (let y = 0, g = p.length; y < g; y++) {
        const m = p[y];
        f = f.concat(m);
      }
      for (let y = 0, g = f.length; y < g; y++) {
        const m = f[y];
        i.push(m.x, m.y, 0), s.push(0, 0, 1), a.push(m.x, m.y);
      }
      for (let y = 0, g = x.length; y < g; y++) {
        const m = x[y], S = m[0] + h, b = m[1] + h, w = m[2] + h;
        n.push(S, b, w), c += 3;
      }
    }
  }
  toJSON() {
    const t = It.prototype.toJSON.call(this), e = this.parameters.shapes;
    return Hd(e, t);
  }
}
function Hd(r, t) {
  if (t.shapes = [], Array.isArray(r))
    for (let e = 0, n = r.length; e < n; e++) {
      const i = r[e];
      t.shapes.push(i.uuid);
    }
  else
    t.shapes.push(r.uuid);
  return t;
}
class kd extends It {
  constructor(t = 1, e = 8, n = 6, i = 0, s = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: t,
      widthSegments: e,
      heightSegments: n,
      phiStart: i,
      phiLength: s,
      thetaStart: a,
      thetaLength: o
    }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    const c = Math.min(a + o, Math.PI);
    let l = 0;
    const d = [], h = new T(), u = new T(), f = [], p = [], x = [], y = [];
    for (let g = 0; g <= n; g++) {
      const m = [], S = g / n;
      let b = 0;
      g == 0 && a == 0 ? b = 0.5 / e : g == n && c == Math.PI && (b = -0.5 / e);
      for (let w = 0; w <= e; w++) {
        const _ = w / e;
        h.x = -t * Math.cos(i + _ * s) * Math.sin(a + S * o), h.y = t * Math.cos(a + S * o), h.z = t * Math.sin(i + _ * s) * Math.sin(a + S * o), p.push(h.x, h.y, h.z), u.copy(h).normalize(), x.push(u.x, u.y, u.z), y.push(_ + b, 1 - S), m.push(l++);
      }
      d.push(m);
    }
    for (let g = 0; g < n; g++)
      for (let m = 0; m < e; m++) {
        const S = d[g][m + 1], b = d[g][m], w = d[g + 1][m], _ = d[g + 1][m + 1];
        (g !== 0 || a > 0) && f.push(S, b, _), (g !== n - 1 || c < Math.PI) && f.push(b, w, _);
      }
    this.setIndex(f), this.setAttribute("position", new kt(p, 3)), this.setAttribute("normal", new kt(x, 3)), this.setAttribute("uv", new kt(y, 2));
  }
}
class Od extends Kt {
  constructor(t) {
    super(), this.type = "ShadowMaterial", this.color = new at(0), this.transparent = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this;
  }
}
Od.prototype.isShadowMaterial = !0;
class Vd extends hn {
  constructor(t) {
    super(t), this.type = "RawShaderMaterial";
  }
}
Vd.prototype.isRawShaderMaterial = !0;
class Se extends Kt {
  constructor(t) {
    super(), this.defines = { STANDARD: "" }, this.type = "MeshStandardMaterial", this.color = new at(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new at(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new J(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.flatShading = !1, this.vertexTangents = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapIntensity = t.envMapIntensity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this.morphNormals = t.morphNormals, this.flatShading = t.flatShading, this.vertexTangents = t.vertexTangents, this;
  }
}
Se.prototype.isMeshStandardMaterial = !0;
class Wd extends Se {
  constructor(t) {
    super(), this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.type = "MeshPhysicalMaterial", this.clearcoat = 0, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new J(1, 1), this.clearcoatNormalMap = null, this.reflectivity = 0.5, Object.defineProperty(this, "ior", {
      get: function() {
        return (1 + 0.4 * this.reflectivity) / (1 - 0.4 * this.reflectivity);
      },
      set: function(e) {
        this.reflectivity = pe(2.5 * (e - 1) / (e + 1), 0, 1);
      }
    }), this.sheen = null, this.transmission = 0, this.transmissionMap = null, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.clearcoat = t.clearcoat, this.clearcoatMap = t.clearcoatMap, this.clearcoatRoughness = t.clearcoatRoughness, this.clearcoatRoughnessMap = t.clearcoatRoughnessMap, this.clearcoatNormalMap = t.clearcoatNormalMap, this.clearcoatNormalScale.copy(t.clearcoatNormalScale), this.reflectivity = t.reflectivity, t.sheen ? this.sheen = (this.sheen || new at()).copy(t.sheen) : this.sheen = null, this.transmission = t.transmission, this.transmissionMap = t.transmissionMap, this;
  }
}
Wd.prototype.isMeshPhysicalMaterial = !0;
class qd extends Kt {
  constructor(t) {
    super(), this.type = "MeshPhongMaterial", this.color = new at(16777215), this.specular = new at(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new at(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new J(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.flatShading = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.specular.copy(t.specular), this.shininess = t.shininess, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this.morphNormals = t.morphNormals, this.flatShading = t.flatShading, this;
  }
}
qd.prototype.isMeshPhongMaterial = !0;
class Xd extends Kt {
  constructor(t) {
    super(), this.defines = { TOON: "" }, this.type = "MeshToonMaterial", this.color = new at(16777215), this.map = null, this.gradientMap = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new at(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new J(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.gradientMap = t.gradientMap, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.alphaMap = t.alphaMap, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this.morphNormals = t.morphNormals, this;
  }
}
Xd.prototype.isMeshToonMaterial = !0;
class Yd extends Kt {
  constructor(t) {
    super(), this.type = "MeshNormalMaterial", this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new J(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.flatShading = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this.morphNormals = t.morphNormals, this.flatShading = t.flatShading, this;
  }
}
Yd.prototype.isMeshNormalMaterial = !0;
class jd extends Kt {
  constructor(t) {
    super(), this.type = "MeshLambertMaterial", this.color = new at(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new at(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this.morphNormals = t.morphNormals, this;
  }
}
jd.prototype.isMeshLambertMaterial = !0;
class Zd extends Kt {
  constructor(t) {
    super(), this.defines = { MATCAP: "" }, this.type = "MeshMatcapMaterial", this.color = new at(16777215), this.matcap = null, this.map = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new J(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.flatShading = !1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { MATCAP: "" }, this.color.copy(t.color), this.matcap = t.matcap, this.map = t.map, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.alphaMap = t.alphaMap, this.skinning = t.skinning, this.morphTargets = t.morphTargets, this.morphNormals = t.morphNormals, this.flatShading = t.flatShading, this;
  }
}
Zd.prototype.isMeshMatcapMaterial = !0;
class Jd extends Hn {
  constructor(t) {
    super(), this.type = "LineDashedMaterial", this.scale = 1, this.dashSize = 3, this.gapSize = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.scale = t.scale, this.dashSize = t.dashSize, this.gapSize = t.gapSize, this;
  }
}
Jd.prototype.isLineDashedMaterial = !0;
const Ht = {
  // same as Array.prototype.slice, but also works on typed arrays
  arraySlice: function(r, t, e) {
    return Ht.isTypedArray(r) ? new r.constructor(r.subarray(t, e !== void 0 ? e : r.length)) : r.slice(t, e);
  },
  // converts an array to a specific type
  convertArray: function(r, t, e) {
    return !r || // let 'undefined' and 'null' pass
    !e && r.constructor === t ? r : typeof t.BYTES_PER_ELEMENT == "number" ? new t(r) : Array.prototype.slice.call(r);
  },
  isTypedArray: function(r) {
    return ArrayBuffer.isView(r) && !(r instanceof DataView);
  },
  // returns an array by which times and values can be sorted
  getKeyframeOrder: function(r) {
    function t(i, s) {
      return r[i] - r[s];
    }
    const e = r.length, n = new Array(e);
    for (let i = 0; i !== e; ++i) n[i] = i;
    return n.sort(t), n;
  },
  // uses the array previously returned by 'getKeyframeOrder' to sort data
  sortedArray: function(r, t, e) {
    const n = r.length, i = new r.constructor(n);
    for (let s = 0, a = 0; a !== n; ++s) {
      const o = e[s] * t;
      for (let c = 0; c !== t; ++c)
        i[a++] = r[o + c];
    }
    return i;
  },
  // function for parsing AOS keyframe formats
  flattenJSON: function(r, t, e, n) {
    let i = 1, s = r[0];
    for (; s !== void 0 && s[n] === void 0; )
      s = r[i++];
    if (s === void 0) return;
    let a = s[n];
    if (a !== void 0)
      if (Array.isArray(a))
        do
          a = s[n], a !== void 0 && (t.push(s.time), e.push.apply(e, a)), s = r[i++];
        while (s !== void 0);
      else if (a.toArray !== void 0)
        do
          a = s[n], a !== void 0 && (t.push(s.time), a.toArray(e, e.length)), s = r[i++];
        while (s !== void 0);
      else
        do
          a = s[n], a !== void 0 && (t.push(s.time), e.push(a)), s = r[i++];
        while (s !== void 0);
  },
  subclip: function(r, t, e, n, i = 30) {
    const s = r.clone();
    s.name = t;
    const a = [];
    for (let c = 0; c < s.tracks.length; ++c) {
      const l = s.tracks[c], d = l.getValueSize(), h = [], u = [];
      for (let f = 0; f < l.times.length; ++f) {
        const p = l.times[f] * i;
        if (!(p < e || p >= n)) {
          h.push(l.times[f]);
          for (let x = 0; x < d; ++x)
            u.push(l.values[f * d + x]);
        }
      }
      h.length !== 0 && (l.times = Ht.convertArray(h, l.times.constructor), l.values = Ht.convertArray(u, l.values.constructor), a.push(l));
    }
    s.tracks = a;
    let o = 1 / 0;
    for (let c = 0; c < s.tracks.length; ++c)
      o > s.tracks[c].times[0] && (o = s.tracks[c].times[0]);
    for (let c = 0; c < s.tracks.length; ++c)
      s.tracks[c].shift(-1 * o);
    return s.resetDuration(), s;
  },
  makeClipAdditive: function(r, t = 0, e = r, n = 30) {
    n <= 0 && (n = 30);
    const i = e.tracks.length, s = t / n;
    for (let a = 0; a < i; ++a) {
      const o = e.tracks[a], c = o.ValueTypeName;
      if (c === "bool" || c === "string") continue;
      const l = r.tracks.find(function(g) {
        return g.name === o.name && g.ValueTypeName === c;
      });
      if (l === void 0) continue;
      let d = 0;
      const h = o.getValueSize();
      o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (d = h / 3);
      let u = 0;
      const f = l.getValueSize();
      l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (u = f / 3);
      const p = o.times.length - 1;
      let x;
      if (s <= o.times[0]) {
        const g = d, m = h - d;
        x = Ht.arraySlice(o.values, g, m);
      } else if (s >= o.times[p]) {
        const g = p * h + d, m = g + h - d;
        x = Ht.arraySlice(o.values, g, m);
      } else {
        const g = o.createInterpolant(), m = d, S = h - d;
        g.evaluate(s), x = Ht.arraySlice(g.resultBuffer, m, S);
      }
      c === "quaternion" && new ce().fromArray(x).normalize().conjugate().toArray(x);
      const y = l.times.length;
      for (let g = 0; g < y; ++g) {
        const m = g * f + u;
        if (c === "quaternion")
          ce.multiplyQuaternionsFlat(
            l.values,
            m,
            x,
            0,
            l.values,
            m
          );
        else {
          const S = f - u * 2;
          for (let b = 0; b < S; ++b)
            l.values[m + b] -= x[b];
        }
      }
    }
    return r.blendMode = 2501, r;
  }
};
class Ke {
  constructor(t, e, n, i) {
    this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = i !== void 0 ? i : new e.constructor(n), this.sampleValues = e, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(t) {
    const e = this.parameterPositions;
    let n = this._cachedIndex, i = e[n], s = e[n - 1];
    t: {
      e: {
        let a;
        n: {
          i: if (!(t < i)) {
            for (let o = n + 2; ; ) {
              if (i === void 0) {
                if (t < s) break i;
                return n = e.length, this._cachedIndex = n, this.afterEnd_(n - 1, t, s);
              }
              if (n === o) break;
              if (s = i, i = e[++n], t < i)
                break e;
            }
            a = e.length;
            break n;
          }
          if (!(t >= s)) {
            const o = e[1];
            t < o && (n = 2, s = o);
            for (let c = n - 2; ; ) {
              if (s === void 0)
                return this._cachedIndex = 0, this.beforeStart_(0, t, i);
              if (n === c) break;
              if (i = s, s = e[--n - 1], t >= s)
                break e;
            }
            a = n, n = 0;
            break n;
          }
          break t;
        }
        for (; n < a; ) {
          const o = n + a >>> 1;
          t < e[o] ? a = o : n = o + 1;
        }
        if (i = e[n], s = e[n - 1], s === void 0)
          return this._cachedIndex = 0, this.beforeStart_(0, t, i);
        if (i === void 0)
          return n = e.length, this._cachedIndex = n, this.afterEnd_(n - 1, s, t);
      }
      this._cachedIndex = n, this.intervalChanged_(n, s, i);
    }
    return this.interpolate_(n, s, t, i);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(t) {
    const e = this.resultBuffer, n = this.sampleValues, i = this.valueSize, s = t * i;
    for (let a = 0; a !== i; ++a)
      e[a] = n[s + a];
    return e;
  }
  // Template methods for derived classes:
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}
Ke.prototype.beforeStart_ = Ke.prototype.copySampleValue_;
Ke.prototype.afterEnd_ = Ke.prototype.copySampleValue_;
class $d extends Ke {
  constructor(t, e, n, i) {
    super(t, e, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
      endingStart: 2400,
      endingEnd: 2400
    };
  }
  intervalChanged_(t, e, n) {
    const i = this.parameterPositions;
    let s = t - 2, a = t + 1, o = i[s], c = i[a];
    if (o === void 0)
      switch (this.getSettings_().endingStart) {
        case 2401:
          s = t, o = 2 * e - n;
          break;
        case 2402:
          s = i.length - 2, o = e + i[s] - i[s + 1];
          break;
        default:
          s = t, o = n;
      }
    if (c === void 0)
      switch (this.getSettings_().endingEnd) {
        case 2401:
          a = t, c = 2 * n - e;
          break;
        case 2402:
          a = 1, c = n + i[1] - i[0];
          break;
        default:
          a = t - 1, c = e;
      }
    const l = (n - e) * 0.5, d = this.valueSize;
    this._weightPrev = l / (e - o), this._weightNext = l / (c - n), this._offsetPrev = s * d, this._offsetNext = a * d;
  }
  interpolate_(t, e, n, i) {
    const s = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = t * o, l = c - o, d = this._offsetPrev, h = this._offsetNext, u = this._weightPrev, f = this._weightNext, p = (n - e) / (i - e), x = p * p, y = x * p, g = -u * y + 2 * u * x - u * p, m = (1 + u) * y + (-1.5 - 2 * u) * x + (-0.5 + u) * p + 1, S = (-1 - f) * y + (1.5 + f) * x + 0.5 * p, b = f * y - f * x;
    for (let w = 0; w !== o; ++w)
      s[w] = g * a[d + w] + m * a[l + w] + S * a[c + w] + b * a[h + w];
    return s;
  }
}
class oo extends Ke {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  interpolate_(t, e, n, i) {
    const s = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = t * o, l = c - o, d = (n - e) / (i - e), h = 1 - d;
    for (let u = 0; u !== o; ++u)
      s[u] = a[l + u] * h + a[c + u] * d;
    return s;
  }
}
class Qd extends Ke {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  interpolate_(t) {
    return this.copySampleValue_(t - 1);
  }
}
class Fe {
  constructor(t, e, n, i) {
    if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
    this.name = t, this.times = Ht.convertArray(e, this.TimeBufferType), this.values = Ht.convertArray(n, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
  }
  // Serialization (in static context, because of constructor invocation
  // and automatic invocation of .toJSON):
  static toJSON(t) {
    const e = t.constructor;
    let n;
    if (e.toJSON !== this.toJSON)
      n = e.toJSON(t);
    else {
      n = {
        name: t.name,
        times: Ht.convertArray(t.times, Array),
        values: Ht.convertArray(t.values, Array)
      };
      const i = t.getInterpolation();
      i !== t.DefaultInterpolation && (n.interpolation = i);
    }
    return n.type = t.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new Qd(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodLinear(t) {
    return new oo(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodSmooth(t) {
    return new $d(this.times, this.values, this.getValueSize(), t);
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case 2300:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case 2301:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case 2302:
        e = this.InterpolantFactoryMethodSmooth;
        break;
    }
    if (e === void 0) {
      const n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0)
        if (t !== this.DefaultInterpolation)
          this.setInterpolation(this.DefaultInterpolation);
        else
          throw new Error(n);
      return console.warn("THREE.KeyframeTrack:", n), this;
    }
    return this.createInterpolant = e, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return 2300;
      case this.InterpolantFactoryMethodLinear:
        return 2301;
      case this.InterpolantFactoryMethodSmooth:
        return 2302;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  // move all keyframes either forwards or backwards in time
  shift(t) {
    if (t !== 0) {
      const e = this.times;
      for (let n = 0, i = e.length; n !== i; ++n)
        e[n] += t;
    }
    return this;
  }
  // scale all keyframe times by a factor (useful for frame <-> seconds conversions)
  scale(t) {
    if (t !== 1) {
      const e = this.times;
      for (let n = 0, i = e.length; n !== i; ++n)
        e[n] *= t;
    }
    return this;
  }
  // removes keyframes before and after animation without changing any values within the range [startTime, endTime].
  // IMPORTANT: We do not shift around keys to the start of the track time, because for interpolated keys this will change their values
  trim(t, e) {
    const n = this.times, i = n.length;
    let s = 0, a = i - 1;
    for (; s !== i && n[s] < t; )
      ++s;
    for (; a !== -1 && n[a] > e; )
      --a;
    if (++a, s !== 0 || a !== i) {
      s >= a && (a = Math.max(a, 1), s = a - 1);
      const o = this.getValueSize();
      this.times = Ht.arraySlice(n, s, a), this.values = Ht.arraySlice(this.values, s * o, a * o);
    }
    return this;
  }
  // ensure we do not get a GarbageInGarbageOut situation, make sure tracks are at least minimally viable
  validate() {
    let t = !0;
    const e = this.getValueSize();
    e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = !1);
    const n = this.times, i = this.values, s = n.length;
    s === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = !1);
    let a = null;
    for (let o = 0; o !== s; o++) {
      const c = n[o];
      if (typeof c == "number" && isNaN(c)) {
        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, c), t = !1;
        break;
      }
      if (a !== null && a > c) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, o, c, a), t = !1;
        break;
      }
      a = c;
    }
    if (i !== void 0 && Ht.isTypedArray(i))
      for (let o = 0, c = i.length; o !== c; ++o) {
        const l = i[o];
        if (isNaN(l)) {
          console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, l), t = !1;
          break;
        }
      }
    return t;
  }
  // removes equivalent sequential keys as common in morph target sequences
  // (0,0,0,0,1,1,1,0,0,0,0,0,0,0) --> (0,0,1,1,0,0)
  optimize() {
    const t = Ht.arraySlice(this.times), e = Ht.arraySlice(this.values), n = this.getValueSize(), i = this.getInterpolation() === 2302, s = t.length - 1;
    let a = 1;
    for (let o = 1; o < s; ++o) {
      let c = !1;
      const l = t[o], d = t[o + 1];
      if (l !== d && (o !== 1 || l !== t[0]))
        if (i)
          c = !0;
        else {
          const h = o * n, u = h - n, f = h + n;
          for (let p = 0; p !== n; ++p) {
            const x = e[h + p];
            if (x !== e[u + p] || x !== e[f + p]) {
              c = !0;
              break;
            }
          }
        }
      if (c) {
        if (o !== a) {
          t[a] = t[o];
          const h = o * n, u = a * n;
          for (let f = 0; f !== n; ++f)
            e[u + f] = e[h + f];
        }
        ++a;
      }
    }
    if (s > 0) {
      t[a] = t[s];
      for (let o = s * n, c = a * n, l = 0; l !== n; ++l)
        e[c + l] = e[o + l];
      ++a;
    }
    return a !== t.length ? (this.times = Ht.arraySlice(t, 0, a), this.values = Ht.arraySlice(e, 0, a * n)) : (this.times = t, this.values = e), this;
  }
  clone() {
    const t = Ht.arraySlice(this.times, 0), e = Ht.arraySlice(this.values, 0), n = this.constructor, i = new n(this.name, t, e);
    return i.createInterpolant = this.createInterpolant, i;
  }
}
Fe.prototype.TimeBufferType = Float32Array;
Fe.prototype.ValueBufferType = Float32Array;
Fe.prototype.DefaultInterpolation = 2301;
class kn extends Fe {
}
kn.prototype.ValueTypeName = "bool";
kn.prototype.ValueBufferType = Array;
kn.prototype.DefaultInterpolation = 2300;
kn.prototype.InterpolantFactoryMethodLinear = void 0;
kn.prototype.InterpolantFactoryMethodSmooth = void 0;
class co extends Fe {
}
co.prototype.ValueTypeName = "color";
class Wi extends Fe {
}
Wi.prototype.ValueTypeName = "number";
class Kd extends Ke {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  interpolate_(t, e, n, i) {
    const s = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = (n - e) / (i - e);
    let l = t * o;
    for (let d = l + o; l !== d; l += 4)
      ce.slerpFlat(s, 0, a, l - o, a, l, c);
    return s;
  }
}
class ui extends Fe {
  InterpolantFactoryMethodLinear(t) {
    return new Kd(this.times, this.values, this.getValueSize(), t);
  }
}
ui.prototype.ValueTypeName = "quaternion";
ui.prototype.DefaultInterpolation = 2301;
ui.prototype.InterpolantFactoryMethodSmooth = void 0;
class On extends Fe {
}
On.prototype.ValueTypeName = "string";
On.prototype.ValueBufferType = Array;
On.prototype.DefaultInterpolation = 2300;
On.prototype.InterpolantFactoryMethodLinear = void 0;
On.prototype.InterpolantFactoryMethodSmooth = void 0;
class qi extends Fe {
}
qi.prototype.ValueTypeName = "vector";
class ha {
  constructor(t, e = -1, n, i = 2500) {
    this.name = t, this.tracks = n, this.duration = e, this.blendMode = i, this.uuid = Pe(), this.duration < 0 && this.resetDuration();
  }
  static parse(t) {
    const e = [], n = t.tracks, i = 1 / (t.fps || 1);
    for (let a = 0, o = n.length; a !== o; ++a)
      e.push(ef(n[a]).scale(i));
    const s = new this(t.name, t.duration, e, t.blendMode);
    return s.uuid = t.uuid, s;
  }
  static toJSON(t) {
    const e = [], n = t.tracks, i = {
      name: t.name,
      duration: t.duration,
      tracks: e,
      uuid: t.uuid,
      blendMode: t.blendMode
    };
    for (let s = 0, a = n.length; s !== a; ++s)
      e.push(Fe.toJSON(n[s]));
    return i;
  }
  static CreateFromMorphTargetSequence(t, e, n, i) {
    const s = e.length, a = [];
    for (let o = 0; o < s; o++) {
      let c = [], l = [];
      c.push(
        (o + s - 1) % s,
        o,
        (o + 1) % s
      ), l.push(0, 1, 0);
      const d = Ht.getKeyframeOrder(c);
      c = Ht.sortedArray(c, 1, d), l = Ht.sortedArray(l, 1, d), !i && c[0] === 0 && (c.push(s), l.push(l[0])), a.push(
        new Wi(
          ".morphTargetInfluences[" + e[o].name + "]",
          c,
          l
        ).scale(1 / n)
      );
    }
    return new this(t, -1, a);
  }
  static findByName(t, e) {
    let n = t;
    if (!Array.isArray(t)) {
      const i = t;
      n = i.geometry && i.geometry.animations || i.animations;
    }
    for (let i = 0; i < n.length; i++)
      if (n[i].name === e)
        return n[i];
    return null;
  }
  static CreateClipsFromMorphTargetSequences(t, e, n) {
    const i = {}, s = /^([\w-]*?)([\d]+)$/;
    for (let o = 0, c = t.length; o < c; o++) {
      const l = t[o], d = l.name.match(s);
      if (d && d.length > 1) {
        const h = d[1];
        let u = i[h];
        u || (i[h] = u = []), u.push(l);
      }
    }
    const a = [];
    for (const o in i)
      a.push(this.CreateFromMorphTargetSequence(o, i[o], e, n));
    return a;
  }
  // parse the animation.hierarchy format
  static parseAnimation(t, e) {
    if (!t)
      return console.error("THREE.AnimationClip: No animation in JSONLoader data."), null;
    const n = function(h, u, f, p, x) {
      if (f.length !== 0) {
        const y = [], g = [];
        Ht.flattenJSON(f, y, g, p), y.length !== 0 && x.push(new h(u, y, g));
      }
    }, i = [], s = t.name || "default", a = t.fps || 30, o = t.blendMode;
    let c = t.length || -1;
    const l = t.hierarchy || [];
    for (let h = 0; h < l.length; h++) {
      const u = l[h].keys;
      if (!(!u || u.length === 0))
        if (u[0].morphTargets) {
          const f = {};
          let p;
          for (p = 0; p < u.length; p++)
            if (u[p].morphTargets)
              for (let x = 0; x < u[p].morphTargets.length; x++)
                f[u[p].morphTargets[x]] = -1;
          for (const x in f) {
            const y = [], g = [];
            for (let m = 0; m !== u[p].morphTargets.length; ++m) {
              const S = u[p];
              y.push(S.time), g.push(S.morphTarget === x ? 1 : 0);
            }
            i.push(new Wi(".morphTargetInfluence[" + x + "]", y, g));
          }
          c = f.length * a;
        } else {
          const f = ".bones[" + e[h].name + "]";
          n(
            qi,
            f + ".position",
            u,
            "pos",
            i
          ), n(
            ui,
            f + ".quaternion",
            u,
            "rot",
            i
          ), n(
            qi,
            f + ".scale",
            u,
            "scl",
            i
          );
        }
    }
    return i.length === 0 ? null : new this(s, c, i, o);
  }
  resetDuration() {
    const t = this.tracks;
    let e = 0;
    for (let n = 0, i = t.length; n !== i; ++n) {
      const s = this.tracks[n];
      e = Math.max(e, s.times[s.times.length - 1]);
    }
    return this.duration = e, this;
  }
  trim() {
    for (let t = 0; t < this.tracks.length; t++)
      this.tracks[t].trim(0, this.duration);
    return this;
  }
  validate() {
    let t = !0;
    for (let e = 0; e < this.tracks.length; e++)
      t = t && this.tracks[e].validate();
    return t;
  }
  optimize() {
    for (let t = 0; t < this.tracks.length; t++)
      this.tracks[t].optimize();
    return this;
  }
  clone() {
    const t = [];
    for (let e = 0; e < this.tracks.length; e++)
      t.push(this.tracks[e].clone());
    return new this.constructor(this.name, this.duration, t, this.blendMode);
  }
  toJSON() {
    return this.constructor.toJSON(this);
  }
}
function tf(r) {
  switch (r.toLowerCase()) {
    case "scalar":
    case "double":
    case "float":
    case "number":
    case "integer":
      return Wi;
    case "vector":
    case "vector2":
    case "vector3":
    case "vector4":
      return qi;
    case "color":
      return co;
    case "quaternion":
      return ui;
    case "bool":
    case "boolean":
      return kn;
    case "string":
      return On;
  }
  throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + r);
}
function ef(r) {
  if (r.type === void 0)
    throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  const t = tf(r.type);
  if (r.times === void 0) {
    const e = [], n = [];
    Ht.flattenJSON(r.keys, e, n, "value"), r.times = e, r.values = n;
  }
  return t.parse !== void 0 ? t.parse(r) : new t(r.name, r.times, r.values, r.interpolation);
}
const Fn = {
  enabled: !1,
  files: {},
  add: function(r, t) {
    this.enabled !== !1 && (this.files[r] = t);
  },
  get: function(r) {
    if (this.enabled !== !1)
      return this.files[r];
  },
  remove: function(r) {
    delete this.files[r];
  },
  clear: function() {
    this.files = {};
  }
};
class nf {
  constructor(t, e, n) {
    const i = this;
    let s = !1, a = 0, o = 0, c;
    const l = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.itemStart = function(d) {
      o++, s === !1 && i.onStart !== void 0 && i.onStart(d, a, o), s = !0;
    }, this.itemEnd = function(d) {
      a++, i.onProgress !== void 0 && i.onProgress(d, a, o), a === o && (s = !1, i.onLoad !== void 0 && i.onLoad());
    }, this.itemError = function(d) {
      i.onError !== void 0 && i.onError(d);
    }, this.resolveURL = function(d) {
      return c ? c(d) : d;
    }, this.setURLModifier = function(d) {
      return c = d, this;
    }, this.addHandler = function(d, h) {
      return l.push(d, h), this;
    }, this.removeHandler = function(d) {
      const h = l.indexOf(d);
      return h !== -1 && l.splice(h, 2), this;
    }, this.getHandler = function(d) {
      for (let h = 0, u = l.length; h < u; h += 2) {
        const f = l[h], p = l[h + 1];
        if (f.global && (f.lastIndex = 0), f.test(d))
          return p;
      }
      return null;
    };
  }
}
const rf = new nf();
class tn {
  constructor(t) {
    this.manager = t !== void 0 ? t : rf, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
  }
  load() {
  }
  loadAsync(t, e) {
    const n = this;
    return new Promise(function(i, s) {
      n.load(t, i, e, s);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
}
const we = {};
class sf extends tn {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const s = this, a = Fn.get(t);
    if (a !== void 0)
      return s.manager.itemStart(t), setTimeout(function() {
        e && e(a), s.manager.itemEnd(t);
      }, 0), a;
    if (we[t] !== void 0) {
      we[t].push({
        onLoad: e,
        onProgress: n,
        onError: i
      });
      return;
    }
    const o = /^data:(.*?)(;base64)?,(.*)$/, c = t.match(o);
    let l;
    if (c) {
      const d = c[1], h = !!c[2];
      let u = c[3];
      u = decodeURIComponent(u), h && (u = atob(u));
      try {
        let f;
        const p = (this.responseType || "").toLowerCase();
        switch (p) {
          case "arraybuffer":
          case "blob":
            const x = new Uint8Array(u.length);
            for (let g = 0; g < u.length; g++)
              x[g] = u.charCodeAt(g);
            p === "blob" ? f = new Blob([x.buffer], { type: d }) : f = x.buffer;
            break;
          case "document":
            f = new DOMParser().parseFromString(u, d);
            break;
          case "json":
            f = JSON.parse(u);
            break;
          default:
            f = u;
            break;
        }
        setTimeout(function() {
          e && e(f), s.manager.itemEnd(t);
        }, 0);
      } catch (f) {
        setTimeout(function() {
          i && i(f), s.manager.itemError(t), s.manager.itemEnd(t);
        }, 0);
      }
    } else {
      we[t] = [], we[t].push({
        onLoad: e,
        onProgress: n,
        onError: i
      }), l = new XMLHttpRequest(), l.open("GET", t, !0), l.addEventListener("load", function(d) {
        const h = this.response, u = we[t];
        if (delete we[t], this.status === 200 || this.status === 0) {
          this.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), Fn.add(t, h);
          for (let f = 0, p = u.length; f < p; f++) {
            const x = u[f];
            x.onLoad && x.onLoad(h);
          }
          s.manager.itemEnd(t);
        } else {
          for (let f = 0, p = u.length; f < p; f++) {
            const x = u[f];
            x.onError && x.onError(d);
          }
          s.manager.itemError(t), s.manager.itemEnd(t);
        }
      }, !1), l.addEventListener("progress", function(d) {
        const h = we[t];
        for (let u = 0, f = h.length; u < f; u++) {
          const p = h[u];
          p.onProgress && p.onProgress(d);
        }
      }, !1), l.addEventListener("error", function(d) {
        const h = we[t];
        delete we[t];
        for (let u = 0, f = h.length; u < f; u++) {
          const p = h[u];
          p.onError && p.onError(d);
        }
        s.manager.itemError(t), s.manager.itemEnd(t);
      }, !1), l.addEventListener("abort", function(d) {
        const h = we[t];
        delete we[t];
        for (let u = 0, f = h.length; u < f; u++) {
          const p = h[u];
          p.onError && p.onError(d);
        }
        s.manager.itemError(t), s.manager.itemEnd(t);
      }, !1), this.responseType !== void 0 && (l.responseType = this.responseType), this.withCredentials !== void 0 && (l.withCredentials = this.withCredentials), l.overrideMimeType && l.overrideMimeType(this.mimeType !== void 0 ? this.mimeType : "text/plain");
      for (const d in this.requestHeader)
        l.setRequestHeader(d, this.requestHeader[d]);
      l.send(null);
    }
    return s.manager.itemStart(t), l;
  }
  setResponseType(t) {
    return this.responseType = t, this;
  }
  setMimeType(t) {
    return this.mimeType = t, this;
  }
}
class lo extends tn {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const s = this, a = Fn.get(t);
    if (a !== void 0)
      return s.manager.itemStart(t), setTimeout(function() {
        e && e(a), s.manager.itemEnd(t);
      }, 0), a;
    const o = document.createElementNS("http://www.w3.org/1999/xhtml", "img");
    function c() {
      o.removeEventListener("load", c, !1), o.removeEventListener("error", l, !1), Fn.add(t, this), e && e(this), s.manager.itemEnd(t);
    }
    function l(d) {
      o.removeEventListener("load", c, !1), o.removeEventListener("error", l, !1), i && i(d), s.manager.itemError(t), s.manager.itemEnd(t);
    }
    return o.addEventListener("load", c, !1), o.addEventListener("error", l, !1), t.substr(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), s.manager.itemStart(t), o.src = t, o;
  }
}
class af extends tn {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    const s = new Yi(), a = new lo(this.manager);
    a.setCrossOrigin(this.crossOrigin), a.setPath(this.path);
    let o = 0;
    function c(l) {
      a.load(t[l], function(d) {
        s.images[l] = d, o++, o === 6 && (s.needsUpdate = !0, e && e(s));
      }, void 0, i);
    }
    for (let l = 0; l < t.length; ++l)
      c(l);
    return s;
  }
}
class of extends tn {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    const s = new ne(), a = new lo(this.manager);
    return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(t, function(o) {
      s.image = o;
      const c = t.search(/\.jpe?g($|\?)/i) > 0 || t.search(/^data\:image\/jpeg/) === 0;
      s.format = c ? 1022 : 1023, s.needsUpdate = !0, e !== void 0 && e(s);
    }, n, i), s;
  }
}
class ge {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200;
  }
  // Virtual base class method to overwrite and implement in subclasses
  //	- t [0 .. 1]
  getPoint() {
    return console.warn("THREE.Curve: .getPoint() not implemented."), null;
  }
  // Get point at relative position in curve according to arc length
  // - u [0 .. 1]
  getPointAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  // Get sequence of points using getPoint( t )
  getPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return e;
  }
  // Get sequence of points using getPointAt( u )
  getSpacedPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPointAt(n / t));
    return e;
  }
  // Get total curve arc length
  getLength() {
    const t = this.getLengths();
    return t[t.length - 1];
  }
  // Get list of cumulative segment lengths
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const e = [];
    let n, i = this.getPoint(0), s = 0;
    e.push(0);
    for (let a = 1; a <= t; a++)
      n = this.getPoint(a / t), s += n.distanceTo(i), e.push(s), i = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  // Given u ( 0 .. 1 ), get a t to find p. This gives you points which are equidistant
  getUtoTmapping(t, e) {
    const n = this.getLengths();
    let i = 0;
    const s = n.length;
    let a;
    e ? a = e : a = t * n[s - 1];
    let o = 0, c = s - 1, l;
    for (; o <= c; )
      if (i = Math.floor(o + (c - o) / 2), l = n[i] - a, l < 0)
        o = i + 1;
      else if (l > 0)
        c = i - 1;
      else {
        c = i;
        break;
      }
    if (i = c, n[i] === a)
      return i / (s - 1);
    const d = n[i], u = n[i + 1] - d, f = (a - d) / u;
    return (i + f) / (s - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let i = t - 1e-4, s = t + 1e-4;
    i < 0 && (i = 0), s > 1 && (s = 1);
    const a = this.getPoint(i), o = this.getPoint(s), c = e || (a.isVector2 ? new J() : new T());
    return c.copy(o).sub(a).normalize(), c;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new T(), i = [], s = [], a = [], o = new T(), c = new dt();
    for (let f = 0; f <= t; f++) {
      const p = f / t;
      i[f] = this.getTangentAt(p, new T()), i[f].normalize();
    }
    s[0] = new T(), a[0] = new T();
    let l = Number.MAX_VALUE;
    const d = Math.abs(i[0].x), h = Math.abs(i[0].y), u = Math.abs(i[0].z);
    d <= l && (l = d, n.set(1, 0, 0)), h <= l && (l = h, n.set(0, 1, 0)), u <= l && n.set(0, 0, 1), o.crossVectors(i[0], n).normalize(), s[0].crossVectors(i[0], o), a[0].crossVectors(i[0], s[0]);
    for (let f = 1; f <= t; f++) {
      if (s[f] = s[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(i[f - 1], i[f]), o.length() > Number.EPSILON) {
        o.normalize();
        const p = Math.acos(pe(i[f - 1].dot(i[f]), -1, 1));
        s[f].applyMatrix4(c.makeRotationAxis(o, p));
      }
      a[f].crossVectors(i[f], s[f]);
    }
    if (e === !0) {
      let f = Math.acos(pe(s[0].dot(s[t]), -1, 1));
      f /= t, i[0].dot(o.crossVectors(s[0], s[t])) > 0 && (f = -f);
      for (let p = 1; p <= t; p++)
        s[p].applyMatrix4(c.makeRotationAxis(i[p], f * p)), a[p].crossVectors(i[p], s[p]);
    }
    return {
      tangents: i,
      normals: s,
      binormals: a
    };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.5,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
}
class Qi extends ge {
  constructor(t = 0, e = 0, n = 1, i = 1, s = 0, a = Math.PI * 2, o = !1, c = 0) {
    super(), this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = i, this.aStartAngle = s, this.aEndAngle = a, this.aClockwise = o, this.aRotation = c;
  }
  getPoint(t, e) {
    const n = e || new J(), i = Math.PI * 2;
    let s = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(s) < Number.EPSILON;
    for (; s < 0; ) s += i;
    for (; s > i; ) s -= i;
    s < Number.EPSILON && (a ? s = 0 : s = i), this.aClockwise === !0 && !a && (s === i ? s = -i : s = s - i);
    const o = this.aStartAngle + t * s;
    let c = this.aX + this.xRadius * Math.cos(o), l = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const d = Math.cos(this.aRotation), h = Math.sin(this.aRotation), u = c - this.aX, f = l - this.aY;
      c = u * d - f * h + this.aX, l = u * h + f * d + this.aY;
    }
    return n.set(c, l);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
}
Qi.prototype.isEllipseCurve = !0;
class ho extends Qi {
  constructor(t, e, n, i, s, a) {
    super(t, e, n, n, i, s, a), this.type = "ArcCurve";
  }
}
ho.prototype.isArcCurve = !0;
function rs() {
  let r = 0, t = 0, e = 0, n = 0;
  function i(s, a, o, c) {
    r = s, t = o, e = -3 * s + 3 * a - 2 * o - c, n = 2 * s - 2 * a + o + c;
  }
  return {
    initCatmullRom: function(s, a, o, c, l) {
      i(a, o, l * (o - s), l * (c - a));
    },
    initNonuniformCatmullRom: function(s, a, o, c, l, d, h) {
      let u = (a - s) / l - (o - s) / (l + d) + (o - a) / d, f = (o - a) / d - (c - a) / (d + h) + (c - o) / h;
      u *= d, f *= d, i(a, o, u, f);
    },
    calc: function(s) {
      const a = s * s, o = a * s;
      return r + t * s + e * a + n * o;
    }
  };
}
const Ui = new T(), Dr = new rs(), Fr = new rs(), Nr = new rs();
class uo extends ge {
  constructor(t = [], e = !1, n = "centripetal", i = 0.5) {
    super(), this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = i;
  }
  getPoint(t, e = new T()) {
    const n = e, i = this.points, s = i.length, a = (s - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), c = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / s) + 1) * s : c === 0 && o === s - 1 && (o = s - 2, c = 1);
    let l, d;
    this.closed || o > 0 ? l = i[(o - 1) % s] : (Ui.subVectors(i[0], i[1]).add(i[0]), l = Ui);
    const h = i[o % s], u = i[(o + 1) % s];
    if (this.closed || o + 2 < s ? d = i[(o + 2) % s] : (Ui.subVectors(i[s - 1], i[s - 2]).add(i[s - 1]), d = Ui), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let p = Math.pow(l.distanceToSquared(h), f), x = Math.pow(h.distanceToSquared(u), f), y = Math.pow(u.distanceToSquared(d), f);
      x < 1e-4 && (x = 1), p < 1e-4 && (p = x), y < 1e-4 && (y = x), Dr.initNonuniformCatmullRom(l.x, h.x, u.x, d.x, p, x, y), Fr.initNonuniformCatmullRom(l.y, h.y, u.y, d.y, p, x, y), Nr.initNonuniformCatmullRom(l.z, h.z, u.z, d.z, p, x, y);
    } else this.curveType === "catmullrom" && (Dr.initCatmullRom(l.x, h.x, u.x, d.x, this.tension), Fr.initCatmullRom(l.y, h.y, u.y, d.y, this.tension), Nr.initCatmullRom(l.z, h.z, u.z, d.z, this.tension));
    return n.set(
      Dr.calc(c),
      Fr.calc(c),
      Nr.calc(c)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(i.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const i = this.points[e];
      t.points.push(i.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(new T().fromArray(i));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
uo.prototype.isCatmullRomCurve3 = !0;
function ua(r, t, e, n, i) {
  const s = (n - t) * 0.5, a = (i - e) * 0.5, o = r * r, c = r * o;
  return (2 * e - 2 * n + s + a) * c + (-3 * e + 3 * n - 2 * s - a) * o + s * r + e;
}
function cf(r, t) {
  const e = 1 - r;
  return e * e * t;
}
function lf(r, t) {
  return 2 * (1 - r) * r * t;
}
function hf(r, t) {
  return r * r * t;
}
function ii(r, t, e, n) {
  return cf(r, t) + lf(r, e) + hf(r, n);
}
function uf(r, t) {
  const e = 1 - r;
  return e * e * e * t;
}
function df(r, t) {
  const e = 1 - r;
  return 3 * e * e * r * t;
}
function ff(r, t) {
  return 3 * (1 - r) * r * r * t;
}
function pf(r, t) {
  return r * r * r * t;
}
function ri(r, t, e, n, i) {
  return uf(r, t) + df(r, e) + ff(r, n) + pf(r, i);
}
class ss extends ge {
  constructor(t = new J(), e = new J(), n = new J(), i = new J()) {
    super(), this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new J()) {
    const n = e, i = this.v0, s = this.v1, a = this.v2, o = this.v3;
    return n.set(
      ri(t, i.x, s.x, a.x, o.x),
      ri(t, i.y, s.y, a.y, o.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
ss.prototype.isCubicBezierCurve = !0;
class fo extends ge {
  constructor(t = new T(), e = new T(), n = new T(), i = new T()) {
    super(), this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new T()) {
    const n = e, i = this.v0, s = this.v1, a = this.v2, o = this.v3;
    return n.set(
      ri(t, i.x, s.x, a.x, o.x),
      ri(t, i.y, s.y, a.y, o.y),
      ri(t, i.z, s.z, a.z, o.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
fo.prototype.isCubicBezierCurve3 = !0;
class Ki extends ge {
  constructor(t = new J(), e = new J()) {
    super(), this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new J()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e) {
    const n = e || new J();
    return n.copy(this.v2).sub(this.v1).normalize(), n;
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
Ki.prototype.isLineCurve = !0;
class mf extends ge {
  constructor(t = new T(), e = new T()) {
    super(), this.type = "LineCurve3", this.isLineCurve3 = !0, this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new T()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class as extends ge {
  constructor(t = new J(), e = new J(), n = new J()) {
    super(), this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new J()) {
    const n = e, i = this.v0, s = this.v1, a = this.v2;
    return n.set(
      ii(t, i.x, s.x, a.x),
      ii(t, i.y, s.y, a.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
as.prototype.isQuadraticBezierCurve = !0;
class po extends ge {
  constructor(t = new T(), e = new T(), n = new T()) {
    super(), this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new T()) {
    const n = e, i = this.v0, s = this.v1, a = this.v2;
    return n.set(
      ii(t, i.x, s.x, a.x),
      ii(t, i.y, s.y, a.y),
      ii(t, i.z, s.z, a.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
po.prototype.isQuadraticBezierCurve3 = !0;
class os extends ge {
  constructor(t = []) {
    super(), this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new J()) {
    const n = e, i = this.points, s = (i.length - 1) * t, a = Math.floor(s), o = s - a, c = i[a === 0 ? a : a - 1], l = i[a], d = i[a > i.length - 2 ? i.length - 1 : a + 1], h = i[a > i.length - 3 ? i.length - 1 : a + 2];
    return n.set(
      ua(o, c.x, l.x, d.x, h.x),
      ua(o, c.y, l.y, d.y, h.y)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(i.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const i = this.points[e];
      t.points.push(i.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(new J().fromArray(i));
    }
    return this;
  }
}
os.prototype.isSplineCurve = !0;
var gf = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: ho,
  CatmullRomCurve3: uo,
  CubicBezierCurve: ss,
  CubicBezierCurve3: fo,
  EllipseCurve: Qi,
  LineCurve: Ki,
  LineCurve3: mf,
  QuadraticBezierCurve: as,
  QuadraticBezierCurve3: po,
  SplineCurve: os
});
class xf extends ge {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    const t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    t.equals(e) || this.curves.push(new Ki(e, t));
  }
  // To get accurate point with reference to
  // entire path distance at time t,
  // following has to be done:
  // 1. Length of each sub path have to be known
  // 2. Locate and identify type of curve
  // 3. Get t for the curve
  // 4. Return curve.getPointAt(t')
  getPoint(t) {
    const e = t * this.getLength(), n = this.getCurveLengths();
    let i = 0;
    for (; i < n.length; ) {
      if (n[i] >= e) {
        const s = n[i] - e, a = this.curves[i], o = a.getLength(), c = o === 0 ? 0 : 1 - s / o;
        return a.getPointAt(c);
      }
      i++;
    }
    return null;
  }
  // We cannot use the default THREE.Curve getPoint() with getLength() because in
  // THREE.Curve, getLength() depends on getPoint() but in THREE.CurvePath
  // getPoint() depends on getLength
  getLength() {
    const t = this.getCurveLengths();
    return t[t.length - 1];
  }
  // cacheLengths must be recalculated.
  updateArcLengths() {
    this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
  }
  // Compute lengths and cache them
  // We cannot overwrite getLengths() because UtoT mapping uses it.
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
      return this.cacheLengths;
    const t = [];
    let e = 0;
    for (let n = 0, i = this.curves.length; n < i; n++)
      e += this.curves[n].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    const e = [];
    let n;
    for (let i = 0, s = this.curves; i < s.length; i++) {
      const a = s[i], o = a && a.isEllipseCurve ? t * 2 : a && (a.isLineCurve || a.isLineCurve3) ? 1 : a && a.isSplineCurve ? t * a.points.length : t, c = a.getPoints(o);
      for (let l = 0; l < c.length; l++) {
        const d = c[l];
        n && n.equals(d) || (e.push(d), n = d);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const i = t.curves[e];
      this.curves.push(i.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      const i = this.curves[e];
      t.curves.push(i.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const i = t.curves[e];
      this.curves.push(new gf[i.type]().fromJSON(i));
    }
    return this;
  }
}
class Yr extends xf {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new J(), t && this.setFromPoints(t);
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, n = t.length; e < n; e++)
      this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  lineTo(t, e) {
    const n = new Ki(this.currentPoint.clone(), new J(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, i) {
    const s = new as(
      this.currentPoint.clone(),
      new J(t, e),
      new J(n, i)
    );
    return this.curves.push(s), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(t, e, n, i, s, a) {
    const o = new ss(
      this.currentPoint.clone(),
      new J(t, e),
      new J(n, i),
      new J(s, a)
    );
    return this.curves.push(o), this.currentPoint.set(s, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new os(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, i, s, a) {
    const o = this.currentPoint.x, c = this.currentPoint.y;
    return this.absarc(
      t + o,
      e + c,
      n,
      i,
      s,
      a
    ), this;
  }
  absarc(t, e, n, i, s, a) {
    return this.absellipse(t, e, n, n, i, s, a), this;
  }
  ellipse(t, e, n, i, s, a, o, c) {
    const l = this.currentPoint.x, d = this.currentPoint.y;
    return this.absellipse(t + l, e + d, n, i, s, a, o, c), this;
  }
  absellipse(t, e, n, i, s, a, o, c) {
    const l = new Qi(t, e, n, i, s, a, o, c);
    if (this.curves.length > 0) {
      const h = l.getPoint(0);
      h.equals(this.currentPoint) || this.lineTo(h.x, h.y);
    }
    this.curves.push(l);
    const d = l.getPoint(1);
    return this.currentPoint.copy(d), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
}
class tr extends Yr {
  constructor(t) {
    super(t), this.uuid = Pe(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(t) {
    const e = [];
    for (let n = 0, i = this.holes.length; n < i; n++)
      e[n] = this.holes[n].getPoints(t);
    return e;
  }
  // get points of shape and holes (keypoints based on segments parameter)
  extractPoints(t) {
    return {
      shape: this.getPoints(t),
      holes: this.getPointsHoles(t)
    };
  }
  copy(t) {
    super.copy(t), this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      const i = t.holes[e];
      this.holes.push(i.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.uuid = this.uuid, t.holes = [];
    for (let e = 0, n = this.holes.length; e < n; e++) {
      const i = this.holes[e];
      t.holes.push(i.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      const i = t.holes[e];
      this.holes.push(new Yr().fromJSON(i));
    }
    return this;
  }
}
class De extends Rt {
  constructor(t, e = 1) {
    super(), this.type = "Light", this.color = new at(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), e;
  }
}
De.prototype.isLight = !0;
class yf extends De {
  constructor(t, e, n) {
    super(t, n), this.type = "HemisphereLight", this.position.copy(Rt.DefaultUp), this.updateMatrix(), this.groundColor = new at(e);
  }
  copy(t) {
    return De.prototype.copy.call(this, t), this.groundColor.copy(t.groundColor), this;
  }
}
yf.prototype.isHemisphereLight = !0;
const da = /* @__PURE__ */ new dt(), fa = /* @__PURE__ */ new T(), pa = /* @__PURE__ */ new T();
class cs {
  constructor(t) {
    this.camera = t, this.bias = 0, this.normalBias = 0, this.radius = 1, this.mapSize = new J(512, 512), this.map = null, this.mapPass = null, this.matrix = new dt(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new ji(), this._frameExtents = new J(1, 1), this._viewportCount = 1, this._viewports = [
      new Bt(0, 0, 1, 1)
    ];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    const e = this.camera, n = this.matrix;
    fa.setFromMatrixPosition(t.matrixWorld), e.position.copy(fa), pa.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(pa), e.updateMatrixWorld(), da.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(da), n.set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1
    ), n.multiply(e.projectionMatrix), n.multiply(e.matrixWorldInverse);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = {};
    return this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
  }
}
class mo extends cs {
  constructor() {
    super(new ue(50, 1, 0.5, 500)), this.focus = 1;
  }
  updateMatrices(t) {
    const e = this.camera, n = Or * 2 * t.angle * this.focus, i = this.mapSize.width / this.mapSize.height, s = t.distance || e.far;
    (n !== e.fov || i !== e.aspect || s !== e.far) && (e.fov = n, e.aspect = i, e.far = s, e.updateProjectionMatrix()), super.updateMatrices(t);
  }
  copy(t) {
    return super.copy(t), this.focus = t.focus, this;
  }
}
mo.prototype.isSpotLightShadow = !0;
class _f extends De {
  constructor(t, e, n = 0, i = Math.PI / 3, s = 0, a = 1) {
    super(t, e), this.type = "SpotLight", this.position.copy(Rt.DefaultUp), this.updateMatrix(), this.target = new Rt(), this.distance = n, this.angle = i, this.penumbra = s, this.decay = a, this.shadow = new mo();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(t) {
    this.intensity = t / Math.PI;
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.distance = t.distance, this.angle = t.angle, this.penumbra = t.penumbra, this.decay = t.decay, this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
_f.prototype.isSpotLight = !0;
const ma = /* @__PURE__ */ new dt(), Qn = /* @__PURE__ */ new T(), Ir = /* @__PURE__ */ new T();
class go extends cs {
  constructor() {
    super(new ue(90, 1, 0.5, 500)), this._frameExtents = new J(4, 2), this._viewportCount = 6, this._viewports = [
      // These viewports map a cube-map onto a 2D texture with the
      // following orientation:
      //
      //  xzXZ
      //   y Y
      //
      // X - Positive x direction
      // x - Negative x direction
      // Y - Positive y direction
      // y - Negative y direction
      // Z - Positive z direction
      // z - Negative z direction
      // positive X
      new Bt(2, 1, 1, 1),
      // negative X
      new Bt(0, 1, 1, 1),
      // positive Z
      new Bt(3, 1, 1, 1),
      // negative Z
      new Bt(1, 1, 1, 1),
      // positive Y
      new Bt(3, 0, 1, 1),
      // negative Y
      new Bt(1, 0, 1, 1)
    ], this._cubeDirections = [
      new T(1, 0, 0),
      new T(-1, 0, 0),
      new T(0, 0, 1),
      new T(0, 0, -1),
      new T(0, 1, 0),
      new T(0, -1, 0)
    ], this._cubeUps = [
      new T(0, 1, 0),
      new T(0, 1, 0),
      new T(0, 1, 0),
      new T(0, 1, 0),
      new T(0, 0, 1),
      new T(0, 0, -1)
    ];
  }
  updateMatrices(t, e = 0) {
    const n = this.camera, i = this.matrix, s = t.distance || n.far;
    s !== n.far && (n.far = s, n.updateProjectionMatrix()), Qn.setFromMatrixPosition(t.matrixWorld), n.position.copy(Qn), Ir.copy(n.position), Ir.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Ir), n.updateMatrixWorld(), i.makeTranslation(-Qn.x, -Qn.y, -Qn.z), ma.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(ma);
  }
}
go.prototype.isPointLightShadow = !0;
class vf extends De {
  constructor(t, e, n = 0, i = 1) {
    super(t, e), this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new go();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
}
vf.prototype.isPointLight = !0;
class xo extends Kr {
  constructor(t = -1, e = 1, n = 1, i = -1, s = 0.1, a = 2e3) {
    super(), this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = i, this.near = s, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, i, s, a) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2;
    let s = n - t, a = n + t, o = i + e, c = i - e;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, d = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += l * this.view.offsetX, a = s + l * this.view.width, o -= d * this.view.offsetY, c = o - d * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, a, o, c, this.near, this.far), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
xo.prototype.isOrthographicCamera = !0;
class yo extends cs {
  constructor() {
    super(new xo(-5, 5, 5, -5, 0.5, 500));
  }
}
yo.prototype.isDirectionalLightShadow = !0;
class _o extends De {
  constructor(t, e) {
    super(t, e), this.type = "DirectionalLight", this.position.copy(Rt.DefaultUp), this.updateMatrix(), this.target = new Rt(), this.shadow = new yo();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
_o.prototype.isDirectionalLight = !0;
class vo extends De {
  constructor(t, e) {
    super(t, e), this.type = "AmbientLight";
  }
}
vo.prototype.isAmbientLight = !0;
class Mf extends De {
  constructor(t, e, n = 10, i = 10) {
    super(t, e), this.type = "RectAreaLight", this.width = n, this.height = i;
  }
  copy(t) {
    return super.copy(t), this.width = t.width, this.height = t.height, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.width = this.width, e.object.height = this.height, e;
  }
}
Mf.prototype.isRectAreaLight = !0;
class Mo {
  constructor() {
    this.coefficients = [];
    for (let t = 0; t < 9; t++)
      this.coefficients.push(new T());
  }
  set(t) {
    for (let e = 0; e < 9; e++)
      this.coefficients[e].copy(t[e]);
    return this;
  }
  zero() {
    for (let t = 0; t < 9; t++)
      this.coefficients[t].set(0, 0, 0);
    return this;
  }
  // get the radiance in the direction of the normal
  // target is a Vector3
  getAt(t, e) {
    const n = t.x, i = t.y, s = t.z, a = this.coefficients;
    return e.copy(a[0]).multiplyScalar(0.282095), e.addScaledVector(a[1], 0.488603 * i), e.addScaledVector(a[2], 0.488603 * s), e.addScaledVector(a[3], 0.488603 * n), e.addScaledVector(a[4], 1.092548 * (n * i)), e.addScaledVector(a[5], 1.092548 * (i * s)), e.addScaledVector(a[6], 0.315392 * (3 * s * s - 1)), e.addScaledVector(a[7], 1.092548 * (n * s)), e.addScaledVector(a[8], 0.546274 * (n * n - i * i)), e;
  }
  // get the irradiance (radiance convolved with cosine lobe) in the direction of the normal
  // target is a Vector3
  // https://graphics.stanford.edu/papers/envmap/envmap.pdf
  getIrradianceAt(t, e) {
    const n = t.x, i = t.y, s = t.z, a = this.coefficients;
    return e.copy(a[0]).multiplyScalar(0.886227), e.addScaledVector(a[1], 2 * 0.511664 * i), e.addScaledVector(a[2], 2 * 0.511664 * s), e.addScaledVector(a[3], 2 * 0.511664 * n), e.addScaledVector(a[4], 2 * 0.429043 * n * i), e.addScaledVector(a[5], 2 * 0.429043 * i * s), e.addScaledVector(a[6], 0.743125 * s * s - 0.247708), e.addScaledVector(a[7], 2 * 0.429043 * n * s), e.addScaledVector(a[8], 0.429043 * (n * n - i * i)), e;
  }
  add(t) {
    for (let e = 0; e < 9; e++)
      this.coefficients[e].add(t.coefficients[e]);
    return this;
  }
  addScaledSH(t, e) {
    for (let n = 0; n < 9; n++)
      this.coefficients[n].addScaledVector(t.coefficients[n], e);
    return this;
  }
  scale(t) {
    for (let e = 0; e < 9; e++)
      this.coefficients[e].multiplyScalar(t);
    return this;
  }
  lerp(t, e) {
    for (let n = 0; n < 9; n++)
      this.coefficients[n].lerp(t.coefficients[n], e);
    return this;
  }
  equals(t) {
    for (let e = 0; e < 9; e++)
      if (!this.coefficients[e].equals(t.coefficients[e]))
        return !1;
    return !0;
  }
  copy(t) {
    return this.set(t.coefficients);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  fromArray(t, e = 0) {
    const n = this.coefficients;
    for (let i = 0; i < 9; i++)
      n[i].fromArray(t, e + i * 3);
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.coefficients;
    for (let i = 0; i < 9; i++)
      n[i].toArray(t, e + i * 3);
    return t;
  }
  // evaluate the basis functions
  // shBasis is an Array[ 9 ]
  static getBasisAt(t, e) {
    const n = t.x, i = t.y, s = t.z;
    e[0] = 0.282095, e[1] = 0.488603 * i, e[2] = 0.488603 * s, e[3] = 0.488603 * n, e[4] = 1.092548 * n * i, e[5] = 1.092548 * i * s, e[6] = 0.315392 * (3 * s * s - 1), e[7] = 1.092548 * n * s, e[8] = 0.546274 * (n * n - i * i);
  }
}
Mo.prototype.isSphericalHarmonics3 = !0;
class ls extends De {
  constructor(t = new Mo(), e = 1) {
    super(void 0, e), this.sh = t;
  }
  copy(t) {
    return super.copy(t), this.sh.copy(t.sh), this;
  }
  fromJSON(t) {
    return this.intensity = t.intensity, this.sh.fromArray(t.sh), this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.sh = this.sh.toArray(), e;
  }
}
ls.prototype.isLightProbe = !0;
class wf {
  static decodeText(t) {
    if (typeof TextDecoder < "u")
      return new TextDecoder().decode(t);
    let e = "";
    for (let n = 0, i = t.length; n < i; n++)
      e += String.fromCharCode(t[n]);
    try {
      return decodeURIComponent(escape(e));
    } catch {
      return e;
    }
  }
  static extractUrlBase(t) {
    const e = t.lastIndexOf("/");
    return e === -1 ? "./" : t.substr(0, e + 1);
  }
}
class bf extends It {
  constructor() {
    super(), this.type = "InstancedBufferGeometry", this.instanceCount = 1 / 0;
  }
  copy(t) {
    return super.copy(t), this.instanceCount = t.instanceCount, this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = super.toJSON(this);
    return t.instanceCount = this.instanceCount, t.isInstancedBufferGeometry = !0, t;
  }
}
bf.prototype.isInstancedBufferGeometry = !0;
class Sf extends Qt {
  constructor(t, e, n, i) {
    typeof n == "number" && (i = n, n = !1, console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")), super(t, e, n), this.meshPerAttribute = i || 1;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t;
  }
}
Sf.prototype.isInstancedBufferAttribute = !0;
class Tf extends tn {
  constructor(t) {
    super(t), typeof createImageBitmap > "u" && console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."), typeof fetch > "u" && console.warn("THREE.ImageBitmapLoader: fetch() not supported."), this.options = { premultiplyAlpha: "none" };
  }
  setOptions(t) {
    return this.options = t, this;
  }
  load(t, e, n, i) {
    t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const s = this, a = Fn.get(t);
    if (a !== void 0)
      return s.manager.itemStart(t), setTimeout(function() {
        e && e(a), s.manager.itemEnd(t);
      }, 0), a;
    const o = {};
    o.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include", o.headers = this.requestHeader, fetch(t, o).then(function(c) {
      return c.blob();
    }).then(function(c) {
      return createImageBitmap(c, Object.assign(s.options, { colorSpaceConversion: "none" }));
    }).then(function(c) {
      Fn.add(t, c), e && e(c), s.manager.itemEnd(t);
    }).catch(function(c) {
      i && i(c), s.manager.itemError(t), s.manager.itemEnd(t);
    }), s.manager.itemStart(t);
  }
}
Tf.prototype.isImageBitmapLoader = !0;
let Gi;
const Ef = {
  getContext: function() {
    return Gi === void 0 && (Gi = new (window.AudioContext || window.webkitAudioContext)()), Gi;
  },
  setContext: function(r) {
    Gi = r;
  }
};
class Af extends tn {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    const s = this, a = new sf(this.manager);
    a.setResponseType("arraybuffer"), a.setPath(this.path), a.setRequestHeader(this.requestHeader), a.setWithCredentials(this.withCredentials), a.load(t, function(o) {
      try {
        const c = o.slice(0);
        Ef.getContext().decodeAudioData(c, function(d) {
          e(d);
        });
      } catch (c) {
        i ? i(c) : console.error(c), s.manager.itemError(t);
      }
    }, n, i);
  }
}
class Lf extends ls {
  constructor(t, e, n = 1) {
    super(void 0, n);
    const i = new at().set(t), s = new at().set(e), a = new T(i.r, i.g, i.b), o = new T(s.r, s.g, s.b), c = Math.sqrt(Math.PI), l = c * Math.sqrt(0.75);
    this.sh.coefficients[0].copy(a).add(o).multiplyScalar(c), this.sh.coefficients[1].copy(a).sub(o).multiplyScalar(l);
  }
}
Lf.prototype.isHemisphereLightProbe = !0;
class Rf extends ls {
  constructor(t, e = 1) {
    super(void 0, e);
    const n = new at().set(t);
    this.sh.coefficients[0].set(n.r, n.g, n.b).multiplyScalar(2 * Math.sqrt(Math.PI));
  }
}
Rf.prototype.isAmbientLightProbe = !0;
class Cf extends Rt {
  constructor(t) {
    super(), this.type = "Audio", this.listener = t, this.context = t.context, this.gain = this.context.createGain(), this.gain.connect(t.getInput()), this.autoplay = !1, this.buffer = null, this.detune = 0, this.loop = !1, this.loopStart = 0, this.loopEnd = 0, this.offset = 0, this.duration = void 0, this.playbackRate = 1, this.isPlaying = !1, this.hasPlaybackControl = !0, this.source = null, this.sourceType = "empty", this._startedAt = 0, this._progress = 0, this._connected = !1, this.filters = [];
  }
  getOutput() {
    return this.gain;
  }
  setNodeSource(t) {
    return this.hasPlaybackControl = !1, this.sourceType = "audioNode", this.source = t, this.connect(), this;
  }
  setMediaElementSource(t) {
    return this.hasPlaybackControl = !1, this.sourceType = "mediaNode", this.source = this.context.createMediaElementSource(t), this.connect(), this;
  }
  setMediaStreamSource(t) {
    return this.hasPlaybackControl = !1, this.sourceType = "mediaStreamNode", this.source = this.context.createMediaStreamSource(t), this.connect(), this;
  }
  setBuffer(t) {
    return this.buffer = t, this.sourceType = "buffer", this.autoplay && this.play(), this;
  }
  play(t = 0) {
    if (this.isPlaying === !0) {
      console.warn("THREE.Audio: Audio is already playing.");
      return;
    }
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    this._startedAt = this.context.currentTime + t;
    const e = this.context.createBufferSource();
    return e.buffer = this.buffer, e.loop = this.loop, e.loopStart = this.loopStart, e.loopEnd = this.loopEnd, e.onended = this.onEnded.bind(this), e.start(this._startedAt, this._progress + this.offset, this.duration), this.isPlaying = !0, this.source = e, this.setDetune(this.detune), this.setPlaybackRate(this.playbackRate), this.connect();
  }
  pause() {
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    return this.isPlaying === !0 && (this._progress += Math.max(this.context.currentTime - this._startedAt, 0) * this.playbackRate, this.loop === !0 && (this._progress = this._progress % (this.duration || this.buffer.duration)), this.source.stop(), this.source.onended = null, this.isPlaying = !1), this;
  }
  stop() {
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    return this._progress = 0, this.source.stop(), this.source.onended = null, this.isPlaying = !1, this;
  }
  connect() {
    if (this.filters.length > 0) {
      this.source.connect(this.filters[0]);
      for (let t = 1, e = this.filters.length; t < e; t++)
        this.filters[t - 1].connect(this.filters[t]);
      this.filters[this.filters.length - 1].connect(this.getOutput());
    } else
      this.source.connect(this.getOutput());
    return this._connected = !0, this;
  }
  disconnect() {
    if (this.filters.length > 0) {
      this.source.disconnect(this.filters[0]);
      for (let t = 1, e = this.filters.length; t < e; t++)
        this.filters[t - 1].disconnect(this.filters[t]);
      this.filters[this.filters.length - 1].disconnect(this.getOutput());
    } else
      this.source.disconnect(this.getOutput());
    return this._connected = !1, this;
  }
  getFilters() {
    return this.filters;
  }
  setFilters(t) {
    return t || (t = []), this._connected === !0 ? (this.disconnect(), this.filters = t.slice(), this.connect()) : this.filters = t.slice(), this;
  }
  setDetune(t) {
    if (this.detune = t, this.source.detune !== void 0)
      return this.isPlaying === !0 && this.source.detune.setTargetAtTime(this.detune, this.context.currentTime, 0.01), this;
  }
  getDetune() {
    return this.detune;
  }
  getFilter() {
    return this.getFilters()[0];
  }
  setFilter(t) {
    return this.setFilters(t ? [t] : []);
  }
  setPlaybackRate(t) {
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    return this.playbackRate = t, this.isPlaying === !0 && this.source.playbackRate.setTargetAtTime(this.playbackRate, this.context.currentTime, 0.01), this;
  }
  getPlaybackRate() {
    return this.playbackRate;
  }
  onEnded() {
    this.isPlaying = !1;
  }
  getLoop() {
    return this.hasPlaybackControl === !1 ? (console.warn("THREE.Audio: this Audio has no playback control."), !1) : this.loop;
  }
  setLoop(t) {
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    return this.loop = t, this.isPlaying === !0 && (this.source.loop = this.loop), this;
  }
  setLoopStart(t) {
    return this.loopStart = t, this;
  }
  setLoopEnd(t) {
    return this.loopEnd = t, this;
  }
  getVolume() {
    return this.gain.gain.value;
  }
  setVolume(t) {
    return this.gain.gain.setTargetAtTime(t, this.context.currentTime, 0.01), this;
  }
}
class Pf {
  constructor(t, e, n) {
    this.binding = t, this.valueSize = n;
    let i, s, a;
    switch (e) {
      case "quaternion":
        i = this._slerp, s = this._slerpAdditive, a = this._setAdditiveIdentityQuaternion, this.buffer = new Float64Array(n * 6), this._workIndex = 5;
        break;
      case "string":
      case "bool":
        i = this._select, s = this._select, a = this._setAdditiveIdentityOther, this.buffer = new Array(n * 5);
        break;
      default:
        i = this._lerp, s = this._lerpAdditive, a = this._setAdditiveIdentityNumeric, this.buffer = new Float64Array(n * 5);
    }
    this._mixBufferRegion = i, this._mixBufferRegionAdditive = s, this._setIdentity = a, this._origIndex = 3, this._addIndex = 4, this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, this.useCount = 0, this.referenceCount = 0;
  }
  // accumulate data in the 'incoming' region into 'accu<i>'
  accumulate(t, e) {
    const n = this.buffer, i = this.valueSize, s = t * i + i;
    let a = this.cumulativeWeight;
    if (a === 0) {
      for (let o = 0; o !== i; ++o)
        n[s + o] = n[o];
      a = e;
    } else {
      a += e;
      const o = e / a;
      this._mixBufferRegion(n, s, 0, o, i);
    }
    this.cumulativeWeight = a;
  }
  // accumulate data in the 'incoming' region into 'add'
  accumulateAdditive(t) {
    const e = this.buffer, n = this.valueSize, i = n * this._addIndex;
    this.cumulativeWeightAdditive === 0 && this._setIdentity(), this._mixBufferRegionAdditive(e, i, 0, t, n), this.cumulativeWeightAdditive += t;
  }
  // apply the state of 'accu<i>' to the binding when accus differ
  apply(t) {
    const e = this.valueSize, n = this.buffer, i = t * e + e, s = this.cumulativeWeight, a = this.cumulativeWeightAdditive, o = this.binding;
    if (this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, s < 1) {
      const c = e * this._origIndex;
      this._mixBufferRegion(
        n,
        i,
        c,
        1 - s,
        e
      );
    }
    a > 0 && this._mixBufferRegionAdditive(n, i, this._addIndex * e, 1, e);
    for (let c = e, l = e + e; c !== l; ++c)
      if (n[c] !== n[c + e]) {
        o.setValue(n, i);
        break;
      }
  }
  // remember the state of the bound property and copy it to both accus
  saveOriginalState() {
    const t = this.binding, e = this.buffer, n = this.valueSize, i = n * this._origIndex;
    t.getValue(e, i);
    for (let s = n, a = i; s !== a; ++s)
      e[s] = e[i + s % n];
    this._setIdentity(), this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0;
  }
  // apply the state previously taken via 'saveOriginalState' to the binding
  restoreOriginalState() {
    const t = this.valueSize * 3;
    this.binding.setValue(this.buffer, t);
  }
  _setAdditiveIdentityNumeric() {
    const t = this._addIndex * this.valueSize, e = t + this.valueSize;
    for (let n = t; n < e; n++)
      this.buffer[n] = 0;
  }
  _setAdditiveIdentityQuaternion() {
    this._setAdditiveIdentityNumeric(), this.buffer[this._addIndex * this.valueSize + 3] = 1;
  }
  _setAdditiveIdentityOther() {
    const t = this._origIndex * this.valueSize, e = this._addIndex * this.valueSize;
    for (let n = 0; n < this.valueSize; n++)
      this.buffer[e + n] = this.buffer[t + n];
  }
  // mix functions
  _select(t, e, n, i, s) {
    if (i >= 0.5)
      for (let a = 0; a !== s; ++a)
        t[e + a] = t[n + a];
  }
  _slerp(t, e, n, i) {
    ce.slerpFlat(t, e, t, e, t, n, i);
  }
  _slerpAdditive(t, e, n, i, s) {
    const a = this._workIndex * s;
    ce.multiplyQuaternionsFlat(t, a, t, e, t, n), ce.slerpFlat(t, e, t, e, t, a, i);
  }
  _lerp(t, e, n, i, s) {
    const a = 1 - i;
    for (let o = 0; o !== s; ++o) {
      const c = e + o;
      t[c] = t[c] * a + t[n + o] * i;
    }
  }
  _lerpAdditive(t, e, n, i, s) {
    for (let a = 0; a !== s; ++a) {
      const o = e + a;
      t[o] = t[o] + t[n + a] * i;
    }
  }
}
const hs = "\\[\\]\\.:\\/", Df = new RegExp("[" + hs + "]", "g"), us = "[^" + hs + "]", Ff = "[^" + hs.replace("\\.", "") + "]", Nf = /((?:WC+[\/:])*)/.source.replace("WC", us), If = /(WCOD+)?/.source.replace("WCOD", Ff), Bf = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", us), zf = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", us), Uf = new RegExp(
  "^" + Nf + If + Bf + zf + "$"
), Gf = ["material", "materials", "bones"];
class Hf {
  constructor(t, e, n) {
    const i = n || Nt.parseTrackName(e);
    this._targetGroup = t, this._bindings = t.subscribe_(e, i);
  }
  getValue(t, e) {
    this.bind();
    const n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
    i !== void 0 && i.getValue(t, e);
  }
  setValue(t, e) {
    const n = this._bindings;
    for (let i = this._targetGroup.nCachedObjects_, s = n.length; i !== s; ++i)
      n[i].setValue(t, e);
  }
  bind() {
    const t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e)
      t[e].bind();
  }
  unbind() {
    const t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e)
      t[e].unbind();
  }
}
class Nt {
  constructor(t, e, n) {
    this.path = e, this.parsedPath = n || Nt.parseTrackName(e), this.node = Nt.findNode(t, this.parsedPath.nodeName) || t, this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
  static create(t, e, n) {
    return t && t.isAnimationObjectGroup ? new Nt.Composite(t, e, n) : new Nt(t, e, n);
  }
  /**
   * Replaces spaces with underscores and removes unsupported characters from
   * node names, to ensure compatibility with parseTrackName().
   *
   * @param {string} name Node name to be sanitized.
   * @return {string}
   */
  static sanitizeNodeName(t) {
    return t.replace(/\s/g, "_").replace(Df, "");
  }
  static parseTrackName(t) {
    const e = Uf.exec(t);
    if (!e)
      throw new Error("PropertyBinding: Cannot parse trackName: " + t);
    const n = {
      // directoryName: matches[ 1 ], // (tschw) currently unused
      nodeName: e[2],
      objectName: e[3],
      objectIndex: e[4],
      propertyName: e[5],
      // required
      propertyIndex: e[6]
    }, i = n.nodeName && n.nodeName.lastIndexOf(".");
    if (i !== void 0 && i !== -1) {
      const s = n.nodeName.substring(i + 1);
      Gf.indexOf(s) !== -1 && (n.nodeName = n.nodeName.substring(0, i), n.objectName = s);
    }
    if (n.propertyName === null || n.propertyName.length === 0)
      throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
    return n;
  }
  static findNode(t, e) {
    if (!e || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid)
      return t;
    if (t.skeleton) {
      const n = t.skeleton.getBoneByName(e);
      if (n !== void 0)
        return n;
    }
    if (t.children) {
      const n = function(s) {
        for (let a = 0; a < s.length; a++) {
          const o = s[a];
          if (o.name === e || o.uuid === e)
            return o;
          const c = n(o.children);
          if (c) return c;
        }
        return null;
      }, i = n(t.children);
      if (i)
        return i;
    }
    return null;
  }
  // these are used to "bind" a nonexistent property
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  // Getters
  _getValue_direct(t, e) {
    t[e] = this.node[this.propertyName];
  }
  _getValue_array(t, e) {
    const n = this.resolvedProperty;
    for (let i = 0, s = n.length; i !== s; ++i)
      t[e++] = n[i];
  }
  _getValue_arrayElement(t, e) {
    t[e] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(t, e) {
    this.resolvedProperty.toArray(t, e);
  }
  // Direct
  _setValue_direct(t, e) {
    this.targetObject[this.propertyName] = t[e];
  }
  _setValue_direct_setNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = !0;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  // EntireArray
  _setValue_array(t, e) {
    const n = this.resolvedProperty;
    for (let i = 0, s = n.length; i !== s; ++i)
      n[i] = t[e++];
  }
  _setValue_array_setNeedsUpdate(t, e) {
    const n = this.resolvedProperty;
    for (let i = 0, s = n.length; i !== s; ++i)
      n[i] = t[e++];
    this.targetObject.needsUpdate = !0;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
    const n = this.resolvedProperty;
    for (let i = 0, s = n.length; i !== s; ++i)
      n[i] = t[e++];
    this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  // ArrayElement
  _setValue_arrayElement(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e];
  }
  _setValue_arrayElement_setNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = !0;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  // HasToFromArray
  _setValue_fromArray(t, e) {
    this.resolvedProperty.fromArray(t, e);
  }
  _setValue_fromArray_setNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = !0;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _getValue_unbound(t, e) {
    this.bind(), this.getValue(t, e);
  }
  _setValue_unbound(t, e) {
    this.bind(), this.setValue(t, e);
  }
  // create getter / setter pair for a property in the scene graph
  bind() {
    let t = this.node;
    const e = this.parsedPath, n = e.objectName, i = e.propertyName;
    let s = e.propertyIndex;
    if (t || (t = Nt.findNode(this.rootNode, e.nodeName) || this.rootNode, this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
      console.error("THREE.PropertyBinding: Trying to update node for track: " + this.path + " but it wasn't found.");
      return;
    }
    if (n) {
      let l = e.objectIndex;
      switch (n) {
        case "materials":
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.materials) {
            console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          t = t.material.materials;
          break;
        case "bones":
          if (!t.skeleton) {
            console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          t = t.skeleton.bones;
          for (let d = 0; d < t.length; d++)
            if (t[d].name === l) {
              l = d;
              break;
            }
          break;
        default:
          if (t[n] === void 0) {
            console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          t = t[n];
      }
      if (l !== void 0) {
        if (t[l] === void 0) {
          console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
          return;
        }
        t = t[l];
      }
    }
    const a = t[i];
    if (a === void 0) {
      const l = e.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + l + "." + i + " but it wasn't found.", t);
      return;
    }
    let o = this.Versioning.None;
    this.targetObject = t, t.needsUpdate !== void 0 ? o = this.Versioning.NeedsUpdate : t.matrixWorldNeedsUpdate !== void 0 && (o = this.Versioning.MatrixWorldNeedsUpdate);
    let c = this.BindingType.Direct;
    if (s !== void 0) {
      if (i === "morphTargetInfluences") {
        if (!t.geometry) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (t.geometry.isBufferGeometry) {
          if (!t.geometry.morphAttributes) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
            return;
          }
          t.morphTargetDictionary[s] !== void 0 && (s = t.morphTargetDictionary[s]);
        } else {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.", this);
          return;
        }
      }
      c = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = s;
    } else a.fromArray !== void 0 && a.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (c = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = i;
    this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][o];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
}
Nt.Composite = Hf;
Nt.prototype.BindingType = {
  Direct: 0,
  EntireArray: 1,
  ArrayElement: 2,
  HasFromToArray: 3
};
Nt.prototype.Versioning = {
  None: 0,
  NeedsUpdate: 1,
  MatrixWorldNeedsUpdate: 2
};
Nt.prototype.GetterByBindingType = [
  Nt.prototype._getValue_direct,
  Nt.prototype._getValue_array,
  Nt.prototype._getValue_arrayElement,
  Nt.prototype._getValue_toArray
];
Nt.prototype.SetterByBindingTypeAndVersioning = [
  [
    // Direct
    Nt.prototype._setValue_direct,
    Nt.prototype._setValue_direct_setNeedsUpdate,
    Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate
  ],
  [
    // EntireArray
    Nt.prototype._setValue_array,
    Nt.prototype._setValue_array_setNeedsUpdate,
    Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate
  ],
  [
    // ArrayElement
    Nt.prototype._setValue_arrayElement,
    Nt.prototype._setValue_arrayElement_setNeedsUpdate,
    Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
  ],
  [
    // HasToFromArray
    Nt.prototype._setValue_fromArray,
    Nt.prototype._setValue_fromArray_setNeedsUpdate,
    Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
  ]
];
class kf {
  constructor(t, e, n = null, i = e.blendMode) {
    this._mixer = t, this._clip = e, this._localRoot = n, this.blendMode = i;
    const s = e.tracks, a = s.length, o = new Array(a), c = {
      endingStart: 2400,
      endingEnd: 2400
    };
    for (let l = 0; l !== a; ++l) {
      const d = s[l].createInterpolant(null);
      o[l] = d, d.settings = c;
    }
    this._interpolantSettings = c, this._interpolants = o, this._propertyBindings = new Array(a), this._cacheIndex = null, this._byClipCacheIndex = null, this._timeScaleInterpolant = null, this._weightInterpolant = null, this.loop = 2201, this._loopCount = -1, this._startTime = null, this.time = 0, this.timeScale = 1, this._effectiveTimeScale = 1, this.weight = 1, this._effectiveWeight = 1, this.repetitions = 1 / 0, this.paused = !1, this.enabled = !0, this.clampWhenFinished = !1, this.zeroSlopeAtStart = !0, this.zeroSlopeAtEnd = !0;
  }
  // State & Scheduling
  play() {
    return this._mixer._activateAction(this), this;
  }
  stop() {
    return this._mixer._deactivateAction(this), this.reset();
  }
  reset() {
    return this.paused = !1, this.enabled = !0, this.time = 0, this._loopCount = -1, this._startTime = null, this.stopFading().stopWarping();
  }
  isRunning() {
    return this.enabled && !this.paused && this.timeScale !== 0 && this._startTime === null && this._mixer._isActiveAction(this);
  }
  // return true when play has been called
  isScheduled() {
    return this._mixer._isActiveAction(this);
  }
  startAt(t) {
    return this._startTime = t, this;
  }
  setLoop(t, e) {
    return this.loop = t, this.repetitions = e, this;
  }
  // Weight
  // set the weight stopping any scheduled fading
  // although .enabled = false yields an effective weight of zero, this
  // method does *not* change .enabled, because it would be confusing
  setEffectiveWeight(t) {
    return this.weight = t, this._effectiveWeight = this.enabled ? t : 0, this.stopFading();
  }
  // return the weight considering fading and .enabled
  getEffectiveWeight() {
    return this._effectiveWeight;
  }
  fadeIn(t) {
    return this._scheduleFading(t, 0, 1);
  }
  fadeOut(t) {
    return this._scheduleFading(t, 1, 0);
  }
  crossFadeFrom(t, e, n) {
    if (t.fadeOut(e), this.fadeIn(e), n) {
      const i = this._clip.duration, s = t._clip.duration, a = s / i, o = i / s;
      t.warp(1, a, e), this.warp(o, 1, e);
    }
    return this;
  }
  crossFadeTo(t, e, n) {
    return t.crossFadeFrom(this, e, n);
  }
  stopFading() {
    const t = this._weightInterpolant;
    return t !== null && (this._weightInterpolant = null, this._mixer._takeBackControlInterpolant(t)), this;
  }
  // Time Scale Control
  // set the time scale stopping any scheduled warping
  // although .paused = true yields an effective time scale of zero, this
  // method does *not* change .paused, because it would be confusing
  setEffectiveTimeScale(t) {
    return this.timeScale = t, this._effectiveTimeScale = this.paused ? 0 : t, this.stopWarping();
  }
  // return the time scale considering warping and .paused
  getEffectiveTimeScale() {
    return this._effectiveTimeScale;
  }
  setDuration(t) {
    return this.timeScale = this._clip.duration / t, this.stopWarping();
  }
  syncWith(t) {
    return this.time = t.time, this.timeScale = t.timeScale, this.stopWarping();
  }
  halt(t) {
    return this.warp(this._effectiveTimeScale, 0, t);
  }
  warp(t, e, n) {
    const i = this._mixer, s = i.time, a = this.timeScale;
    let o = this._timeScaleInterpolant;
    o === null && (o = i._lendControlInterpolant(), this._timeScaleInterpolant = o);
    const c = o.parameterPositions, l = o.sampleValues;
    return c[0] = s, c[1] = s + n, l[0] = t / a, l[1] = e / a, this;
  }
  stopWarping() {
    const t = this._timeScaleInterpolant;
    return t !== null && (this._timeScaleInterpolant = null, this._mixer._takeBackControlInterpolant(t)), this;
  }
  // Object Accessors
  getMixer() {
    return this._mixer;
  }
  getClip() {
    return this._clip;
  }
  getRoot() {
    return this._localRoot || this._mixer._root;
  }
  // Interna
  _update(t, e, n, i) {
    if (!this.enabled) {
      this._updateWeight(t);
      return;
    }
    const s = this._startTime;
    if (s !== null) {
      const c = (t - s) * n;
      if (c < 0 || n === 0)
        return;
      this._startTime = null, e = n * c;
    }
    e *= this._updateTimeScale(t);
    const a = this._updateTime(e), o = this._updateWeight(t);
    if (o > 0) {
      const c = this._interpolants, l = this._propertyBindings;
      switch (this.blendMode) {
        case 2501:
          for (let d = 0, h = c.length; d !== h; ++d)
            c[d].evaluate(a), l[d].accumulateAdditive(o);
          break;
        case 2500:
        default:
          for (let d = 0, h = c.length; d !== h; ++d)
            c[d].evaluate(a), l[d].accumulate(i, o);
      }
    }
  }
  _updateWeight(t) {
    let e = 0;
    if (this.enabled) {
      e = this.weight;
      const n = this._weightInterpolant;
      if (n !== null) {
        const i = n.evaluate(t)[0];
        e *= i, t > n.parameterPositions[1] && (this.stopFading(), i === 0 && (this.enabled = !1));
      }
    }
    return this._effectiveWeight = e, e;
  }
  _updateTimeScale(t) {
    let e = 0;
    if (!this.paused) {
      e = this.timeScale;
      const n = this._timeScaleInterpolant;
      if (n !== null) {
        const i = n.evaluate(t)[0];
        e *= i, t > n.parameterPositions[1] && (this.stopWarping(), e === 0 ? this.paused = !0 : this.timeScale = e);
      }
    }
    return this._effectiveTimeScale = e, e;
  }
  _updateTime(t) {
    const e = this._clip.duration, n = this.loop;
    let i = this.time + t, s = this._loopCount;
    const a = n === 2202;
    if (t === 0)
      return s === -1 ? i : a && (s & 1) === 1 ? e - i : i;
    if (n === 2200) {
      s === -1 && (this._loopCount = 0, this._setEndings(!0, !0, !1));
      t: {
        if (i >= e)
          i = e;
        else if (i < 0)
          i = 0;
        else {
          this.time = i;
          break t;
        }
        this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, this.time = i, this._mixer.dispatchEvent({
          type: "finished",
          action: this,
          direction: t < 0 ? -1 : 1
        });
      }
    } else {
      if (s === -1 && (t >= 0 ? (s = 0, this._setEndings(!0, this.repetitions === 0, a)) : this._setEndings(this.repetitions === 0, !0, a)), i >= e || i < 0) {
        const o = Math.floor(i / e);
        i -= e * o, s += Math.abs(o);
        const c = this.repetitions - s;
        if (c <= 0)
          this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, i = t > 0 ? e : 0, this.time = i, this._mixer.dispatchEvent({
            type: "finished",
            action: this,
            direction: t > 0 ? 1 : -1
          });
        else {
          if (c === 1) {
            const l = t < 0;
            this._setEndings(l, !l, a);
          } else
            this._setEndings(!1, !1, a);
          this._loopCount = s, this.time = i, this._mixer.dispatchEvent({
            type: "loop",
            action: this,
            loopDelta: o
          });
        }
      } else
        this.time = i;
      if (a && (s & 1) === 1)
        return e - i;
    }
    return i;
  }
  _setEndings(t, e, n) {
    const i = this._interpolantSettings;
    n ? (i.endingStart = 2401, i.endingEnd = 2401) : (t ? i.endingStart = this.zeroSlopeAtStart ? 2401 : 2400 : i.endingStart = 2402, e ? i.endingEnd = this.zeroSlopeAtEnd ? 2401 : 2400 : i.endingEnd = 2402);
  }
  _scheduleFading(t, e, n) {
    const i = this._mixer, s = i.time;
    let a = this._weightInterpolant;
    a === null && (a = i._lendControlInterpolant(), this._weightInterpolant = a);
    const o = a.parameterPositions, c = a.sampleValues;
    return o[0] = s, c[0] = e, o[1] = s + t, c[1] = n, this;
  }
}
class Of extends un {
  constructor(t) {
    super(), this._root = t, this._initMemoryManager(), this._accuIndex = 0, this.time = 0, this.timeScale = 1;
  }
  _bindAction(t, e) {
    const n = t._localRoot || this._root, i = t._clip.tracks, s = i.length, a = t._propertyBindings, o = t._interpolants, c = n.uuid, l = this._bindingsByRootAndName;
    let d = l[c];
    d === void 0 && (d = {}, l[c] = d);
    for (let h = 0; h !== s; ++h) {
      const u = i[h], f = u.name;
      let p = d[f];
      if (p !== void 0)
        a[h] = p;
      else {
        if (p = a[h], p !== void 0) {
          p._cacheIndex === null && (++p.referenceCount, this._addInactiveBinding(p, c, f));
          continue;
        }
        const x = e && e._propertyBindings[h].binding.parsedPath;
        p = new Pf(
          Nt.create(n, f, x),
          u.ValueTypeName,
          u.getValueSize()
        ), ++p.referenceCount, this._addInactiveBinding(p, c, f), a[h] = p;
      }
      o[h].resultBuffer = p.buffer;
    }
  }
  _activateAction(t) {
    if (!this._isActiveAction(t)) {
      if (t._cacheIndex === null) {
        const n = (t._localRoot || this._root).uuid, i = t._clip.uuid, s = this._actionsByClip[i];
        this._bindAction(
          t,
          s && s.knownActions[0]
        ), this._addInactiveAction(t, i, n);
      }
      const e = t._propertyBindings;
      for (let n = 0, i = e.length; n !== i; ++n) {
        const s = e[n];
        s.useCount++ === 0 && (this._lendBinding(s), s.saveOriginalState());
      }
      this._lendAction(t);
    }
  }
  _deactivateAction(t) {
    if (this._isActiveAction(t)) {
      const e = t._propertyBindings;
      for (let n = 0, i = e.length; n !== i; ++n) {
        const s = e[n];
        --s.useCount === 0 && (s.restoreOriginalState(), this._takeBackBinding(s));
      }
      this._takeBackAction(t);
    }
  }
  // Memory manager
  _initMemoryManager() {
    this._actions = [], this._nActiveActions = 0, this._actionsByClip = {}, this._bindings = [], this._nActiveBindings = 0, this._bindingsByRootAndName = {}, this._controlInterpolants = [], this._nActiveControlInterpolants = 0;
    const t = this;
    this.stats = {
      actions: {
        get total() {
          return t._actions.length;
        },
        get inUse() {
          return t._nActiveActions;
        }
      },
      bindings: {
        get total() {
          return t._bindings.length;
        },
        get inUse() {
          return t._nActiveBindings;
        }
      },
      controlInterpolants: {
        get total() {
          return t._controlInterpolants.length;
        },
        get inUse() {
          return t._nActiveControlInterpolants;
        }
      }
    };
  }
  // Memory management for AnimationAction objects
  _isActiveAction(t) {
    const e = t._cacheIndex;
    return e !== null && e < this._nActiveActions;
  }
  _addInactiveAction(t, e, n) {
    const i = this._actions, s = this._actionsByClip;
    let a = s[e];
    if (a === void 0)
      a = {
        knownActions: [t],
        actionByRoot: {}
      }, t._byClipCacheIndex = 0, s[e] = a;
    else {
      const o = a.knownActions;
      t._byClipCacheIndex = o.length, o.push(t);
    }
    t._cacheIndex = i.length, i.push(t), a.actionByRoot[n] = t;
  }
  _removeInactiveAction(t) {
    const e = this._actions, n = e[e.length - 1], i = t._cacheIndex;
    n._cacheIndex = i, e[i] = n, e.pop(), t._cacheIndex = null;
    const s = t._clip.uuid, a = this._actionsByClip, o = a[s], c = o.knownActions, l = c[c.length - 1], d = t._byClipCacheIndex;
    l._byClipCacheIndex = d, c[d] = l, c.pop(), t._byClipCacheIndex = null;
    const h = o.actionByRoot, u = (t._localRoot || this._root).uuid;
    delete h[u], c.length === 0 && delete a[s], this._removeInactiveBindingsForAction(t);
  }
  _removeInactiveBindingsForAction(t) {
    const e = t._propertyBindings;
    for (let n = 0, i = e.length; n !== i; ++n) {
      const s = e[n];
      --s.referenceCount === 0 && this._removeInactiveBinding(s);
    }
  }
  _lendAction(t) {
    const e = this._actions, n = t._cacheIndex, i = this._nActiveActions++, s = e[i];
    t._cacheIndex = i, e[i] = t, s._cacheIndex = n, e[n] = s;
  }
  _takeBackAction(t) {
    const e = this._actions, n = t._cacheIndex, i = --this._nActiveActions, s = e[i];
    t._cacheIndex = i, e[i] = t, s._cacheIndex = n, e[n] = s;
  }
  // Memory management for PropertyMixer objects
  _addInactiveBinding(t, e, n) {
    const i = this._bindingsByRootAndName, s = this._bindings;
    let a = i[e];
    a === void 0 && (a = {}, i[e] = a), a[n] = t, t._cacheIndex = s.length, s.push(t);
  }
  _removeInactiveBinding(t) {
    const e = this._bindings, n = t.binding, i = n.rootNode.uuid, s = n.path, a = this._bindingsByRootAndName, o = a[i], c = e[e.length - 1], l = t._cacheIndex;
    c._cacheIndex = l, e[l] = c, e.pop(), delete o[s], Object.keys(o).length === 0 && delete a[i];
  }
  _lendBinding(t) {
    const e = this._bindings, n = t._cacheIndex, i = this._nActiveBindings++, s = e[i];
    t._cacheIndex = i, e[i] = t, s._cacheIndex = n, e[n] = s;
  }
  _takeBackBinding(t) {
    const e = this._bindings, n = t._cacheIndex, i = --this._nActiveBindings, s = e[i];
    t._cacheIndex = i, e[i] = t, s._cacheIndex = n, e[n] = s;
  }
  // Memory management of Interpolants for weight and time scale
  _lendControlInterpolant() {
    const t = this._controlInterpolants, e = this._nActiveControlInterpolants++;
    let n = t[e];
    return n === void 0 && (n = new oo(
      new Float32Array(2),
      new Float32Array(2),
      1,
      this._controlInterpolantsResultBuffer
    ), n.__cacheIndex = e, t[e] = n), n;
  }
  _takeBackControlInterpolant(t) {
    const e = this._controlInterpolants, n = t.__cacheIndex, i = --this._nActiveControlInterpolants, s = e[i];
    t.__cacheIndex = i, e[i] = t, s.__cacheIndex = n, e[n] = s;
  }
  // return an action for a clip optionally using a custom root target
  // object (this method allocates a lot of dynamic memory in case a
  // previously unknown clip/root combination is specified)
  clipAction(t, e, n) {
    const i = e || this._root, s = i.uuid;
    let a = typeof t == "string" ? ha.findByName(i, t) : t;
    const o = a !== null ? a.uuid : t, c = this._actionsByClip[o];
    let l = null;
    if (n === void 0 && (a !== null ? n = a.blendMode : n = 2500), c !== void 0) {
      const h = c.actionByRoot[s];
      if (h !== void 0 && h.blendMode === n)
        return h;
      l = c.knownActions[0], a === null && (a = l._clip);
    }
    if (a === null) return null;
    const d = new kf(this, a, e, n);
    return this._bindAction(d, l), this._addInactiveAction(d, o, s), d;
  }
  // get an existing action
  existingAction(t, e) {
    const n = e || this._root, i = n.uuid, s = typeof t == "string" ? ha.findByName(n, t) : t, a = s ? s.uuid : t, o = this._actionsByClip[a];
    return o !== void 0 && o.actionByRoot[i] || null;
  }
  // deactivates all previously scheduled actions
  stopAllAction() {
    const t = this._actions, e = this._nActiveActions;
    for (let n = e - 1; n >= 0; --n)
      t[n].stop();
    return this;
  }
  // advance the time and update apply the animation
  update(t) {
    t *= this.timeScale;
    const e = this._actions, n = this._nActiveActions, i = this.time += t, s = Math.sign(t), a = this._accuIndex ^= 1;
    for (let l = 0; l !== n; ++l)
      e[l]._update(i, t, s, a);
    const o = this._bindings, c = this._nActiveBindings;
    for (let l = 0; l !== c; ++l)
      o[l].apply(a);
    return this;
  }
  // Allows you to seek to a specific time in an animation.
  setTime(t) {
    this.time = 0;
    for (let e = 0; e < this._actions.length; e++)
      this._actions[e].time = 0;
    return this.update(t);
  }
  // return this mixer's root target object
  getRoot() {
    return this._root;
  }
  // free all resources specific to a particular clip
  uncacheClip(t) {
    const e = this._actions, n = t.uuid, i = this._actionsByClip, s = i[n];
    if (s !== void 0) {
      const a = s.knownActions;
      for (let o = 0, c = a.length; o !== c; ++o) {
        const l = a[o];
        this._deactivateAction(l);
        const d = l._cacheIndex, h = e[e.length - 1];
        l._cacheIndex = null, l._byClipCacheIndex = null, h._cacheIndex = d, e[d] = h, e.pop(), this._removeInactiveBindingsForAction(l);
      }
      delete i[n];
    }
  }
  // free all resources specific to a particular root target object
  uncacheRoot(t) {
    const e = t.uuid, n = this._actionsByClip;
    for (const a in n) {
      const o = n[a].actionByRoot, c = o[e];
      c !== void 0 && (this._deactivateAction(c), this._removeInactiveAction(c));
    }
    const i = this._bindingsByRootAndName, s = i[e];
    if (s !== void 0)
      for (const a in s) {
        const o = s[a];
        o.restoreOriginalState(), this._removeInactiveBinding(o);
      }
  }
  // remove a targeted clip from the cache
  uncacheAction(t, e) {
    const n = this.existingAction(t, e);
    n !== null && (this._deactivateAction(n), this._removeInactiveAction(n));
  }
}
Of.prototype._controlInterpolantsResultBuffer = new Float32Array(1);
class Vf extends dn {
  constructor(t, e, n = 1) {
    super(t, e), this.meshPerAttribute = n || 1;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  clone(t) {
    const e = super.clone(t);
    return e.meshPerAttribute = this.meshPerAttribute, e;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.isInstancedInterleavedBuffer = !0, e.meshPerAttribute = this.meshPerAttribute, e;
  }
}
Vf.prototype.isInstancedInterleavedBuffer = !0;
class Wf extends Rt {
  constructor(t) {
    super(), this.material = t, this.render = function() {
    }, this.hasPositions = !1, this.hasNormals = !1, this.hasColors = !1, this.hasUvs = !1, this.positionArray = null, this.normalArray = null, this.colorArray = null, this.uvArray = null, this.count = 0;
  }
}
Wf.prototype.isImmediateRenderObject = !0;
const Ze = /* @__PURE__ */ new T(), Hi = /* @__PURE__ */ new dt(), Br = /* @__PURE__ */ new dt();
class qf extends is {
  constructor(t) {
    const e = wo(t), n = new It(), i = [], s = [], a = new at(0, 0, 1), o = new at(0, 1, 0);
    for (let l = 0; l < e.length; l++) {
      const d = e[l];
      d.parent && d.parent.isBone && (i.push(0, 0, 0), i.push(0, 0, 0), s.push(a.r, a.g, a.b), s.push(o.r, o.g, o.b));
    }
    n.setAttribute("position", new kt(i, 3)), n.setAttribute("color", new kt(s, 3));
    const c = new Hn({ vertexColors: !0, depthTest: !1, depthWrite: !1, toneMapped: !1, transparent: !0 });
    super(n, c), this.type = "SkeletonHelper", this.isSkeletonHelper = !0, this.root = t, this.bones = e, this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1;
  }
  updateMatrixWorld(t) {
    const e = this.bones, n = this.geometry, i = n.getAttribute("position");
    Br.copy(this.root.matrixWorld).invert();
    for (let s = 0, a = 0; s < e.length; s++) {
      const o = e[s];
      o.parent && o.parent.isBone && (Hi.multiplyMatrices(Br, o.matrixWorld), Ze.setFromMatrixPosition(Hi), i.setXYZ(a, Ze.x, Ze.y, Ze.z), Hi.multiplyMatrices(Br, o.parent.matrixWorld), Ze.setFromMatrixPosition(Hi), i.setXYZ(a + 1, Ze.x, Ze.y, Ze.z), a += 2);
    }
    n.getAttribute("position").needsUpdate = !0, super.updateMatrixWorld(t);
  }
}
function wo(r) {
  const t = [];
  r && r.isBone && t.push(r);
  for (let e = 0; e < r.children.length; e++)
    t.push.apply(t, wo(r.children[e]));
  return t;
}
class Xf extends is {
  constructor(t = 10, e = 10, n = 4473924, i = 8947848) {
    n = new at(n), i = new at(i);
    const s = e / 2, a = t / e, o = t / 2, c = [], l = [];
    for (let u = 0, f = 0, p = -o; u <= e; u++, p += a) {
      c.push(-o, 0, p, o, 0, p), c.push(p, 0, -o, p, 0, o);
      const x = u === s ? n : i;
      x.toArray(l, f), f += 3, x.toArray(l, f), f += 3, x.toArray(l, f), f += 3, x.toArray(l, f), f += 3;
    }
    const d = new It();
    d.setAttribute("position", new kt(c, 3)), d.setAttribute("color", new kt(l, 3));
    const h = new Hn({ vertexColors: !0, toneMapped: !1 });
    super(d, h), this.type = "GridHelper";
  }
}
const Yf = new Float32Array(1);
new Int32Array(Yf.buffer);
const jf = new Qr({
  side: 1,
  depthWrite: !1,
  depthTest: !1
});
new $t(new ke(), jf);
ge.create = function(r, t) {
  return console.log("THREE.Curve.create() has been deprecated"), r.prototype = Object.create(ge.prototype), r.prototype.constructor = r, r.prototype.getPoint = t, r;
};
Yr.prototype.fromPoints = function(r) {
  return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."), this.setFromPoints(r);
};
Xf.prototype.setColors = function() {
  console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.");
};
qf.prototype.update = function() {
  console.error("THREE.SkeletonHelper: update() no longer needs to be called.");
};
tn.prototype.extractUrlBase = function(r) {
  return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."), wf.extractUrlBase(r);
};
tn.Handlers = {
  add: function() {
    console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.");
  },
  get: function() {
    console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.");
  }
};
xe.prototype.center = function(r) {
  return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."), this.getCenter(r);
};
xe.prototype.empty = function() {
  return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."), this.isEmpty();
};
xe.prototype.isIntersectionBox = function(r) {
  return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."), this.intersectsBox(r);
};
xe.prototype.isIntersectionSphere = function(r) {
  return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."), this.intersectsSphere(r);
};
xe.prototype.size = function(r) {
  return console.warn("THREE.Box3: .size() has been renamed to .getSize()."), this.getSize(r);
};
Bn.prototype.empty = function() {
  return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."), this.isEmpty();
};
ji.prototype.setFromMatrix = function(r) {
  return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."), this.setFromProjectionMatrix(r);
};
ee.prototype.flattenToArrayOffset = function(r, t) {
  return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."), this.toArray(r, t);
};
ee.prototype.multiplyVector3 = function(r) {
  return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."), r.applyMatrix3(this);
};
ee.prototype.multiplyVector3Array = function() {
  console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.");
};
ee.prototype.applyToBufferAttribute = function(r) {
  return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."), r.applyMatrix3(this);
};
ee.prototype.applyToVector3Array = function() {
  console.error("THREE.Matrix3: .applyToVector3Array() has been removed.");
};
ee.prototype.getInverse = function(r) {
  return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."), this.copy(r).invert();
};
dt.prototype.extractPosition = function(r) {
  return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."), this.copyPosition(r);
};
dt.prototype.flattenToArrayOffset = function(r, t) {
  return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."), this.toArray(r, t);
};
dt.prototype.getPosition = function() {
  return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."), new T().setFromMatrixColumn(this, 3);
};
dt.prototype.setRotationFromQuaternion = function(r) {
  return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."), this.makeRotationFromQuaternion(r);
};
dt.prototype.multiplyToArray = function() {
  console.warn("THREE.Matrix4: .multiplyToArray() has been removed.");
};
dt.prototype.multiplyVector3 = function(r) {
  return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."), r.applyMatrix4(this);
};
dt.prototype.multiplyVector4 = function(r) {
  return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."), r.applyMatrix4(this);
};
dt.prototype.multiplyVector3Array = function() {
  console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.");
};
dt.prototype.rotateAxis = function(r) {
  console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."), r.transformDirection(this);
};
dt.prototype.crossVector = function(r) {
  return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."), r.applyMatrix4(this);
};
dt.prototype.translate = function() {
  console.error("THREE.Matrix4: .translate() has been removed.");
};
dt.prototype.rotateX = function() {
  console.error("THREE.Matrix4: .rotateX() has been removed.");
};
dt.prototype.rotateY = function() {
  console.error("THREE.Matrix4: .rotateY() has been removed.");
};
dt.prototype.rotateZ = function() {
  console.error("THREE.Matrix4: .rotateZ() has been removed.");
};
dt.prototype.rotateByAxis = function() {
  console.error("THREE.Matrix4: .rotateByAxis() has been removed.");
};
dt.prototype.applyToBufferAttribute = function(r) {
  return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."), r.applyMatrix4(this);
};
dt.prototype.applyToVector3Array = function() {
  console.error("THREE.Matrix4: .applyToVector3Array() has been removed.");
};
dt.prototype.makeFrustum = function(r, t, e, n, i, s) {
  return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."), this.makePerspective(r, t, n, e, i, s);
};
dt.prototype.getInverse = function(r) {
  return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."), this.copy(r).invert();
};
Re.prototype.isIntersectionLine = function(r) {
  return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."), this.intersectsLine(r);
};
ce.prototype.multiplyVector3 = function(r) {
  return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."), r.applyQuaternion(this);
};
ce.prototype.inverse = function() {
  return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."), this.invert();
};
zn.prototype.isIntersectionBox = function(r) {
  return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."), this.intersectsBox(r);
};
zn.prototype.isIntersectionPlane = function(r) {
  return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."), this.intersectsPlane(r);
};
zn.prototype.isIntersectionSphere = function(r) {
  return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."), this.intersectsSphere(r);
};
Zt.prototype.area = function() {
  return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."), this.getArea();
};
Zt.prototype.barycoordFromPoint = function(r, t) {
  return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."), this.getBarycoord(r, t);
};
Zt.prototype.midpoint = function(r) {
  return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."), this.getMidpoint(r);
};
Zt.prototypenormal = function(r) {
  return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."), this.getNormal(r);
};
Zt.prototype.plane = function(r) {
  return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."), this.getPlane(r);
};
Zt.barycoordFromPoint = function(r, t, e, n, i) {
  return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."), Zt.getBarycoord(r, t, e, n, i);
};
Zt.normal = function(r, t, e, n) {
  return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."), Zt.getNormal(r, t, e, n);
};
tr.prototype.extractAllPoints = function(r) {
  return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."), this.extractPoints(r);
};
tr.prototype.extrude = function(r) {
  return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."), new hi(this, r);
};
tr.prototype.makeGeometry = function(r) {
  return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."), new Gd(this, r);
};
J.prototype.fromAttribute = function(r, t, e) {
  return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."), this.fromBufferAttribute(r, t, e);
};
J.prototype.distanceToManhattan = function(r) {
  return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."), this.manhattanDistanceTo(r);
};
J.prototype.lengthManhattan = function() {
  return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."), this.manhattanLength();
};
T.prototype.setEulerFromRotationMatrix = function() {
  console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.");
};
T.prototype.setEulerFromQuaternion = function() {
  console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.");
};
T.prototype.getPositionFromMatrix = function(r) {
  return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."), this.setFromMatrixPosition(r);
};
T.prototype.getScaleFromMatrix = function(r) {
  return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."), this.setFromMatrixScale(r);
};
T.prototype.getColumnFromMatrix = function(r, t) {
  return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."), this.setFromMatrixColumn(t, r);
};
T.prototype.applyProjection = function(r) {
  return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."), this.applyMatrix4(r);
};
T.prototype.fromAttribute = function(r, t, e) {
  return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."), this.fromBufferAttribute(r, t, e);
};
T.prototype.distanceToManhattan = function(r) {
  return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."), this.manhattanDistanceTo(r);
};
T.prototype.lengthManhattan = function() {
  return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."), this.manhattanLength();
};
Bt.prototype.fromAttribute = function(r, t, e) {
  return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."), this.fromBufferAttribute(r, t, e);
};
Bt.prototype.lengthManhattan = function() {
  return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."), this.manhattanLength();
};
Rt.prototype.getChildByName = function(r) {
  return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."), this.getObjectByName(r);
};
Rt.prototype.renderDepth = function() {
  console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.");
};
Rt.prototype.translate = function(r, t) {
  return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."), this.translateOnAxis(t, r);
};
Rt.prototype.getWorldRotation = function() {
  console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.");
};
Rt.prototype.applyMatrix = function(r) {
  return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."), this.applyMatrix4(r);
};
Object.defineProperties(Rt.prototype, {
  eulerOrder: {
    get: function() {
      return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."), this.rotation.order;
    },
    set: function(r) {
      console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."), this.rotation.order = r;
    }
  },
  useQuaternion: {
    get: function() {
      console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.");
    },
    set: function() {
      console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.");
    }
  }
});
$t.prototype.setDrawMode = function() {
  console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.");
};
Object.defineProperties($t.prototype, {
  drawMode: {
    get: function() {
      return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."), 0;
    },
    set: function() {
      console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.");
    }
  }
});
eo.prototype.initBones = function() {
  console.error("THREE.SkinnedMesh: initBones() has been removed.");
};
ue.prototype.setLens = function(r, t) {
  console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."), t !== void 0 && (this.filmGauge = t), this.setFocalLength(r);
};
Object.defineProperties(De.prototype, {
  onlyShadow: {
    set: function() {
      console.warn("THREE.Light: .onlyShadow has been removed.");
    }
  },
  shadowCameraFov: {
    set: function(r) {
      console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."), this.shadow.camera.fov = r;
    }
  },
  shadowCameraLeft: {
    set: function(r) {
      console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."), this.shadow.camera.left = r;
    }
  },
  shadowCameraRight: {
    set: function(r) {
      console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."), this.shadow.camera.right = r;
    }
  },
  shadowCameraTop: {
    set: function(r) {
      console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."), this.shadow.camera.top = r;
    }
  },
  shadowCameraBottom: {
    set: function(r) {
      console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."), this.shadow.camera.bottom = r;
    }
  },
  shadowCameraNear: {
    set: function(r) {
      console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."), this.shadow.camera.near = r;
    }
  },
  shadowCameraFar: {
    set: function(r) {
      console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."), this.shadow.camera.far = r;
    }
  },
  shadowCameraVisible: {
    set: function() {
      console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.");
    }
  },
  shadowBias: {
    set: function(r) {
      console.warn("THREE.Light: .shadowBias is now .shadow.bias."), this.shadow.bias = r;
    }
  },
  shadowDarkness: {
    set: function() {
      console.warn("THREE.Light: .shadowDarkness has been removed.");
    }
  },
  shadowMapWidth: {
    set: function(r) {
      console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."), this.shadow.mapSize.width = r;
    }
  },
  shadowMapHeight: {
    set: function(r) {
      console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."), this.shadow.mapSize.height = r;
    }
  }
});
Object.defineProperties(Qt.prototype, {
  length: {
    get: function() {
      return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."), this.array.length;
    }
  },
  dynamic: {
    get: function() {
      return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."), this.usage === 35048;
    },
    set: function() {
      console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."), this.setUsage(35048);
    }
  }
});
Qt.prototype.setDynamic = function(r) {
  return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."), this.setUsage(r === !0 ? 35048 : 35044), this;
};
Qt.prototype.copyIndicesArray = function() {
  console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.");
}, Qt.prototype.setArray = function() {
  console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers");
};
It.prototype.addIndex = function(r) {
  console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."), this.setIndex(r);
};
It.prototype.addAttribute = function(r, t) {
  return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."), !(t && t.isBufferAttribute) && !(t && t.isInterleavedBufferAttribute) ? (console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."), this.setAttribute(r, new Qt(arguments[1], arguments[2]))) : r === "index" ? (console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."), this.setIndex(t), this) : this.setAttribute(r, t);
};
It.prototype.addDrawCall = function(r, t, e) {
  e !== void 0 && console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."), console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."), this.addGroup(r, t);
};
It.prototype.clearDrawCalls = function() {
  console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."), this.clearGroups();
};
It.prototype.computeOffsets = function() {
  console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.");
};
It.prototype.removeAttribute = function(r) {
  return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."), this.deleteAttribute(r);
};
It.prototype.applyMatrix = function(r) {
  return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."), this.applyMatrix4(r);
};
Object.defineProperties(It.prototype, {
  drawcalls: {
    get: function() {
      return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."), this.groups;
    }
  },
  offsets: {
    get: function() {
      return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."), this.groups;
    }
  }
});
dn.prototype.setDynamic = function(r) {
  return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."), this.setUsage(r === !0 ? 35048 : 35044), this;
};
dn.prototype.setArray = function() {
  console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers");
};
hi.prototype.getArrays = function() {
  console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.");
};
hi.prototype.addShapeList = function() {
  console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.");
};
hi.prototype.addShape = function() {
  console.error("THREE.ExtrudeGeometry: .addShape() has been removed.");
};
es.prototype.dispose = function() {
  console.error("THREE.Scene: .dispose() has been removed.");
};
Object.defineProperties(Kt.prototype, {
  wrapAround: {
    get: function() {
      console.warn("THREE.Material: .wrapAround has been removed.");
    },
    set: function() {
      console.warn("THREE.Material: .wrapAround has been removed.");
    }
  },
  overdraw: {
    get: function() {
      console.warn("THREE.Material: .overdraw has been removed.");
    },
    set: function() {
      console.warn("THREE.Material: .overdraw has been removed.");
    }
  },
  wrapRGB: {
    get: function() {
      return console.warn("THREE.Material: .wrapRGB has been removed."), new at();
    }
  },
  shading: {
    get: function() {
      console.error("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead.");
    },
    set: function(r) {
      console.warn("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead."), this.flatShading = r === 1;
    }
  },
  stencilMask: {
    get: function() {
      return console.warn("THREE." + this.type + ": .stencilMask has been removed. Use .stencilFuncMask instead."), this.stencilFuncMask;
    },
    set: function(r) {
      console.warn("THREE." + this.type + ": .stencilMask has been removed. Use .stencilFuncMask instead."), this.stencilFuncMask = r;
    }
  }
});
Object.defineProperties(hn.prototype, {
  derivatives: {
    get: function() {
      return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."), this.extensions.derivatives;
    },
    set: function(r) {
      console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."), this.extensions.derivatives = r;
    }
  }
});
zt.prototype.clearTarget = function(r, t, e, n) {
  console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."), this.setRenderTarget(r), this.clear(t, e, n);
};
zt.prototype.animate = function(r) {
  console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."), this.setAnimationLoop(r);
};
zt.prototype.getCurrentRenderTarget = function() {
  return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."), this.getRenderTarget();
};
zt.prototype.getMaxAnisotropy = function() {
  return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."), this.capabilities.getMaxAnisotropy();
};
zt.prototype.getPrecision = function() {
  return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."), this.capabilities.precision;
};
zt.prototype.resetGLState = function() {
  return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."), this.state.reset();
};
zt.prototype.supportsFloatTextures = function() {
  return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."), this.extensions.get("OES_texture_float");
};
zt.prototype.supportsHalfFloatTextures = function() {
  return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."), this.extensions.get("OES_texture_half_float");
};
zt.prototype.supportsStandardDerivatives = function() {
  return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."), this.extensions.get("OES_standard_derivatives");
};
zt.prototype.supportsCompressedTextureS3TC = function() {
  return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."), this.extensions.get("WEBGL_compressed_texture_s3tc");
};
zt.prototype.supportsCompressedTexturePVRTC = function() {
  return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."), this.extensions.get("WEBGL_compressed_texture_pvrtc");
};
zt.prototype.supportsBlendMinMax = function() {
  return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."), this.extensions.get("EXT_blend_minmax");
};
zt.prototype.supportsVertexTextures = function() {
  return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."), this.capabilities.vertexTextures;
};
zt.prototype.supportsInstancedArrays = function() {
  return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."), this.extensions.get("ANGLE_instanced_arrays");
};
zt.prototype.enableScissorTest = function(r) {
  console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."), this.setScissorTest(r);
};
zt.prototype.initMaterial = function() {
  console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.");
};
zt.prototype.addPrePlugin = function() {
  console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.");
};
zt.prototype.addPostPlugin = function() {
  console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.");
};
zt.prototype.updateShadowMap = function() {
  console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.");
};
zt.prototype.setFaceCulling = function() {
  console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.");
};
zt.prototype.allocTextureUnit = function() {
  console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.");
};
zt.prototype.setTexture = function() {
  console.warn("THREE.WebGLRenderer: .setTexture() has been removed.");
};
zt.prototype.setTexture2D = function() {
  console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.");
};
zt.prototype.setTextureCube = function() {
  console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.");
};
zt.prototype.getActiveMipMapLevel = function() {
  return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."), this.getActiveMipmapLevel();
};
Object.defineProperties(zt.prototype, {
  shadowMapEnabled: {
    get: function() {
      return this.shadowMap.enabled;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."), this.shadowMap.enabled = r;
    }
  },
  shadowMapType: {
    get: function() {
      return this.shadowMap.type;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."), this.shadowMap.type = r;
    }
  },
  shadowMapCullFace: {
    get: function() {
      console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.");
    },
    set: function() {
      console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.");
    }
  },
  context: {
    get: function() {
      return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."), this.getContext();
    }
  },
  vr: {
    get: function() {
      return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"), this.xr;
    }
  },
  gammaInput: {
    get: function() {
      return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."), !1;
    },
    set: function() {
      console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.");
    }
  },
  gammaOutput: {
    get: function() {
      return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."), !1;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."), this.outputEncoding = r === !0 ? 3001 : 3e3;
    }
  },
  toneMappingWhitePoint: {
    get: function() {
      return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."), 1;
    },
    set: function() {
      console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.");
    }
  }
});
Object.defineProperties($a.prototype, {
  cullFace: {
    get: function() {
      console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.");
    },
    set: function() {
      console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.");
    }
  },
  renderReverseSided: {
    get: function() {
      console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.");
    },
    set: function() {
      console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.");
    }
  },
  renderSingleSided: {
    get: function() {
      console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.");
    },
    set: function() {
      console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.");
    }
  }
});
Object.defineProperties(ln.prototype, {
  wrapS: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."), this.texture.wrapS;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."), this.texture.wrapS = r;
    }
  },
  wrapT: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."), this.texture.wrapT;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."), this.texture.wrapT = r;
    }
  },
  magFilter: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."), this.texture.magFilter;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."), this.texture.magFilter = r;
    }
  },
  minFilter: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."), this.texture.minFilter;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."), this.texture.minFilter = r;
    }
  },
  anisotropy: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."), this.texture.anisotropy;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."), this.texture.anisotropy = r;
    }
  },
  offset: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."), this.texture.offset;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."), this.texture.offset = r;
    }
  },
  repeat: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."), this.texture.repeat;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."), this.texture.repeat = r;
    }
  },
  format: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."), this.texture.format;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."), this.texture.format = r;
    }
  },
  type: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."), this.texture.type;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."), this.texture.type = r;
    }
  },
  generateMipmaps: {
    get: function() {
      return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."), this.texture.generateMipmaps;
    },
    set: function(r) {
      console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."), this.texture.generateMipmaps = r;
    }
  }
});
Cf.prototype.load = function(r) {
  console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");
  const t = this;
  return new Af().load(r, function(n) {
    t.setBuffer(n);
  }), this;
};
ts.prototype.updateCubeMap = function(r, t) {
  return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."), this.update(r, t);
};
ts.prototype.clear = function(r, t, e, n) {
  return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."), this.renderTarget.clear(r, t, e, n);
};
In.crossOrigin = void 0;
In.loadTexture = function(r, t, e, n) {
  console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");
  const i = new of();
  i.setCrossOrigin(this.crossOrigin);
  const s = i.load(r, e, void 0, n);
  return t && (s.mapping = t), s;
};
In.loadTextureCube = function(r, t, e, n) {
  console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");
  const i = new af();
  i.setCrossOrigin(this.crossOrigin);
  const s = i.load(r, e, void 0, n);
  return t && (s.mapping = t), s;
};
In.loadCompressedTexture = function() {
  console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.");
};
In.loadCompressedTextureCube = function() {
  console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.");
};
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: Pa
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Pa);
const Zf = 3, zr = Object.freeze({}), cn = /* @__PURE__ */ new Map(), Ur = /* @__PURE__ */ new Map();
function Jf(r) {
  try {
    return new URL(String(r), window.location.href).toString();
  } catch {
    return String(r || "");
  }
}
function $f() {
  try {
    for (; cn.size > Zf; ) {
      const r = cn.keys().next().value;
      if (!r) break;
      cn.delete(r);
    }
  } catch {
  }
}
async function ga({ file: r, signal: t }) {
  const e = Jf(`./boards/${r}`), n = cn.get(e);
  if (n && n.json)
    return cn.delete(e), cn.set(e, n), n.json;
  const i = Ur.get(e);
  if (i) return await i;
  const s = (async () => {
    var l, d;
    const a = await fetch(e, { signal: t });
    if (!a.ok) throw new Error(`Failed to load board: ${r}`);
    const o = String(((d = (l = a.headers) == null ? void 0 : l.get) == null ? void 0 : d.call(l, "content-type")) || "").toLowerCase();
    let c = zr;
    if (o.includes("application/json")) {
      const h = await a.json();
      c = h && typeof h == "object" ? h : zr;
    } else {
      const h = await a.text();
      if (h) {
        const u = JSON.parse(h);
        c = u && typeof u == "object" ? u : zr;
      }
    }
    return cn.set(e, { at: Date.now(), json: c }), $f(), c;
  })().finally(() => Ur.delete(e));
  return Ur.set(e, s), await s;
}
function Kn(r) {
  if (r)
    try {
      r.traverse((t) => {
        var e, n, i;
        try {
          (n = (e = t.geometry) == null ? void 0 : e.dispose) == null || n.call(e);
        } catch {
        }
        try {
          const s = t.material;
          Array.isArray(s) ? s.forEach((a) => {
            var o;
            return (o = a == null ? void 0 : a.dispose) == null ? void 0 : o.call(a);
          }) : (i = s == null ? void 0 : s.dispose) == null || i.call(s);
        } catch {
        }
      });
    } catch {
    }
}
function bo(r) {
  return String(r || "").trim().toLowerCase();
}
function jr(r, t = 1) {
  const e = Number(r);
  return Number.isFinite(e) ? String(Math.round(e * t)) : "0";
}
function Qf(r) {
  if (!Array.isArray(r) || r.length === 0) return "";
  const t = [];
  for (let e = 0; e < r.length; e++) {
    const n = bo(r[e]);
    n && t.push(n);
  }
  return t.sort(), t.join(",");
}
function Nn(r) {
  if (!Array.isArray(r) || r.length === 0) return "";
  const t = [];
  for (let e = 0; e < r.length; e++) {
    const n = r[e];
    if (Array.isArray(n)) {
      t.push(`[${Qf(n)}]`);
      continue;
    }
    if (typeof n == "number") {
      t.push(jr(n, 1e3));
      continue;
    }
    if (typeof n == "boolean") {
      t.push(n ? "1" : "0");
      continue;
    }
    t.push(bo(n));
  }
  return t.join("|");
}
function So(r, t = 10) {
  if (!Array.isArray(r) || r.length === 0) return "";
  const e = [], n = Math.max(1, Number(t) || 1);
  for (let i = 0; i < r.length; i++) {
    const s = r[i], a = Number(s == null ? void 0 : s.x), o = Number(s == null ? void 0 : s.z);
    !Number.isFinite(a) || !Number.isFinite(o) || e.push(`${jr(a, n)}:${jr(o, n)}`);
  }
  return e.sort(), e.join("|");
}
const xa = /* @__PURE__ */ new WeakMap(), ti = Object.freeze({
  main: { color: 15925241, emissive: 1990999, line: 12253166 },
  island: { color: 14088174, emissive: 1590591, line: 9562328 },
  harbor: { color: 16383984, emissive: 3104596, line: 15073228 }
}), Kf = Object.freeze([
  "bay",
  "harborfront",
  "harbourfront",
  "marina_bay",
  "river",
  "waterfront"
]);
function tp(r) {
  let t = xa.get(r);
  return t || (t = /* @__PURE__ */ new Map(), xa.set(r, t), t);
}
function ep(r, t) {
  const n = (Array.isArray(r == null ? void 0 : r.polygons) ? r.polygons : []).map((i) => {
    if (!Array.isArray(i) || i.length === 0) return "0";
    const s = i[0], a = i[i.length - 1];
    return Nn([
      i.length,
      Number(s == null ? void 0 : s[0]),
      Number(s == null ? void 0 : s[1]),
      Number(a == null ? void 0 : a[0]),
      Number(a == null ? void 0 : a[1])
    ]);
  }).join(",");
  return Nn([(r == null ? void 0 : r.mainPolygonIndex) ?? 0, t, n]);
}
function np(r) {
  if (!Array.isArray(r) || r.length === 0) return !1;
  for (let t = 0; t < r.length; t++) {
    const e = String(r[t] || "").trim().toLowerCase();
    if (Kf.includes(e)) return !0;
  }
  return !1;
}
function ip(r, t, e) {
  var s, a;
  const n = [], i = Object.values(r || {});
  for (let o = 0; o < i.length; o++) {
    const c = i[o];
    if (!np(c == null ? void 0 : c.tags)) continue;
    const l = ((s = c == null ? void 0 : c.geo) == null ? void 0 : s.coordinates) || ((a = c == null ? void 0 : c.geoOverlay) == null ? void 0 : a.coordinates);
    if (!Array.isArray(l) || l.length < 2) continue;
    const d = Number(l[0]), h = Number(l[1]);
    if (!Number.isFinite(d) || !Number.isFinite(h)) continue;
    const u = t.lonLatToWorld(d, h, e);
    n.push({ x: u.x, z: u.z });
  }
  return n;
}
function rp(r, t, e) {
  if (!Array.isArray(r) || r.length === 0 || !Array.isArray(t) || t.length === 0)
    return [];
  const n = e * 16, i = n * n, s = /* @__PURE__ */ new Set();
  for (let o = 0; o < t.length; o++) {
    const c = t[o];
    for (let l = 0; l < r.length; l++) {
      const d = r[l], h = d.x - c.x, u = d.z - c.z;
      h * h + u * u <= i && s.add(l);
    }
  }
  const a = [];
  for (const o of s) {
    const c = r[o];
    a.push({
      x: c.x,
      z: c.z,
      y: e * 0.2,
      width: c.width * 0.92,
      height: e * 0.38,
      depth: c.depth * 0.66,
      rotationY: c.rotationY
    });
  }
  return a;
}
function sp(r, t, e) {
  const n = r.length > 0 ? r[r.length - 1] : null;
  if (!n) {
    r.push(t);
    return;
  }
  const i = t.x - n.x, s = t.z - n.z;
  i * i + s * s >= e && r.push(t);
}
function ap({ boardDerived: r, pointsOfInterest: t, proj: e, voxelSize: n }) {
  const i = tp(r), s = ip(t, e, n), a = Nn([
    ep(r, n),
    So(s, 2)
  ]), o = i.get(a);
  if (o) return o;
  const c = n * 1.1, l = c * c, d = n * 2.15, h = Number.isFinite(r == null ? void 0 : r.mainPolygonIndex) ? r.mainPolygonIndex : 0, u = [], f = [], p = [], x = Array.isArray(r == null ? void 0 : r.polygons) ? r.polygons : [];
  for (let m = 0; m < x.length; m++) {
    const S = x[m];
    if (!Array.isArray(S) || S.length < 3) continue;
    const b = m === h, w = [];
    for (let _ = 0; _ < S.length; _++) {
      const L = S[_];
      if (!Array.isArray(L) || L.length < 2) continue;
      const F = e.lonLatToWorld(Number(L[0]), Number(L[1]), n);
      sp(w, F, l);
      const I = S[(_ + 1) % S.length];
      if (!Array.isArray(I) || I.length < 2) continue;
      const z = e.lonLatToWorld(Number(I[0]), Number(I[1]), n), G = z.x - F.x, N = z.z - F.z, A = Math.hypot(G, N);
      if (!Number.isFinite(A) || A < n * 0.9) continue;
      const D = Math.atan2(N, G), P = Math.max(1, Math.floor(A / d)), C = b ? f : p;
      for (let k = 0; k < P; k++) {
        const Y = (k + 0.5) / P, X = F.x + G * Y, it = F.z + N * Y;
        C.push({
          x: X,
          y: n * (b ? 0.28 : 0.24),
          z: it,
          width: Math.max(n * 1.05, A / P),
          height: n * (b ? 0.7 : 0.56),
          depth: n * (b ? 1.22 : 0.96),
          rotationY: D
        });
      }
    }
    w.length >= 3 && u.push({
      isMain: b,
      points: w
    });
  }
  const y = rp(f, s, n), g = { lineLoops: u, mainTiles: f, islandTiles: p, harborTiles: y };
  return i.set(a, g), g;
}
function Gr(r, t, e) {
  if (!Array.isArray(t) || t.length === 0) return null;
  const n = new ke(1, 1, 1), i = new Se({
    color: e.color,
    roughness: 0.42,
    metalness: 0.08,
    emissive: e.emissive,
    emissiveIntensity: 0.22
  }), s = new Ji(n, i, t.length), a = new Rt();
  s.name = r, s.instanceMatrix.setUsage(35044);
  for (let o = 0; o < t.length; o++) {
    const c = t[o];
    a.position.set(c.x, c.y, c.z), a.rotation.set(0, c.rotationY, 0), a.scale.set(c.width, c.height, c.depth), a.updateMatrix(), s.setMatrixAt(o, a.matrix);
  }
  return s.count = t.length, s.instanceMatrix.needsUpdate = !0, s;
}
function op({ boardDerived: r, pointsOfInterest: t, proj: e, voxelSize: n }) {
  const i = new Yt();
  i.name = "coastline-layer";
  const s = ap({ boardDerived: r, pointsOfInterest: t, proj: e, voxelSize: n }), a = Gr("coastline:main", s.mainTiles, ti.main), o = Gr("coastline:islands", s.islandTiles, ti.island), c = Gr("coastline:harbor", s.harborTiles, ti.harbor);
  a && i.add(a), o && i.add(o), c && i.add(c);
  for (let l = 0; l < s.lineLoops.length; l++) {
    const d = s.lineLoops[l], h = d.isMain ? ti.main : ti.island, u = d.points.map((y) => new T(y.x, n * 0.58, y.z)), f = new It().setFromPoints(u), p = new Hn({
      color: h.line,
      transparent: !0,
      opacity: d.isMain ? 0.72 : 0.54
    }), x = new no(f, p);
    x.name = d.isMain ? "coastline:outline-main" : `coastline:outline-island-${l}`, i.add(x);
  }
  return i;
}
const cp = Object.freeze({
  finance: Object.freeze(["finance", "cbd", "gateway", "transport", "convention"]),
  waterfront: Object.freeze(["marina_bay", "bay", "waterfront", "river", "harborfront", "harbourfront"]),
  nightlife: Object.freeze(["nightlife", "dining", "shopping", "city"]),
  heritage: Object.freeze(["culture_heritage", "heritage", "history", "street_culture"]),
  nature: Object.freeze(["nature", "park", "wildlife", "city_in_nature", "island"])
}), ya = Object.freeze({
  finance: Object.freeze({
    densityMultiplier: 1.18,
    heightScale: 1.24,
    widthScale: 0.94,
    depthScale: 0.92,
    radiusScale: 1.02,
    minDistanceScale: 1.06,
    rotationRange: Math.PI * 0.42,
    styleOverride: "glass"
  }),
  waterfront: Object.freeze({
    densityMultiplier: 1.12,
    heightScale: 1.08,
    widthScale: 1.08,
    depthScale: 0.92,
    radiusScale: 1.18,
    minDistanceScale: 0.96,
    rotationRange: Math.PI * 0.32,
    styleOverride: "glass"
  }),
  nightlife: Object.freeze({
    densityMultiplier: 1.2,
    heightScale: 1.04,
    widthScale: 0.96,
    depthScale: 0.96,
    radiusScale: 0.94,
    minDistanceScale: 0.9,
    rotationRange: Math.PI * 0.5
  }),
  heritage: Object.freeze({
    densityMultiplier: 0.88,
    heightScale: 0.76,
    widthScale: 1.14,
    depthScale: 1.06,
    radiusScale: 0.9,
    minDistanceScale: 0.86,
    rotationRange: Math.PI * 0.22,
    styleOverride: "heritage"
  }),
  nature: Object.freeze({
    densityMultiplier: 0.8,
    heightScale: 0.66,
    widthScale: 1.22,
    depthScale: 1.14,
    radiusScale: 1.24,
    minDistanceScale: 0.84,
    rotationRange: Math.PI * 0.2,
    styleOverride: "heritage"
  }),
  mixed: Object.freeze({
    densityMultiplier: 1,
    heightScale: 1,
    widthScale: 1,
    depthScale: 1,
    radiusScale: 1,
    minDistanceScale: 1,
    rotationRange: Math.PI * 0.36
  })
});
function To(r) {
  if (!Array.isArray(r == null ? void 0 : r.tags)) return [];
  const t = [];
  for (let e = 0; e < r.tags.length; e++) {
    const n = String(r.tags[e] || "").trim().toLowerCase();
    n && t.push(n);
  }
  return t.sort(), t;
}
function lp(r) {
  const t = To(r), e = /* @__PURE__ */ new Map();
  for (const [s, a] of Object.entries(cp)) {
    let o = 0;
    for (let c = 0; c < t.length; c++)
      a.includes(t[c]) && (o += 1);
    o > 0 && e.set(s, o);
  }
  let n = "mixed", i = -1;
  for (const [s, a] of e.entries())
    a > i && (i = a, n = s);
  return {
    cluster: n,
    profile: ya[n] || ya.mixed
  };
}
function hp(r, t) {
  var i, s, a, o, c, l;
  const e = ((i = r == null ? void 0 : r.geo) == null ? void 0 : i.coordinates) || ((s = r == null ? void 0 : r.geoOverlay) == null ? void 0 : s.coordinates), n = To(r);
  return Nn([
    t,
    r == null ? void 0 : r.kind,
    r == null ? void 0 : r.model,
    (a = r == null ? void 0 : r.visual) == null ? void 0 : a.preset,
    (o = r == null ? void 0 : r.visual) == null ? void 0 : o.material,
    Number(((c = r == null ? void 0 : r.visual) == null ? void 0 : c.nudgeXVoxels) || 0),
    Number(((l = r == null ? void 0 : r.visual) == null ? void 0 : l.nudgeZVoxels) || 0),
    Number(e == null ? void 0 : e[0]),
    Number(e == null ? void 0 : e[1]),
    n,
    (r == null ? void 0 : r.focus) === !0
  ]);
}
const se = Object.freeze({
  trunk: 7162945,
  leaves: 3066993,
  glass: 12577279,
  stone: 15722715,
  painted: 16302737,
  matte: 9809770,
  ship: 7649791,
  plane: 16119546,
  heli: 16765286,
  car: 16742005,
  accent: 6018023
}), _a = /* @__PURE__ */ new WeakMap(), Eo = Object.freeze([]), up = Object.freeze({
  civic: { color: 14674162, emissive: 1516083 },
  glass: { color: 9169407, emissive: 1325636 },
  heritage: { color: 16302737, emissive: 3416343 }
}), dp = Object.freeze({
  airport: 1.26,
  bay: 1.08,
  cbd: 1.28,
  central: 1.16,
  city: 1.08,
  convention: 1.08,
  dining: 1.05,
  district: 1.08,
  east: 0.9,
  finance: 1.24,
  food: 0.94,
  gateway: 1.24,
  heritage: 0.86,
  island: 0.76,
  marina_bay: 1.18,
  nightlife: 1.14,
  shopping: 1.14,
  street_culture: 0.94,
  transport: 1.1,
  west: 0.92
}), va = Object.freeze({
  civic: Object.freeze({
    widthMin: 1.3,
    widthRange: 4.2,
    depthMin: 1.2,
    depthRange: 2.8,
    heightMin: 3.8,
    heightRange: 6.1,
    radiusMin: 4.6,
    radiusRange: 10.2,
    minDistance: 3.5
  }),
  glass: Object.freeze({
    widthMin: 1.25,
    widthRange: 3.6,
    depthMin: 1.25,
    depthRange: 3.5,
    heightMin: 4.8,
    heightRange: 7.8,
    radiusMin: 4.8,
    radiusRange: 9.8,
    minDistance: 3.3
  }),
  heritage: Object.freeze({
    widthMin: 1.15,
    widthRange: 2.4,
    depthMin: 1.15,
    depthRange: 2.2,
    heightMin: 2.4,
    heightRange: 3.8,
    radiusMin: 3.9,
    radiusRange: 7.6,
    minDistance: 2.9
  })
});
function Ao(r) {
  let t = _a.get(r);
  return t || (t = {
    ambientDistrictLayoutByKey: /* @__PURE__ */ new Map(),
    treeLayoutByKey: /* @__PURE__ */ new Map()
  }, _a.set(r, t), t);
}
function fp(r) {
  const t = String(r || "");
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function Lo(r) {
  let t = fp(r) || 1;
  return function() {
    return t ^= t << 13, t ^= t >>> 17, t ^= t << 5, (t >>> 0) % 1e6 / 1e6;
  };
}
function Ro(r) {
  var i, s;
  const t = ((i = r == null ? void 0 : r.geo) == null ? void 0 : i.coordinates) || ((s = r == null ? void 0 : r.geoOverlay) == null ? void 0 : s.coordinates);
  if (!Array.isArray(t) || t.length < 2) return null;
  const e = Number(t[0]), n = Number(t[1]);
  return !Number.isFinite(e) || !Number.isFinite(n) ? null : { lon: e, lat: n };
}
function pp(r, t, e) {
  const n = Number(t);
  return Number.isFinite(n) && n > 0 ? n * r : r * e;
}
function ki(r, t) {
  const e = String(r || "").trim();
  if (!e) return t;
  const n = e.startsWith("#") ? e.slice(1) : e, i = Number.parseInt(n, 16);
  return Number.isFinite(i) ? i : t;
}
function re(r, t = 988960) {
  return new Se({
    color: r,
    roughness: 0.72,
    metalness: 0.08,
    emissive: t,
    emissiveIntensity: 0.18
  });
}
function Zr(r, t, e, n) {
  if (!Array.isArray(t) || t.length === 0) return null;
  const i = new ke(1, 1, 1), s = re(e, n), a = new Ji(i, s, t.length), o = new Rt();
  a.name = r, a.instanceMatrix.setUsage(35044);
  for (let c = 0; c < t.length; c++) {
    const l = t[c];
    o.position.set(Number(l.x) || 0, Number(l.y) || 0, Number(l.z) || 0), o.rotation.set(0, Number(l.rotationY) || 0, 0), o.scale.set(
      Math.max(0.2, Number(l.width) || 1),
      Math.max(0.2, Number(l.height) || 1),
      Math.max(0.2, Number(l.depth) || 1)
    ), o.updateMatrix(), a.setMatrixAt(c, o.matrix);
  }
  return a.count = t.length, a.instanceMatrix.needsUpdate = !0, a;
}
function Pt(r, t, e, n) {
  return new $t(new ke(r, t, e), n);
}
function Ma(r, t, e, n) {
  const i = new Yt(), s = Pt(r, t, e, n);
  s.position.x = -r * 0.42, s.position.y = t * 0.5;
  const a = Pt(r, t, e, n);
  return a.position.x = r * 0.42, a.position.y = t * 0.5, i.add(s, a), i;
}
function mp(r, t, e) {
  const n = new Yt(), i = Pt(t, r * 2, t, e);
  i.rotation.z = Math.PI * 0.1, i.position.y = r * 0.9;
  const s = Pt(t * 1.2, t * 1.2, t * 1.2, e);
  s.position.y = r * 0.9;
  const a = Pt(t * 0.9, r * 1.5, t * 0.9, e);
  a.position.set(-r * 0.42, r * 0.38, 0), a.rotation.z = Math.PI * 0.12;
  const o = Pt(t * 0.9, r * 1.5, t * 0.9, e);
  return o.position.set(r * 0.42, r * 0.38, 0), o.rotation.z = -Math.PI * 0.12, n.add(i, s, a, o), n;
}
function gp(r, t, e) {
  const n = (r == null ? void 0 : r.visual) || {}, i = (r == null ? void 0 : r.ui) || {}, s = String(n.material || "").trim().toLowerCase(), a = String((r == null ? void 0 : r.model) || "").trim().toLowerCase(), o = String(n.preset || "").trim().toLowerCase(), c = String((r == null ? void 0 : r.label) || "").trim().toLowerCase(), l = s === "glass" ? ki(n.glassTintHex, se.glass) : s === "stone" ? se.stone : s === "painted" ? ki(i.accentHex, se.painted) : ki(i.accentHex, se.matte), d = ki(i.accentHex, se.accent), h = pp(t, n.heightVoxels, 10) * e, u = (a === "district" ? t * 8 : a === "mall" ? t * 6 : t * 4) * e, f = (a === "district" ? t * 6 : a === "park" ? t * 5 : t * 4) * e, p = re(l, s === "glass" ? 1522511 : 2103826), x = re(d, 1451315), y = new Yt();
  if (o.includes("glass_skyline") || c.includes("marina bay sands")) {
    const S = u * 0.24, b = f * 0.34;
    for (let _ = 0; _ < 3; _++) {
      const L = Pt(S, h, b, p);
      L.position.set((_ - 1) * (S * 1.55), h * 0.5, 0), y.add(L);
    }
    const w = Pt(u * 1.12, t * 1.4 * e, f * 0.5, x);
    return w.position.y = h + t * e, y.add(w), y;
  }
  if (o.includes("airport_terminal") || c.includes("changi airport")) {
    const S = Pt(u * 1.4, h * 0.55, f * 0.72, p);
    S.position.y = h * 0.28;
    const b = Pt(u * 0.16, h * 0.8, f * 0.16, x);
    return b.position.set(u * 0.38, h * 0.4, 0), y.add(S, b), y;
  }
  if (c.includes("singapore flyer"))
    return y.add(mp(u * 0.42, t * 0.34 * e, x)), y;
  if (c.includes("esplanade"))
    return y.add(Ma(u * 0.48, h * 0.62, f * 0.5, p)), y;
  if (o.includes("garden_glass") || o.includes("nature_dome")) {
    y.add(Ma(u * 0.52, h * 0.72, f * 0.5, p));
    const S = Pt(u * 0.18, h * 0.9, f * 0.18, x);
    return S.position.y = h * 0.45, y.add(S), y;
  }
  if (o.includes("shophouse") || a === "mall") {
    const S = u * 0.22;
    for (let w = 0; w < 4; w++) {
      const _ = Pt(S, h * (0.78 + w * 0.04), f * 0.78, p);
      _.position.set((w - 1.5) * (S * 1.1), _.position.y || h * 0.4, 0), _.position.y = h * (0.39 + w * 0.02), y.add(_);
    }
    const b = Pt(u * 0.98, t * 1.15 * e, f * 0.82, re(16771751, 4866096));
    return b.position.y = h * 0.84, y.add(b), y;
  }
  if (o.includes("forest") || a === "park") {
    for (let S = 0; S < 3; S++) {
      const b = h * (0.34 + S * 0.08), w = (S - 1) * u * 0.22, _ = Pt(u * 0.14, b, f * 0.14, re(se.trunk, 2364941));
      _.position.set(w, b * 0.5, 0);
      const L = Pt(u * 0.34, u * 0.34, f * 0.34, re(se.leaves, 863259));
      L.position.set(w, b + u * 0.12, 0), y.add(_, L);
    }
    return y;
  }
  if (a === "district") {
    const S = Pt(u * 0.24, h, f * 0.24, p);
    S.position.set(-u * 0.2, h * 0.5, 0);
    const b = Pt(u * 0.2, h * 0.82, f * 0.2, x);
    b.position.set(u * 0.06, h * 0.41, f * 0.08);
    const w = Pt(u * 0.18, h * 0.66, f * 0.18, p.clone());
    return w.position.set(u * 0.28, h * 0.33, -f * 0.08), y.add(S, b, w), y;
  }
  const g = Pt(u, h, f, p);
  g.position.y = h * 0.5;
  const m = Pt(u * 0.6, t * 1.8 * e, f * 0.6, x);
  return m.position.y = h + t * e, y.add(g, m), y;
}
function xp({ pointsOfInterest: r, poiOverlay: t, proj: e, voxelSize: n }) {
  var l, d;
  const i = new Yt();
  i.name = "board-poi-overlays";
  const s = [], a = [], o = Math.max(0.45, Math.min(1.1, Number((t == null ? void 0 : t.visualScale) || 0.72))), c = Object.entries(r || {});
  for (let h = 0; h < c.length; h++) {
    const [u, f] = c[h], p = Ro(f);
    if (!p) continue;
    const x = e.lonLatToWorld(p.lon, p.lat, n), y = gp(f, n, o);
    y.name = `poi:${u}`, y.position.set(
      x.x + Number(((l = f == null ? void 0 : f.visual) == null ? void 0 : l.nudgeXVoxels) || 0) * n,
      0,
      x.z + Number(((d = f == null ? void 0 : f.visual) == null ? void 0 : d.nudgeZVoxels) || 0) * n
    ), i.add(y), s.push({ x: y.position.x, z: y.position.z }), f != null && f.focus && a.push({ x: y.position.x, z: y.position.z });
  }
  return { group: i, worldPoints: s, focusPoints: a };
}
function yp(r) {
  var n;
  if (!r || typeof r != "object") return !1;
  const t = String((r == null ? void 0 : r.model) || "").trim().toLowerCase(), e = String(((n = r == null ? void 0 : r.visual) == null ? void 0 : n.preset) || "").trim().toLowerCase();
  return !(t === "park" || e.includes("forest") || e.includes("nature"));
}
function _p(r) {
  var i, s;
  const t = String((r == null ? void 0 : r.model) || "").trim().toLowerCase(), e = String(((i = r == null ? void 0 : r.visual) == null ? void 0 : i.material) || "").trim().toLowerCase(), n = String(((s = r == null ? void 0 : r.visual) == null ? void 0 : s.preset) || "").trim().toLowerCase();
  return e === "glass" || n.includes("glass") || n.includes("neon") ? "glass" : t === "district" || e === "stone" || n.includes("civic") ? "civic" : "heritage";
}
function vp(r) {
  const t = String((r == null ? void 0 : r.model) || "").trim().toLowerCase(), e = String((r == null ? void 0 : r.kind) || "").trim().toLowerCase(), n = Array.isArray(r == null ? void 0 : r.tags) ? r.tags.map((l) => String(l || "").trim().toLowerCase()).filter(Boolean) : [], i = lp(r), s = i.profile.styleOverride || _p(r), a = va[s] || va.heritage, o = t === "district" ? 13 : t === "mall" ? 10 : e === "district" ? 9 : 6;
  let c = r != null && r.focus ? 1.18 : 1;
  t === "district" && (c *= 1.08), t === "monument" && (c *= 0.92);
  for (let l = 0; l < n.length; l++) {
    const d = dp[n[l]];
    Number.isFinite(d) && (c *= d);
  }
  return c *= i.profile.densityMultiplier, c = Math.max(0.62, Math.min(1.82, c)), {
    cluster: i.cluster,
    style: s,
    blockCount: Math.max(4, Math.min(22, Math.round(o * c))),
    radiusMin: a.radiusMin * i.profile.radiusScale * Math.max(0.88, Math.min(1.16, c)),
    radiusRange: a.radiusRange * i.profile.radiusScale * Math.max(0.82, Math.min(1.12, c)),
    widthMin: a.widthMin * i.profile.widthScale,
    widthRange: a.widthRange * i.profile.widthScale,
    depthMin: a.depthMin * i.profile.depthScale,
    depthRange: a.depthRange * i.profile.depthScale,
    heightMin: a.heightMin * i.profile.heightScale * Math.max(0.84, Math.min(1.24, c)),
    heightRange: a.heightRange * i.profile.heightScale * Math.max(0.9, Math.min(1.36, c)),
    minDistance: a.minDistance * i.profile.minDistanceScale * Math.max(0.88, Math.min(1.08, 1.1 - (c - 1) * 0.24)),
    rotationRange: i.profile.rotationRange
  };
}
function Mp({ boardDerived: r, pointsOfInterest: t, proj: e, voxelSize: n }) {
  var h, u;
  const i = Ao(r).ambientDistrictLayoutByKey, s = Nn([
    n,
    Object.keys(t || {}).sort().map((f) => hp(t[f], f)).join("|")
  ]), a = i.get(s);
  if (a) return a;
  const o = [], c = [], l = Object.entries(t || {});
  for (let f = 0; f < l.length; f++) {
    const [p, x] = l[f];
    if (!yp(x)) continue;
    const y = Ro(x);
    if (!y) continue;
    const g = e.lonLatToWorld(y.lon, y.lat, n), m = g.x + Number(((h = x == null ? void 0 : x.visual) == null ? void 0 : h.nudgeXVoxels) || 0) * n, S = g.z + Number(((u = x == null ? void 0 : x.visual) == null ? void 0 : u.nudgeZVoxels) || 0) * n;
    o.push({ x: m, z: S });
    const b = Lo(`ambient:${p}:${m}:${S}:${n}`), w = vp(x), _ = w.blockCount * 9;
    let L = 0, F = 0;
    for (; L < w.blockCount && F < _; ) {
      F++;
      const I = b() * Math.PI * 2, z = n * (w.radiusMin + b() * w.radiusRange), G = m + Math.cos(I) * z, N = S + Math.sin(I) * z;
      let A = !1;
      const D = n * w.minDistance;
      for (let it = 0; it < o.length; it++) {
        const K = o[it].x - G, lt = o[it].z - N;
        if (K * K + lt * lt < D * D) {
          A = !0;
          break;
        }
      }
      if (A) continue;
      const P = n * (w.widthMin + b() * w.widthRange), C = n * (w.depthMin + b() * w.depthRange), k = w.heightMin + b() * w.heightRange, Y = n * k, X = 0.82 + b() * 0.34;
      c.push({
        style: w.style,
        cluster: w.cluster,
        x: G,
        y: Y * 0.5,
        z: N,
        width: P * X,
        height: Y * (0.9 + b() * 0.2),
        depth: C * (0.86 + b() * 0.28),
        rotationY: (b() - 0.5) * w.rotationRange
      }), o.push({ x: G, z: N }), L++;
    }
  }
  const d = {
    blocks: c,
    blockedWorldPoints: o.length > 0 ? o : Eo
  };
  return i.set(s, d), d;
}
function wp({ boardDerived: r, pointsOfInterest: t, proj: e, voxelSize: n }) {
  const i = new Yt();
  i.name = "board-ambient-district-overlays";
  const s = Mp({ boardDerived: r, pointsOfInterest: t, proj: e, voxelSize: n });
  for (const [a, o] of Object.entries(up)) {
    const c = s.blocks.filter((d) => d.style === a), l = Zr(`ambient:${a}`, c, o.color, o.emissive);
    l && i.add(l);
  }
  return {
    group: i,
    blockedWorldPoints: Array.isArray(s.blockedWorldPoints) ? s.blockedWorldPoints : Eo
  };
}
function bp({ boardDerived: r, count: t, bounds: e, isLand: n, proj: i, voxelSize: s, blockedWorldPoints: a }) {
  const o = Ao(r).treeLayoutByKey, c = Nn([t, s, So(a, 2)]), l = o.get(c);
  if (l) return l;
  const d = Lo(`trees:${e.minLon}:${e.minLat}:${t}:${s}`), h = s * 6.2, u = [];
  let f = 0, p = 0;
  const x = Math.max(200, t * 30);
  for (; f < t && p < x; ) {
    p++;
    const y = e.minLon + d() * (e.maxLon - e.minLon), g = e.minLat + d() * (e.maxLat - e.minLat);
    if (!n(y, g)) continue;
    const m = i.lonLatToWorld(y, g, s);
    let S = !1;
    for (let _ = 0; _ < a.length; _++) {
      const L = a[_].x - m.x, F = a[_].z - m.z;
      if (L * L + F * F < h * h) {
        S = !0;
        break;
      }
    }
    if (S) continue;
    const b = s * (1.05 + d() * 0.65), w = s * (1.5 + d() * 1);
    u.push({
      x: m.x,
      z: m.z,
      trunkHeight: b,
      crownSize: w,
      crownOffsetY: b + w * 0.45
    }), f++;
  }
  return o.set(c, u), u;
}
function Sp({ boardDerived: r, count: t, bounds: e, isLand: n, proj: i, voxelSize: s, blockedWorldPoints: a }) {
  const o = new Yt();
  o.name = "board-tree-overlays";
  const c = bp({ boardDerived: r, count: t, bounds: e, isLand: n, proj: i, voxelSize: s, blockedWorldPoints: a }), l = [], d = [];
  for (let f = 0; f < c.length; f++) {
    const p = c[f];
    l.push({
      x: p.x,
      y: p.trunkHeight * 0.5,
      z: p.z,
      width: s * 0.55,
      height: p.trunkHeight,
      depth: s * 0.55
    }), d.push({
      x: p.x,
      y: p.crownOffsetY,
      z: p.z,
      width: p.crownSize,
      height: p.crownSize,
      depth: p.crownSize
    });
  }
  const h = Zr("trees:trunks", l, se.trunk, 2364941), u = Zr("trees:canopies", d, se.leaves, 863259);
  return h && o.add(h), u && o.add(u), o;
}
function wa(r, t) {
  const e = new Yt();
  if (r === "plane") {
    const s = Pt(t * 5.4, t * 0.95, t * 1, re(se.plane, 2043197)), a = Pt(t * 1.4, t * 0.28, t * 6.2, re(se.plane, 2043197)), o = Pt(t * 1.1, t * 0.22, t * 1.8, re(se.plane, 2043197));
    return a.position.y = t * 0.1, o.position.set(-t * 2.2, t * 0.45, 0), e.add(s, a, o), e;
  }
  if (r === "heli") {
    const s = Pt(t * 2.8, t * 1.1, t * 1.4, re(se.heli, 4469519)), a = Pt(t * 3.1, t * 0.28, t * 0.28, re(se.heli, 4469519));
    a.position.x = -t * 2.1;
    const o = Pt(t * 4.6, t * 0.12, t * 0.2, re(2962486, 1118481));
    return o.position.y = t * 1, o.name = "rotor", e.add(s, a, o), e;
  }
  if (r === "ship") {
    const s = Pt(t * 5.2, t * 1.1, t * 1.9, re(se.ship, 1192269)), a = Pt(t * 2.2, t * 1, t * 1.3, re(16119546, 3358797)), o = Pt(t * 1, t * 0.8, t * 0.9, re(14673641, 3358797));
    return a.position.y = t * 0.9, a.position.x = -t * 0.45, o.position.set(-t * 1.4, t * 1.65, 0), e.add(s, a, o), e;
  }
  const n = r === "car" ? se.car : 11714243, i = Pt(t * 1.8, t * 0.7, t * 1, re(n, 1776411));
  return e.add(i), e;
}
function Tp(r, t, e) {
  var c, l;
  const n = Number((l = (c = r == null ? void 0 : r.nature) == null ? void 0 : c.trees) == null ? void 0 : l.count);
  if (Number.isFinite(n) && n > 0) return Math.min(160, Math.round(n));
  const i = (t == null ? void 0 : t.bounds) || {}, s = Math.max(
    0,
    (Number(i.maxLon || 0) - Number(i.minLon || 0)) * (Number(i.maxLat || 0) - Number(i.minLat || 0))
  ), a = Object.keys(e || {}).length, o = Math.round(s * 900 + a * 0.9);
  return Math.max(36, Math.min(140, o || 72));
}
function Ep({ boardElements: r, bounds: t, proj: e, voxelSize: n }) {
  const i = new Yt();
  i.name = "board-vehicle-overlays";
  const s = [], a = (r == null ? void 0 : r.transportation) || {}, o = [
    ["plane", a.plane],
    ["heli", a.heli],
    ["ship", a.ship]
  ], c = e.lonLatToWorld((t.minLon + t.maxLon) * 0.5, (t.minLat + t.maxLat) * 0.5, n), l = Math.max(n * 24, Math.min(t.maxLon - t.minLon, t.maxLat - t.minLat) * 800);
  for (let h = 0; h < o.length; h++) {
    const [u, f] = o[h];
    if (!f || typeof f != "object") continue;
    const p = Math.max(1, Math.min(6, Number((f == null ? void 0 : f.count) || (u === "plane" ? 2 : u === "ship" ? 3 : 1))));
    for (let x = 0; x < p; x++) {
      const y = wa(u, n);
      y.name = `${u}:${x}`, i.add(y);
      const g = Math.max(n * 10, Number((f == null ? void 0 : f.radius) || l * (u === "ship" ? 0.98 : u === "heli" ? 0.28 : 0.78))), m = Number((f == null ? void 0 : f.defaultSpeed) || (f == null ? void 0 : f.speed) || 35e-4), S = Number((f == null ? void 0 : f.y) ?? (u === "ship" ? -3 : n * 12)), b = x / p * Math.PI * 2;
      s.push((w) => {
        const _ = Number(w || 0) * 1e-3;
        if (u === "plane") {
          const L = b + _ * m * 8;
          y.position.set(c.x + Math.cos(L) * g, Math.max(n * 14, S * 0.78), c.z + Math.sin(L) * g * 0.64), y.rotation.y = -L;
          return;
        }
        if (u === "heli") {
          const L = b + _ * m * 4;
          y.position.set(
            c.x + Math.cos(L) * (g * 0.9),
            Math.max(n * 8, S * 0.5) + Math.sin(L * 2.6) * (n * 1.2),
            c.z + Math.sin(L * 1.4) * (g * 0.55)
          ), y.rotation.y = -L;
          const F = y.getObjectByName("rotor");
          F && (F.rotation.y = _ * 18);
          return;
        }
        if (u === "ship") {
          const L = b + _ * m * 2.4;
          y.position.set(c.x + Math.cos(L) * (g * 1.05), S, c.z + Math.sin(L) * (g * 0.88)), y.rotation.y = -L + Math.PI * 0.5;
          return;
        }
      });
    }
  }
  const d = 8;
  for (let h = 0; h < d; h++) {
    const u = wa("car", n);
    u.name = `car:${h}`, i.add(u);
    const f = h / d * Math.PI * 2;
    s.push((p) => {
      const x = Number(p || 0) * 1e-3, y = f + x * 0.032;
      u.position.set(
        c.x + Math.cos(y) * (l * 0.52),
        n * 0.45,
        c.z + Math.sin(y * 1.4) * (l * 0.22)
      ), u.rotation.y = -y;
    });
  }
  return {
    group: i,
    update(h) {
      for (let u = 0; u < s.length; u++) s[u](h);
    },
    animated: s.length > 0
  };
}
function Ap({ boardElements: r, boardDerived: t, voxelSize: e, proj: n }) {
  const i = new Yt();
  i.name = "board-overlays";
  const s = (r == null ? void 0 : r.points_of_interest) || {}, a = op({ boardDerived: t, pointsOfInterest: s, proj: n, voxelSize: e });
  i.add(a);
  const o = (r == null ? void 0 : r.poi_overlay) || {}, c = Tp(r, t, s), l = xp({ pointsOfInterest: s, poiOverlay: o, proj: n, voxelSize: e });
  i.add(l.group);
  const d = wp({
    boardDerived: t,
    pointsOfInterest: s,
    proj: n,
    voxelSize: e
  });
  i.add(d.group);
  const h = Sp({
    boardDerived: t,
    count: c,
    bounds: t.bounds,
    isLand: t.polygonTester,
    proj: n,
    voxelSize: e,
    blockedWorldPoints: [
      ...l.worldPoints,
      ...d.blockedWorldPoints
    ]
  });
  i.add(h);
  const u = Ep({
    boardElements: r,
    bounds: t.bounds,
    proj: n,
    voxelSize: e
  });
  return i.add(u.group), {
    group: i,
    worldPoints: l.worldPoints,
    focusPoints: l.focusPoints,
    animated: u.animated,
    update(f) {
      u.update(f);
    }
  };
}
const Cn = Object.freeze({
  coastBlendOpacity: 0.3,
  color: 8374484,
  enabled: !0,
  harborEdgeLift: 0.2,
  level: -2,
  opacity: 1,
  waveSpeed: 0.5
});
function ei(r, t) {
  const e = Number(r);
  return Number.isFinite(e) ? e : t;
}
function Lp(r, t) {
  const e = String(r || "").trim();
  if (!e) return t;
  const n = e.startsWith("#") ? e : `#${e}`;
  try {
    return new at(n).getHex();
  } catch {
    return t;
  }
}
function Rp(r) {
  var n;
  const t = ((n = r == null ? void 0 : r.geography) == null ? void 0 : n.water) || {}, e = t.enabled !== !1;
  return {
    coastBlendOpacity: Math.max(0.08, Math.min(0.58, ei(t.coastBlendOpacity, Cn.coastBlendOpacity))),
    enabled: e,
    harborEdgeLift: Math.max(0, Math.min(0.6, ei(t.harborEdgeLift, Cn.harborEdgeLift))),
    color: Lp(t.color, Cn.color),
    level: ei(t.level, Cn.level),
    opacity: Math.max(0.15, Math.min(1, ei(t.opacity, Cn.opacity))),
    waveSpeed: Math.max(0, Math.min(2.5, ei(t.waveSpeed, Cn.waveSpeed)))
  };
}
function Cp({ board: r, grid: t, voxelSize: e }) {
  const n = Rp(r);
  if (!n.enabled) return null;
  const i = Math.max(t.width * 1.8, 180), s = Math.max(t.height * 1.8, 180), a = Math.max(e * 3.2, 5.5), o = new Yt();
  o.name = "water-layer";
  const c = new Se({
    color: n.color,
    transparent: n.opacity < 0.999,
    opacity: Math.max(0.42, n.opacity * 0.72),
    roughness: 0.22,
    metalness: 0.1,
    emissive: new at(n.color).multiplyScalar(0.18),
    emissiveIntensity: 1
  }), l = new $t(new ke(i, a, s), c);
  l.name = "water:slab", l.position.y = n.level - a * 0.5, o.add(l);
  const d = new Se({
    color: new at(n.color).offsetHSL(0, 0, 0.08),
    transparent: !0,
    opacity: Math.max(0.18, n.opacity * 0.28),
    roughness: 0.08,
    metalness: 0.18,
    emissive: new at(n.color).multiplyScalar(0.28),
    emissiveIntensity: 1,
    side: 2
  }), h = new $t(new Ga(i * 0.96, s * 0.96), d);
  h.name = "water:shimmer", h.rotation.x = -Math.PI * 0.5;
  const u = n.level + e * 0.12;
  h.position.y = u, o.add(h);
  const f = new Se({
    color: new at(n.color).offsetHSL(0, 0, -0.04),
    transparent: !0,
    opacity: 0.7,
    roughness: 0.34,
    metalness: 0.1,
    emissive: new at(n.color).multiplyScalar(0.14),
    emissiveIntensity: 1
  }), p = new $t(new ke(i * 0.985, e * 0.9, s * 0.985), f);
  p.name = "water:rim", p.position.y = n.level + e * 0.22, o.add(p);
  const x = new Se({
    color: new at(n.color).offsetHSL(0, -0.04, 0.12),
    transparent: !0,
    opacity: n.coastBlendOpacity,
    roughness: 0.16,
    metalness: 0.12,
    emissive: new at(n.color).multiplyScalar(0.24),
    emissiveIntensity: 1,
    side: 2
  }), y = new $t(new Ud(i * 0.34, i * 0.5, 96), x);
  y.name = "water:coast-blend", y.rotation.x = -Math.PI * 0.5;
  const g = n.level + e * (0.08 + n.harborEdgeLift);
  y.position.y = g, y.scale.z = s / i, o.add(y);
  const m = d.opacity, S = x.opacity, b = c.opacity, w = f.opacity, _ = n.waveSpeed, L = e * 0.04, F = 0.06;
  let I = !1;
  function z() {
    if (I) {
      c.opacity = Math.max(0.08, b * 0.28), f.opacity = Math.max(0.08, w * 0.24), h.visible = !1, y.visible = !1, c.emissiveIntensity = 0.28, f.emissiveIntensity = 0.2;
      return;
    }
    c.opacity = b, f.opacity = w, h.visible = !0, y.visible = !0, c.emissiveIntensity = 1, f.emissiveIntensity = 1;
  }
  return z(), o.userData.animated = _ > 0.01, o.userData.setFallbackLandMode = (G) => {
    I = !!G, z();
  }, o.userData.update = (G) => {
    if (I) return;
    const A = Number(G || 0) * 1e-3 * _ * 2.4;
    h.position.y = u + Math.sin(A) * L, y.position.y = g + Math.cos(A * 0.7) * L * 0.55, d.opacity = Math.max(0.12, Math.min(0.72, m + Math.sin(A * 1.1) * F)), x.opacity = Math.max(0.08, Math.min(0.64, S + Math.cos(A * 0.85) * F * 0.6));
  }, o;
}
const Pp = "singabldr.board.v2.json", ba = 10, Dp = 2, Fp = 520, Np = 640, be = Object.freeze({
  enabled: !0,
  heightMap: "perlin",
  maxElevation: 10,
  terraceStepVoxels: 0.5,
  noiseFrequency: 28,
  urbanFlattenStrength: 0.55,
  natureBoostStrength: 0.45,
  zoneTransitionSharpness: 0.58,
  zoneInfluenceRadiusScale: 1
}), Ip = "singabldr.map.terrain_preset", Jr = Object.freeze({
  balanced: Object.freeze({
    maxElevation: 10,
    terraceStepVoxels: 0.5,
    noiseFrequency: 28,
    urbanFlattenStrength: 0.55,
    natureBoostStrength: 0.45,
    zoneTransitionSharpness: 0.58,
    zoneInfluenceRadiusScale: 1
  }),
  cinematic: Object.freeze({
    maxElevation: 12,
    terraceStepVoxels: 0.6,
    noiseFrequency: 24,
    urbanFlattenStrength: 0.42,
    natureBoostStrength: 0.68,
    zoneTransitionSharpness: 0.34,
    zoneInfluenceRadiusScale: 1.22
  }),
  arcade: Object.freeze({
    maxElevation: 14,
    terraceStepVoxels: 0.85,
    noiseFrequency: 36,
    urbanFlattenStrength: 0.7,
    natureBoostStrength: 0.56,
    zoneTransitionSharpness: 0.84,
    zoneInfluenceRadiusScale: 0.86
  })
}), si = Object.freeze({
  coarse: 2475184,
  fine: 2936719
}), Sa = /* @__PURE__ */ new WeakMap(), $r = Object.freeze({
  STATUS: "status:update",
  BOARD_REBUILD: "board:rebuild",
  FINE_BUILD_PREFIX: "build:fine"
}), Hr = /* @__PURE__ */ new Map();
let Ta = "";
function me() {
  return typeof performance < "u" && performance ? performance.now() : Date.now();
}
function Te(r) {
  try {
    return r();
  } catch {
    return;
  }
}
function Bp(r, t) {
  const e = String(r || "default");
  Te(() => typeof window.__SINGABLDR_COALESCE == "function" ? (window.__SINGABLDR_COALESCE(e, t), !0) : !1) || Promise.resolve().then(t);
}
function Vi(r, t, e) {
  const n = String(r || "default"), s = { signature: String(t || "") };
  Hr.set(n, s), Bp(n, () => {
    Hr.get(n) === s && (Hr.delete(n), e());
  });
}
function Le(r, t) {
  const e = String(r || ""), n = String(t || ""), i = `${e}\0${n}`;
  i !== Ta && (Ta = i, Vi($r.STATUS, i, () => {
    Te(() => {
      const s = document.getElementById("game-title");
      s && s.textContent !== e && (s.textContent = e);
    }), Te(() => {
      const s = document.getElementById("game-subtitle");
      s && s.textContent !== n && (s.textContent = n);
    });
  }));
}
function Ea() {
  const r = Te(() => document.getElementById("board-select"));
  return Te(() => r ? String(r.value || "").trim() : "") || Pp;
}
function zp() {
  const r = Te(() => document.getElementById("board-select"));
  if (!r) return;
  let t = 0;
  r.addEventListener("change", () => {
    const e = me();
    if (!(e - t < 120)) {
      t = e;
      try {
        if (window.__SINGABLDR_BOARD_SWITCH_MODE === "inplace" && typeof window.__SINGABLDR_REQUEST_BOARD_REBUILD == "function") {
          window.__SINGABLDR_REQUEST_BOARD_REBUILD();
          return;
        }
      } catch {
      }
      try {
        window.location.reload();
      } catch {
      }
    }
  });
}
function Up(r) {
  let t = 1 / 0, e = 1 / 0, n = -1 / 0, i = -1 / 0;
  for (let s = 0; s < r.length; s++) {
    const a = r[s];
    if (!a || a.length < 2) continue;
    const o = Number(a[0]), c = Number(a[1]);
    !Number.isFinite(o) || !Number.isFinite(c) || (o < t && (t = o), o > n && (n = o), c < e && (e = c), c > i && (i = c));
  }
  return Number.isFinite(t) ? { minX: t, minY: e, maxX: n, maxY: i } : null;
}
function Gp(r, t, e) {
  let n = !1;
  for (let i = 0, s = e.length - 1; i < e.length; s = i++) {
    const a = e[i][0], o = e[i][1], c = e[s][0], l = e[s][1];
    o > t != l > t && r < (c - a) * (t - o) / (l - o + 0) + a && (n = !n);
  }
  return n;
}
function Hp(r) {
  const t = Array.isArray(r) ? r : [], e = [];
  for (const n of t) {
    if (!Array.isArray(n) || n.length < 3) continue;
    const i = Up(n);
    i && e.push({ poly: n, bounds: i });
  }
  return function(i, s) {
    for (let a = 0; a < e.length; a++) {
      const o = e[a], c = o.bounds;
      if (!(i < c.minX || i > c.maxX || s < c.minY || s > c.maxY) && Gp(i, s, o.poly))
        return !0;
    }
    return !1;
  };
}
function kp(r, t, e) {
  const n = r.maxLon - r.minLon, i = r.maxLat - r.minLat;
  return {
    gridToLonLat(s, a) {
      const o = r.minLon + (s + 0.5) / t * n, c = r.minLat + (a + 0.5) / e * i;
      return { lon: o, lat: c };
    },
    lonLatToWorld(s, a, o) {
      const c = (s - r.minLon) / n, l = (a - r.minLat) / i, d = (c - 0.5) * t * o, h = (l - 0.5) * e * o;
      return { x: d, z: h };
    }
  };
}
function Op(r) {
  var c, l;
  const t = Te(() => Sa.get(r));
  if (t) return t;
  const e = dm(r), n = fm(r), i = Array.isArray((c = r == null ? void 0 : r.scene) == null ? void 0 : c.polygons) ? r.scene.polygons : [], s = Number.isFinite(Number((l = r == null ? void 0 : r.scene) == null ? void 0 : l.mainPolygonIndex)) ? Math.max(0, Math.floor(Number(r.scene.mainPolygonIndex))) : 0, a = Array.isArray(r == null ? void 0 : r.features) ? r.features : [], o = {
    bounds: e,
    grid: n,
    polygons: i,
    mainPolygonIndex: s,
    features: a,
    polygonTester: Hp(i),
    buildGridCache: /* @__PURE__ */ new Map(),
    poiWorldPositionsCache: /* @__PURE__ */ new Map()
  };
  return Te(() => {
    Sa.set(r, o);
  }), o;
}
function Vp(r, t, e) {
  const n = Number(r), i = Number(t), s = Number(e);
  return `${n}:${i}:${s}`;
}
function Co(r, t) {
  const e = Vp(r.grid.width, r.grid.height, t), n = r.buildGridCache.get(e);
  if (n) return n;
  const i = Math.max(1, Math.floor(r.grid.width / t)), s = Math.max(1, Math.floor(r.grid.height / t)), a = kp(r.bounds, i, s), o = new Float64Array(i), c = new Float64Array(s), l = new Float32Array(i), d = new Float32Array(s);
  for (let u = 0; u < i; u++)
    o[u] = r.bounds.minLon + (u + 0.5) / i * (r.bounds.maxLon - r.bounds.minLon), l[u] = (u - i / 2) * t;
  for (let u = 0; u < s; u++)
    c[u] = r.bounds.minLat + (u + 0.5) / s * (r.bounds.maxLat - r.bounds.minLat), d[u] = (u - s / 2) * t;
  const h = {
    cols: i,
    rows: s,
    max: i * s,
    proj: a,
    lonByCol: o,
    latByRow: c,
    xByCol: l,
    zByRow: d
  };
  return r.buildGridCache.set(e, h), h;
}
function Wp(r, t) {
  var a;
  const e = String(t), n = r.poiWorldPositionsCache.get(e);
  if (n) return n;
  const { proj: i } = Co(r, t), s = [];
  for (const o of r.features) {
    const c = (a = o == null ? void 0 : o.geometry) == null ? void 0 : a.coordinates;
    if (!Array.isArray(c) || c.length < 2) continue;
    const l = Number(c[0]), d = Number(c[1]);
    if (!Number.isFinite(l) || !Number.isFinite(d)) continue;
    const { x: h, z: u } = i.lonLatToWorld(l, d, t);
    s.push({ x: h, z: u });
  }
  return r.poiWorldPositionsCache.set(e, s), s;
}
function qp() {
  const r = new zt({ antialias: !0, alpha: !0, powerPreference: "high-performance" });
  return r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)), r.setSize(window.innerWidth, window.innerHeight), r.domElement.style.position = "fixed", r.domElement.style.inset = "0", r.domElement.style.width = "100%", r.domElement.style.height = "100%", r.domElement.style.zIndex = "0", r.domElement.style.display = "block", r.domElement.style.background = "transparent", document.body.appendChild(r.domElement), r;
}
function Xp() {
  const r = new ue(48, window.innerWidth / window.innerHeight, 0.1, 5e3);
  return r.position.set(420, 520, 420), r.lookAt(0, 0, 0), r;
}
function Yp(r, t, e) {
  const n = Array.isArray(r) ? r.filter((p) => Number.isFinite(p == null ? void 0 : p.x) && Number.isFinite(p == null ? void 0 : p.z)) : [];
  if (!n.length)
    return {
      targetX: t.x,
      targetZ: t.z,
      distance: e
    };
  let i = 1 / 0, s = -1 / 0, a = 1 / 0, o = -1 / 0, c = 0, l = 0;
  for (let p = 0; p < n.length; p++) {
    const x = n[p];
    x.x < i && (i = x.x), x.x > s && (s = x.x), x.z < a && (a = x.z), x.z > o && (o = x.z), c += x.x, l += x.z;
  }
  const d = c / n.length, h = l / n.length, u = Math.max(1, s - i), f = Math.max(1, o - a);
  return {
    targetX: d,
    targetZ: h,
    distance: Math.max(360, Math.min(1120, Math.max(u, f) * 1.55))
  };
}
function jp() {
  const r = new es();
  return r.fog = new Zi(657930, 8e-4), r;
}
function Zp(r) {
  r.add(new vo(16777215, 0.55));
  const t = new _o(16777215, 0.45);
  t.position.set(300, 600, 150), r.add(t);
}
function Jp(r, t, { onChange: e } = {}) {
  const n = {
    target: new T(0, 0, 0),
    distance: 760,
    yaw: -Math.PI / 4.8,
    pitch: 1,
    dragging: !1,
    dragMode: "pan",
    pointerId: null,
    lastX: 0,
    lastY: 0,
    pointers: /* @__PURE__ */ new Map(),
    pinchDistance: 0,
    pinchMidX: 0,
    pinchMidY: 0
  };
  t.style.touchAction = "none", t.addEventListener("contextmenu", (h) => h.preventDefault());
  function i() {
    const h = Math.cos(n.yaw), u = Math.sin(n.yaw), f = Math.cos(n.pitch), p = Math.sin(n.pitch), x = n.target.x + n.distance * f * h, y = n.target.z + n.distance * f * u, g = n.target.y + n.distance * p;
    r.position.set(x, g, y), r.lookAt(n.target);
    try {
      e == null || e();
    } catch {
    }
  }
  function s() {
    n.distance = Math.min(Math.max(n.distance, 180), 1700), n.pitch = Math.min(Math.max(n.pitch, 0.48), 1.38);
  }
  function a(h, u) {
    const p = 0.55 * (n.distance / 760), x = new T(Math.cos(n.yaw + Math.PI / 2), 0, Math.sin(n.yaw + Math.PI / 2)), y = new T(Math.cos(n.yaw), 0, Math.sin(n.yaw));
    n.target.addScaledVector(x, -h * p), n.target.addScaledVector(y, u * p);
  }
  function o(h, u) {
    n.yaw -= h * 85e-4, n.pitch += u * 65e-4, s();
  }
  function c(h) {
    !Number.isFinite(h) || h <= 0 || (n.distance *= h, s());
  }
  function l() {
    const h = Array.from(n.pointers.values());
    if (h.length < 2) return null;
    const u = h[0], f = h[1], p = f.x - u.x, x = f.y - u.y;
    return {
      distance: Math.hypot(p, x),
      midX: (u.x + f.x) * 0.5,
      midY: (u.y + f.y) * 0.5
    };
  }
  t.addEventListener(
    "wheel",
    (h) => {
      h.preventDefault();
      const u = Math.sign(h.deltaY);
      c(u > 0 ? 1.08 : 0.92), i();
    },
    { passive: !1 }
  ), t.addEventListener("pointerdown", (h) => {
    var u, f;
    if (n.pointers.set(h.pointerId, { x: h.clientX, y: h.clientY }), n.pointers.size >= 2) {
      const p = l();
      n.dragging = !1, n.pointerId = null, n.dragMode = "pan", n.pinchDistance = (p == null ? void 0 : p.distance) || 0, n.pinchMidX = (p == null ? void 0 : p.midX) || h.clientX, n.pinchMidY = (p == null ? void 0 : p.midY) || h.clientY, (u = t.setPointerCapture) == null || u.call(t, h.pointerId);
      return;
    }
    n.dragging = !0, n.pointerId = h.pointerId, n.dragMode = h.button === 2 || h.shiftKey || h.altKey ? "orbit" : "pan", n.lastX = h.clientX, n.lastY = h.clientY, (f = t.setPointerCapture) == null || f.call(t, h.pointerId);
  }), t.addEventListener("pointermove", (h) => {
    if (n.pointers.has(h.pointerId) && n.pointers.set(h.pointerId, { x: h.clientX, y: h.clientY }), n.pointers.size >= 2) {
      const p = l();
      if (!p) return;
      n.pinchDistance > 0 && p.distance > 0 && c(n.pinchDistance / p.distance);
      const x = p.midX - n.pinchMidX, y = p.midY - n.pinchMidY;
      n.pinchDistance = p.distance, n.pinchMidX = p.midX, n.pinchMidY = p.midY, a(x, y), i();
      return;
    }
    if (!n.dragging || n.pointerId !== h.pointerId) return;
    const u = h.clientX - n.lastX, f = h.clientY - n.lastY;
    n.lastX = h.clientX, n.lastY = h.clientY, n.dragMode === "orbit" ? o(u, f) : a(u, f), i();
  });
  function d(h) {
    n.pointers.delete(h), n.pointerId === h && (n.dragging = !1, n.pointerId = null), n.pointers.size < 2 && (n.pinchDistance = 0);
  }
  return t.addEventListener("pointerup", (h) => {
    d(h.pointerId);
  }), t.addEventListener("pointercancel", (h) => {
    d(h.pointerId);
  }), s(), i(), {
    get distance() {
      return n.distance;
    },
    setDistance(h) {
      n.distance = Number.isFinite(h) ? h : n.distance, s(), i();
    },
    setTarget(h, u, f = n.target.y) {
      n.target.x = h, n.target.z = u, n.target.y = Number.isFinite(f) ? f : n.target.y, i();
    },
    setAngles(h, u) {
      Number.isFinite(h) && (n.yaw = h), Number.isFinite(u) && (n.pitch = u), s(), i();
    }
  };
}
function $p() {
  return new Se({
    color: si.coarse,
    vertexColors: !0,
    metalness: 0.18,
    roughness: 0.55,
    emissive: 6682,
    emissiveIntensity: 0.9
  });
}
function Qp(r) {
  var d;
  const t = ((d = r == null ? void 0 : r.geography) == null ? void 0 : d.terrain) || {}, e = Number(t.maxElevation), n = Number(t.terraceStepVoxels), i = Number(t.noiseFrequency), s = Number(t.urbanFlattenStrength), a = Number(t.natureBoostStrength), o = Number(t.zoneTransitionSharpness), c = Number(t.zoneInfluenceRadiusScale), l = {
    enabled: t.enabled !== !1,
    heightMap: String(t.heightMap || be.heightMap).trim().toLowerCase() || be.heightMap,
    maxElevation: Number.isFinite(e) ? Math.max(2, Math.min(24, e)) : be.maxElevation,
    terraceStepVoxels: Number.isFinite(n) ? Math.max(0.2, Math.min(2, n)) : be.terraceStepVoxels,
    noiseFrequency: Number.isFinite(i) ? Math.max(10, Math.min(56, i)) : be.noiseFrequency,
    urbanFlattenStrength: Number.isFinite(s) ? Math.max(0, Math.min(1, s)) : be.urbanFlattenStrength,
    natureBoostStrength: Number.isFinite(a) ? Math.max(0, Math.min(1, a)) : be.natureBoostStrength,
    zoneTransitionSharpness: Number.isFinite(o) ? Math.max(0, Math.min(1, o)) : be.zoneTransitionSharpness,
    zoneInfluenceRadiusScale: Number.isFinite(c) ? Math.max(0.65, Math.min(1.75, c)) : be.zoneInfluenceRadiusScale
  };
  return tm(l);
}
function Kp() {
  const r = Te(() => String(window.__SINGABLDR_TERRAIN_PRESET_MODE || "").trim().toLowerCase());
  if (r && Jr[r]) return r;
  const t = Te(() => String(localStorage.getItem(Ip) || "").trim().toLowerCase());
  return t && Jr[t] ? t : "balanced";
}
function tm(r) {
  const t = Kp(), e = Jr[t];
  return e ? {
    ...r,
    ...e
  } : r;
}
const em = Object.freeze([
  "cbd",
  "finance",
  "gateway",
  "central",
  "transport",
  "airport",
  "shopping",
  "nightlife",
  "city",
  "convention"
]), nm = Object.freeze([
  "nature",
  "park",
  "wildlife",
  "island",
  "mangrove",
  "waterfront",
  "bay",
  "river",
  "city_in_nature"
]);
function im(r) {
  if (!Array.isArray(r)) return [];
  const t = [];
  for (let e = 0; e < r.length; e++) {
    const n = String(r[e] || "").trim().toLowerCase();
    n && t.push(n);
  }
  return t;
}
function Aa(r, t) {
  let e = 0;
  for (let n = 0; n < r.length; n++)
    t.includes(r[n]) && (e += 1);
  return e;
}
function rm({ boardDerived: r, boardElements: t, terrainConfig: e }) {
  var f, p;
  const n = (t == null ? void 0 : t.points_of_interest) || {}, i = Object.entries(n);
  if (!i.length) return () => 0;
  const s = r.bounds, a = Math.max(1e-6, s.maxLon - s.minLon), o = Math.max(1e-6, s.maxLat - s.minLat), c = Number.isFinite(e == null ? void 0 : e.zoneTransitionSharpness) ? e.zoneTransitionSharpness : be.zoneTransitionSharpness, l = Number.isFinite(e == null ? void 0 : e.zoneInfluenceRadiusScale) ? e.zoneInfluenceRadiusScale : be.zoneInfluenceRadiusScale, d = 0.9 + c * 2, h = 0.18 + (1 - c) * 0.14, u = [];
  for (let x = 0; x < i.length; x++) {
    const [, y] = i[x], g = ((f = y == null ? void 0 : y.geo) == null ? void 0 : f.coordinates) || ((p = y == null ? void 0 : y.geoOverlay) == null ? void 0 : p.coordinates);
    if (!Array.isArray(g) || g.length < 2) continue;
    const m = Number(g[0]), S = Number(g[1]);
    if (!Number.isFinite(m) || !Number.isFinite(S)) continue;
    const b = String((y == null ? void 0 : y.model) || "").trim().toLowerCase(), w = im(y == null ? void 0 : y.tags), _ = Aa(w, em) + (b === "district" || b === "mall" ? 1 : 0), L = Aa(w, nm) + (b === "park" ? 2 : 0);
    if (_ <= 0 && L <= 0) continue;
    const F = L > _ ? 1 : -1, I = Math.abs(L - _) || 1, G = (F > 0 ? 0.14 : 0.11) * l * (1.2 - c * 0.4);
    u.push({
      lon: m,
      lat: S,
      lonRadius: a * G,
      latRadius: o * G,
      bias: F,
      strength: Math.max(0.3, Math.min(1.25, I * 0.42))
    });
  }
  return u.length ? function(y, g) {
    let m = 0, S = 0;
    for (let L = 0; L < u.length; L++) {
      const F = u[L], I = (y - F.lon) / F.lonRadius, z = (g - F.lat) / F.latRadius, G = I * I + z * z;
      if (G >= 1) continue;
      const A = Math.pow(1 - G, d) * F.strength;
      m += F.bias * A, S += A;
    }
    if (S <= 1e-6) return 0;
    const b = Math.max(-1, Math.min(1, m / S));
    if (Math.abs(b) <= h) return 0;
    const w = (Math.abs(b) - h) / Math.max(1e-4, 1 - h), _ = Math.pow(Math.max(0, Math.min(1, w)), 0.78 + c * 0.9);
    return b < 0 ? -_ : _;
  } : () => 0;
}
function sm(r) {
  return r - Math.floor(r);
}
function Oi(r, t, e) {
  const n = Math.sin(r * 127.1 + t * 311.7 + e * 0.017) * 43758.5453123;
  return sm(n);
}
function La(r) {
  const t = Math.max(0, Math.min(1, r));
  return t * t * (3 - 2 * t);
}
function kr(r, t, e) {
  return r + (t - r) * e;
}
function am(r, t, e) {
  const n = Math.floor(r), i = Math.floor(t), s = n + 1, a = i + 1, o = La(r - n), c = La(t - i), l = Oi(n, i, e), d = Oi(s, i, e), h = Oi(n, a, e), u = Oi(s, a, e), f = kr(l, d, o), p = kr(h, u, o);
  return kr(f, p, c);
}
function Xi(r, t, e) {
  let n = 0, i = 0.6, s = 1, a = 0;
  for (let o = 0; o < 4; o++)
    n += am(r * s, t * s, e + o * 31) * i, a += i, i *= 0.5, s *= 2;
  return a > 0 ? n / a : 0;
}
function om(r, t) {
  const e = Math.max(0.2, t);
  return Math.round(r / e) * e;
}
function cm({ lon: r, lat: t, terrainConfig: e, terrainBias: n, voxelSize: i }) {
  const s = i * 1.6;
  if (!(e != null && e.enabled) || e.heightMap !== "perlin")
    return { y: i * 0.8, scaleY: 1, colorMix: 0.4 };
  const a = r * e.noiseFrequency, o = t * e.noiseFrequency, c = Xi(a, o, 97), l = Xi(a * 2.2, o * 2.2, 241), d = 1 - Math.abs(c * 2 - 1), h = Math.max(0, Math.min(1, c * 0.65 + d * 0.2 + l * 0.15)), u = n < 0 ? 1 - Math.abs(n) * e.urbanFlattenStrength : 1, f = n > 0 ? 1 + n * e.natureBoostStrength : 1, p = Math.max(0.28, Math.min(1.85, u * f)), x = om(
    h * e.maxElevation * 0.36 * p,
    e.terraceStepVoxels
  ), y = Math.max(i * 1.1, Math.min(i * (1 + e.maxElevation * 0.42), s + x * i));
  return {
    y: y * 0.5,
    scaleY: y / s,
    colorMix: Math.max(0, Math.min(1, h * (0.9 + p * 0.14)))
  };
}
function lm(r, t, e) {
  const n = new at(r), i = new at(t);
  return n.lerp(i, Math.max(0, Math.min(1, e)));
}
function Ra({ boardDerived: r, proj: t, voxelSize: e, waterLevel: n }) {
  const i = Array.isArray(r == null ? void 0 : r.polygons) ? r.polygons : [];
  if (!i.length || !t || typeof t.lonLatToWorld != "function") return null;
  const s = new Yt();
  s.name = "terrain-surface-fallback";
  const a = Number.isFinite(r == null ? void 0 : r.mainPolygonIndex) ? r.mainPolygonIndex : 0, o = Number.isFinite(n) ? n : -2, c = Math.max(e * 3.2, 5.5), d = o + c * 0.5 + e * 1.18, h = Math.max(e * 1.35, 1.8);
  for (let u = 0; u < i.length; u++) {
    const f = i[u];
    if (!Array.isArray(f) || f.length < 3) continue;
    const p = [];
    for (let w = 0; w < f.length; w++) {
      const _ = f[w];
      if (!Array.isArray(_) || _.length < 2) continue;
      const L = Number(_[0]), F = Number(_[1]);
      if (!Number.isFinite(L) || !Number.isFinite(F)) continue;
      const I = t.lonLatToWorld(L, F, e);
      p.push(new J(I.x, I.z));
    }
    if (p.length < 3) continue;
    const x = u === a, y = new tr(p), g = new hi(y, {
      depth: h,
      bevelEnabled: !1,
      steps: 1,
      curveSegments: 2
    }), m = g.getAttribute("position");
    if (m) {
      for (let w = 0; w < m.count; w++) {
        const _ = m.getX(w), L = m.getY(w), F = m.getZ(w), I = Xi(_ * 0.038, L * 0.038, 509 + u * 13), z = Xi(_ * 0.091, L * 0.091, 883 + u * 17), G = (I * 0.72 + z * 0.28) * e * (x ? 1.42 : 1.18);
        m.setZ(w, F + G);
      }
      m.needsUpdate = !0, g.computeVertexNormals();
    }
    const S = new Se({
      color: x ? 7313990 : 6128704,
      roughness: 0.8,
      metalness: 0.06,
      emissive: x ? 1318669 : 1121034,
      emissiveIntensity: 0.22,
      side: 2
    }), b = new $t(g, S);
    b.name = x ? "terrain-surface:main" : `terrain-surface:island-${u}`, b.rotation.x = -Math.PI * 0.5, b.position.y = d, s.add(b);
  }
  return s.children.length > 0 ? s : null;
}
function hm(r) {
  return r === "fine" ? si.fine : si.coarse;
}
async function Ca({
  name: r,
  boardDerived: t,
  terrainBiasResolver: e,
  voxelSize: n,
  terrainConfig: i,
  onProgress: s,
  signal: a
}) {
  const o = Co(t, n), c = o.cols, l = o.rows, d = o.max, h = o.proj, u = t.polygonTester, f = new ke(n, n * 1.6, n), p = $p();
  p.color = new at(hm(r));
  const x = new Ji(f, p, d);
  x.name = r, x.instanceMatrix.setUsage(35048), x.count = 0, x.frustumCulled = !1;
  const y = () => {
    var L, F, I;
    try {
      (F = (L = x.geometry) == null ? void 0 : L.dispose) == null || F.call(L);
    } catch {
    }
    try {
      const z = x.material;
      Array.isArray(z) ? z.forEach((G) => {
        var N;
        return (N = G == null ? void 0 : G.dispose) == null ? void 0 : N.call(G);
      }) : (I = z == null ? void 0 : z.dispose) == null || I.call(z);
    } catch {
    }
  }, g = new Rt(), m = si.coarse, S = r === "fine" ? 8190415 : 6741699;
  let b = 0, w = 0;
  const _ = me();
  try {
    for (let L = 0; L < l; L++) {
      let F = me();
      for (let I = 0; I < c; I++) {
        if (a != null && a.aborted) throw new Error("aborted");
        const z = o.lonByCol[I], G = o.latByRow[L];
        if (!u(z, G)) {
          w++;
          continue;
        }
        const N = o.xByCol[I], A = o.zByRow[L], D = cm({
          lon: z,
          lat: G,
          terrainConfig: i,
          terrainBias: (e == null ? void 0 : e(z, G)) || 0,
          voxelSize: n
        });
        g.position.set(N, D.y, A), g.scale.set(1, D.scaleY, 1), g.updateMatrix(), x.setMatrixAt(b, g.matrix), x.setColorAt(b, lm(m, S, D.colorMix)), b++, w++, me() - F > ba && (x.count = b, x.instanceMatrix.needsUpdate = !0, s == null || s({
          phase: r,
          processed: w,
          total: d,
          visible: b,
          elapsedMs: Math.round(me() - _)
        }), await new Promise((P) => requestAnimationFrame(P)), F = me());
      }
      me() - F > ba && (x.count = b, x.instanceMatrix.needsUpdate = !0, s == null || s({
        phase: r,
        processed: w,
        total: d,
        visible: b,
        elapsedMs: Math.round(me() - _)
      }), await new Promise((I) => requestAnimationFrame(I)));
    }
    return x.count = b, x.instanceMatrix.needsUpdate = !0, x.instanceColor && (x.instanceColor.needsUpdate = !0), s == null || s({
      phase: r,
      processed: d,
      total: d,
      visible: b,
      elapsedMs: Math.round(me() - _),
      done: !0
    }), { mesh: x, cols: c, rows: l, proj: h };
  } catch (L) {
    throw y(), L;
  }
}
function um(r, t) {
  const e = new Yt();
  e.name = "poi";
  const n = new kd(t * 0.9, 16, 16), i = new Se({ color: 16729943, emissive: 2228224, emissiveIntensity: 0.6 });
  for (const s of r || []) {
    const a = Number(s == null ? void 0 : s.x), o = Number(s == null ? void 0 : s.z);
    if (!Number.isFinite(a) || !Number.isFinite(o)) continue;
    const c = new $t(n, i);
    c.position.set(a, t * 2, o), e.add(c);
  }
  return e;
}
function dm(r) {
  var a;
  const t = (a = r == null ? void 0 : r.scene) == null ? void 0 : a.bounds, e = Number(t == null ? void 0 : t.minLon), n = Number(t == null ? void 0 : t.maxLon), i = Number(t == null ? void 0 : t.minLat), s = Number(t == null ? void 0 : t.maxLat);
  if (![e, n, i, s].every(Number.isFinite))
    throw new Error("invalid_bounds");
  return { minLon: e, maxLon: n, minLat: i, maxLat: s };
}
function fm(r) {
  var s;
  const t = (s = r == null ? void 0 : r.scene) == null ? void 0 : s.grid, e = Number(t == null ? void 0 : t.width), n = Number(t == null ? void 0 : t.height), i = Number(t == null ? void 0 : t.voxelSize);
  if (![e, n, i].every(Number.isFinite)) throw new Error("invalid_grid");
  return { width: e, height: n, voxelSize: i };
}
function pm() {
  try {
    return new AbortController();
  } catch {
    return null;
  }
}
async function mm() {
  zp(), Le("Loading…", "Fetching board data");
  const r = qp(), t = Xp(), e = jp();
  Zp(e);
  let n = !1, i = !1, s = 0, a = null;
  function o() {
    if (a != null) {
      try {
        clearTimeout(a);
      } catch {
      }
      a = null;
    }
  }
  function c() {
    o(), i && (a = setTimeout(() => {
      if (a = null, !i) return;
      if (me() - s > 180) {
        i = !1;
        return;
      }
      c();
    }, 120));
  }
  function l(N) {
    N === "continuous" && (i = !0, s = me(), c()), Vi("render", String(i), () => {
      n || (n = !0, requestAnimationFrame((A) => {
        var D, P, C, k;
        n = !1, F(), (P = (D = y == null ? void 0 : y.userData) == null ? void 0 : D.update) == null || P.call(D, A), (C = p == null ? void 0 : p.update) == null || C.call(p, A), r.render(e, t), (i || p != null && p.animated || (k = y == null ? void 0 : y.userData) != null && k.animated) && l();
      }));
    });
  }
  const d = Jp(t, r.domElement, {
    onChange: () => l("continuous")
  });
  let h = "coarse", u = null, f = null, p = null, x = null, y = null, g = null, m = 0, S = !1, b = "", w = 0;
  function _() {
    var N;
    o();
    try {
      (N = g == null ? void 0 : g.abort) == null || N.call(g);
    } catch {
    }
    return g = pm(), g ? g.signal : null;
  }
  function L() {
    if (u != null && u.group) {
      try {
        e.remove(u.group);
      } catch {
      }
      Kn(u.group);
    }
    if (f != null && f.group) {
      try {
        e.remove(f.group);
      } catch {
      }
      Kn(f.group);
    }
    if (x) {
      try {
        e.remove(x);
      } catch {
      }
      Kn(x);
    }
    if (y) {
      try {
        e.remove(y);
      } catch {
      }
      Kn(y);
    }
    if (p != null && p.group) {
      try {
        e.remove(p.group);
      } catch {
      }
      Kn(p.group);
    }
    u = null, f = null, p = null, x = null, y = null, h = "coarse";
  }
  function F() {
    const N = d.distance, D = (h === "fine" ? N < Np : N < Fp) && f ? "fine" : "coarse";
    D !== h && (h = D, u != null && u.group && (u.group.visible = h === "coarse"), f != null && f.group && (f.group.visible = h === "fine"), l());
  }
  function I(N) {
    const A = N.total ? Math.round(N.processed / N.total * 100) : 0, D = `${String(N.phase || "")}|${A}|${Number(N.visible || 0)}|${!!N.done}`, P = me();
    !N.done && D === b && P - w < 120 || !N.done && P - w < 66 || (b = D, w = P, Le("Generating Voxels…", `${N.phase} • ${A}% • visible=${N.visible ?? 0} • ${N.elapsedMs ?? 0}ms`), l());
  }
  async function z() {
    var tt, ct, et, E, M, V, W, rt;
    const N = ++m, A = Ea();
    L();
    const D = _();
    Le("Loading…", `Fetching board data (${A})`);
    const [P, C] = await Promise.all([
      ga({ file: A, signal: D }),
      ga({ file: "singabldr.elements.v2.json", signal: D })
    ]);
    if (N !== m) throw new Error("stale_build");
    const k = Op(P), Y = k.bounds, X = k.grid, it = Number((ct = (tt = P == null ? void 0 : P.geography) == null ? void 0 : tt.water) == null ? void 0 : ct.level);
    let K = !1;
    const lt = Qp(P), pt = rm({ boardDerived: k, boardElements: C, terrainConfig: lt });
    y = Cp({
      board: P,
      grid: X,
      voxelSize: X.voxelSize
    }), y && (e.add(y), (E = (et = y == null ? void 0 : y.userData) == null ? void 0 : et.setFallbackLandMode) == null || E.call(et, !1)), Le("Generating Voxels…", "coarse (fast start)");
    const H = X.voxelSize * Dp, Tt = await Ca({
      name: "coarse",
      boardDerived: k,
      terrainBiasResolver: pt,
      voxelSize: H,
      terrainConfig: lt,
      onProgress: I,
      signal: D
    });
    if (N !== m) throw new Error("stale_build");
    if (u = { voxelSize: H, proj: Tt.proj, group: new Yt() }, u.group.add(Tt.mesh), (((M = Tt == null ? void 0 : Tt.mesh) == null ? void 0 : M.count) || 0) <= 0) {
      const ot = Ra({
        boardDerived: k,
        proj: Tt.proj,
        voxelSize: H,
        waterLevel: it
      });
      ot && (u.group.add(ot), K = !0, Le("Generating Voxels…", "coarse fallback terrain active"));
    }
    K && ((W = (V = y == null ? void 0 : y.userData) == null ? void 0 : V.setFallbackLandMode) == null || W.call(V, !0)), e.add(u.group), x = um(Wp(k, H), H), e.add(x), p = Ap({
      boardElements: C,
      boardDerived: k,
      voxelSize: H,
      proj: Tt.proj
    }), e.add(p.group);
    const At = (Y.minLon + Y.maxLon) / 2, mt = (Y.minLat + Y.maxLat) / 2, ht = Tt.proj.lonLatToWorld(At, mt, H), Et = Yp(
      (rt = p == null ? void 0 : p.focusPoints) != null && rt.length ? p.focusPoints : p == null ? void 0 : p.worldPoints,
      { x: ht.x, z: ht.z },
      Math.max(420, Math.min(980, Math.max(X.width, X.height) * 1.15))
    ), Mt = ht.x * 0.32 + Et.targetX * 0.68, wt = ht.z * 0.32 + Et.targetZ * 0.68, j = Math.max(420, Math.min(980, Et.distance));
    d.setAngles(-Math.PI / 4.4, 0.98), d.setTarget(Mt, wt), d.setDistance(j), l(), p != null && p.animated && l("continuous"), Le("Generating Voxels…", "fine (building in background)");
    const $ = X.voxelSize;
    Vi(`${$r.FINE_BUILD_PREFIX}:${A}`, String($), async () => {
      var ot, bt, ft;
      try {
        const R = await Ca({
          name: "fine",
          boardDerived: k,
          terrainBiasResolver: pt,
          voxelSize: $,
          terrainConfig: lt,
          onProgress: I,
          signal: D
        });
        if (N !== m) return;
        if (f = { voxelSize: $, proj: R.proj, group: new Yt() }, f.group.add(R.mesh), (((ot = R == null ? void 0 : R.mesh) == null ? void 0 : ot.count) || 0) <= 0) {
          const Q = Ra({
            boardDerived: k,
            proj: R.proj,
            voxelSize: $,
            waterLevel: it
          });
          Q && (f.group.add(Q), K = !0);
        }
        K && ((ft = (bt = y == null ? void 0 : y.userData) == null ? void 0 : bt.setFallbackLandMode) == null || ft.call(bt, !0)), f.group.visible = !1, e.add(f.group);
        const Z = (P == null ? void 0 : P.subtitle) || "Geospatial Voxel World";
        Le(
          (P == null ? void 0 : P.name) || "Singabldr",
          K ? `${Z} • terrain fallback active` : Z
        ), l();
      } catch (R) {
        if (N !== m) return;
        Le("Singabldr", "Fine LOD build failed; using coarse."), l(), console.warn("fine build failed", R);
      }
    });
  }
  function G() {
    const N = Ea();
    Vi($r.BOARD_REBUILD, N, () => {
      z().catch((A) => {
        Le("Error", A instanceof Error ? A.message : "failed_to_rebuild");
      });
    });
  }
  try {
    await z();
  } catch (N) {
    Le("Error", N instanceof Error ? N.message : "failed_to_init"), console.error(N), _();
  }
  Te(() => {
    S || (S = !0, window.__SINGABLDR_REQUEST_BOARD_REBUILD = G);
  }), l(), window.addEventListener("resize", () => {
    r.setSize(window.innerWidth, window.innerHeight), t.aspect = window.innerWidth / window.innerHeight, t.updateProjectionMatrix(), l();
  });
}
mm();
