// Cordée : fichier assemblé (serveur, interface, polices). Ne pas modifier à la main.
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/qrcode/lib/can-promise.js
var require_can_promise = __commonJS({
  "node_modules/qrcode/lib/can-promise.js"(exports, module) {
    module.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});

// node_modules/qrcode/lib/core/utils.js
var require_utils = __commonJS({
  "node_modules/qrcode/lib/core/utils.js"(exports) {
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = __commonJS({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module.exports = BitBuffer;
  }
});

// node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = __commonJS({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module.exports = BitMatrix;
  }
});

// node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = __commonJS({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});

// node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = __commonJS({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});

// node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = __commonJS({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module2 = data.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports.applyMask(p, data);
        const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
        exports.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});

// node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = __commonJS({
  "node_modules/qrcode/lib/core/galois-field.js"(exports) {
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});

// node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = __commonJS({
  "node_modules/qrcode/lib/core/polynomial.js"(exports) {
    var GF = require_galois_field();
    exports.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});

// node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = __commonJS({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module.exports = ReedSolomonEncoder;
  }
});

// node_modules/qrcode/lib/core/version-check.js
var require_version_check = __commonJS({
  "node_modules/qrcode/lib/core/version-check.js"(exports) {
    exports.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});

// node_modules/qrcode/lib/core/regex.js
var require_regex = __commonJS({
  "node_modules/qrcode/lib/core/regex.js"(exports) {
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});

// node_modules/qrcode/lib/core/mode.js
var require_mode = __commonJS({
  "node_modules/qrcode/lib/core/mode.js"(exports) {
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/version.js
var require_version = __commonJS({
  "node_modules/qrcode/lib/core/version.js"(exports) {
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});

// node_modules/qrcode/lib/core/format-info.js
var require_format_info = __commonJS({
  "node_modules/qrcode/lib/core/format-info.js"(exports) {
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});

// node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = __commonJS({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module.exports = NumericData;
  }
});

// node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = __commonJS({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module.exports = AlphanumericData;
  }
});

// node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = __commonJS({
  "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module.exports = ByteData;
  }
});

// node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = __commonJS({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module.exports = KanjiData;
  }
});

// node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = __commonJS({
  "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module !== "undefined") {
      module.exports = dijkstra;
    }
  }
});

// node_modules/qrcode/lib/core/segments.js
var require_segments = __commonJS({
  "node_modules/qrcode/lib/core/segments.js"(exports) {
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path.length - 1; i++) {
        optimizedSegs.push(graph.table[path[i]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data) {
      return exports.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});

// node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/qrcode/lib/core/qrcode.js"(exports) {
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});

// node_modules/qrcode/lib/renderer/utils.js
var require_utils2 = __commonJS({
  "node_modules/qrcode/lib/renderer/utils.js"(exports) {
    function hex2rgba(hex) {
      if (typeof hex === "number") {
        hex = hex.toString();
      }
      if (typeof hex !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
          return [c, c];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports.getOptions = function getOptions(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
      const size = qr.modules.size;
      const data = qr.modules.data;
      const scale = exports.getScale(size, opts);
      const symbolSize = Math.floor((size + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i = 0; i < symbolSize; i++) {
        for (let j = 0; j < symbolSize; j++) {
          let posDst = (i * symbolSize + j) * 4;
          let pxColor = opts.color.light;
          if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i - scaledMargin) / scale);
            const jSrc = Math.floor((j - scaledMargin) / scale);
            pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});

// node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = __commonJS({
  "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
    var Utils = require_utils2();
    function clearCanvas(ctx, canvas, size) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size;
      canvas.width = size;
      canvas.style.height = size + "px";
      canvas.style.width = size + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size, size);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});

// node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = __commonJS({
  "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
    var Utils = require_utils2();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x, y) {
      let str = cmd + x;
      if (typeof y !== "undefined") str += " " + y;
      return str;
    }
    function qrToPath(data, size, margin) {
      let path = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i = 0; i < data.length; i++) {
        const col = Math.floor(i % size);
        const row = Math.floor(i / size);
        if (!col && !newRow) newRow = true;
        if (data[i]) {
          lineLength++;
          if (!(i > 0 && col > 0 && data[i - 1])) {
            path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path;
    }
    exports.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});

// node_modules/qrcode/lib/browser.js
var require_browser = __commonJS({
  "node_modules/qrcode/lib/browser.js"(exports) {
    var canPromise = require_can_promise();
    var QRCode2 = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text2, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text2;
          text2 = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text2;
            text2 = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text2 = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text2;
          text2 = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data = QRCode2.create(text2, opts);
            resolve(renderFunc(data, canvas, opts));
          } catch (e) {
            reject(e);
          }
        });
      }
      try {
        const data = QRCode2.create(text2, opts);
        cb(null, renderFunc(data, canvas, opts));
      } catch (e) {
        cb(e);
      }
    }
    exports.create = QRCode2.create;
    exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports.toString = renderCanvas.bind(null, function(data, _, opts) {
      return SvgRenderer.render(data, opts);
    });
  }
});

// src/worker.js
var import_qrcode = __toESM(require_browser(), 1);
import { DurableObject } from "cloudflare:workers";
var EXT = { mp3: "audio/mpeg", m4a: "audio/mp4", aac: "audio/aac", wav: "audio/wav", flac: "audio/flac" };
var CHUNK = 1024 * 1024;
var DAY = 864e5;
var ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";
var text = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
var json = (status, body) => Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
function randomCode(n) {
  let out = "";
  while (out.length < n) {
    for (const b of crypto.getRandomValues(new Uint8Array(n * 2))) {
      if (b < 256 - 256 % ALPHABET.length && out.length < n) out += ALPHABET[b % ALPHABET.length];
    }
  }
  return out;
}
async function sameSecret(a, b) {
  const h = (s) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(s)));
  return crypto.subtle.timingSafeEqual(await h(a), await h(b));
}
var failures = [];
var worker_default = {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;
    const room = (code) => env.ROOMS.get(env.ROOMS.idFromName(code));
    try {
      if (req.method === "POST" && p === "/api/rooms") {
        if (!env.CREATE_CODE) return json(503, { error: "Il manque le secret CREATE_CODE dans les paramètres Cloudflare." });
        failures = failures.filter((t) => t > Date.now() - 6e4);
        if (failures.length >= 20) return json(429, { error: "Trop d’essais. Attends une minute." });
        const raw = await req.text();
        if (raw.length > 4096) return json(413, { error: "Requête trop longue." });
        const body = JSON.parse(raw);
        if (!await sameSecret(body.createCode ?? "", env.CREATE_CODE)) {
          failures.push(Date.now());
          return json(403, { error: "Code de création incorrect." });
        }
        const code = randomCode(8);
        await room(code).create(text(body.name, 40) || "Notre cordée");
        return json(201, { code });
      }
      const m = p.match(/^\/(?:api\/rooms|media|ws)\/([a-z0-9]{8})(?:\/|$)/);
      if (m) return await room(m[1]).fetch(req);
      if (p === "/api/qr" && req.method === "GET") {
        const svg = await import_qrcode.default.toString((url.searchParams.get("d") || "").slice(0, 300) || " ", { type: "svg", margin: 1 });
        return new Response(svg, { headers: { "Content-Type": "image/svg+xml", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'" } });
      }
      return json(404, { error: "Introuvable" });
    } catch (e) {
      console.error(e);
      return json(400, { error: "Requête invalide" });
    }
  }
};
var Room = class extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.people = /* @__PURE__ */ new Map();
    this.waiting = /* @__PURE__ */ new Set();
    this.pending = 0;
    this.playing = this.loading = this.sing = false;
    this.idle = false;
    this.startedAt = this.epoch = this.failed = this.asked = 0;
    this.endTimer = this.startTimer = this.sweep = null;
    ctx.blockConcurrencyWhile(async () => {
      const saved = await ctx.storage.get("room");
      this.exists = !!saved;
      Object.assign(this, { name: "", queue: [], cur: null, pos: 0, ...saved });
      if (!saved) return;
      const known = new Set(this.queue.map((q) => q.id));
      for (const { track } of this.sql.exec("SELECT DISTINCT track FROM chunks").toArray()) {
        if (!known.has(track)) this.sql.exec("DELETE FROM chunks WHERE track = ?", track);
      }
    });
  }
  async create(name) {
    this.sql.exec("CREATE TABLE IF NOT EXISTS chunks (track TEXT, n INTEGER, data BLOB, PRIMARY KEY (track, n))");
    this.exists = true;
    this.name = name;
    this.save();
    await this.keep();
  }
  save() {
    const { name, queue, cur } = this;
    this.ctx.storage.put("room", { name, queue, cur, pos: this.position(), idle: this.idle || this.playing || this.loading });
  }
  // Le salon s'efface tout seul après KEEP_DAYS sans visite
  keep() {
    return this.ctx.storage.setAlarm(Date.now() + Number(this.env.KEEP_DAYS || 30) * DAY);
  }
  async alarm() {
    if (this.people.size) return this.keep();
    await this.ctx.storage.deleteAll();
    this.exists = false;
    this.ctx.abort("salon expiré");
  }
  async fetch(req) {
    if (!this.exists) return json(404, { error: "Ce salon n’existe pas ou a expiré." });
    const p = new URL(req.url).pathname;
    if (p.startsWith("/ws/")) {
      if (req.headers.get("Upgrade") !== "websocket") return json(426, { error: "WebSocket attendu" });
      const [client, server] = Object.values(new WebSocketPair());
      server.accept();
      this.connect(server);
      return new Response(null, { status: 101, webSocket: client });
    }
    const media = p.match(/^\/media\/[a-z0-9]{8}\/([0-9a-f-]{36})$/);
    if (media && req.method === "GET") return this.media(media[1]);
    if (/\/tracks$/.test(p) && req.method === "POST") return this.upload(req);
    if (/^\/api\/rooms\/[a-z0-9]{8}$/.test(p) && req.method === "GET") {
      return json(200, { name: this.name, people: [...this.people.values()].map((x) => x.name) });
    }
    return json(404, { error: "Introuvable" });
  }
  // --- Morceaux ---------------------------------------------------------------
  media(id) {
    const track = this.queue.find((q) => q.id === id);
    if (!track) return json(404, { error: "Morceau introuvable" });
    let n = 0;
    const stream = new ReadableStream({
      pull: (c) => {
        const row = this.sql.exec("SELECT data FROM chunks WHERE track = ? AND n = ?", id, n++).toArray()[0];
        if (row) c.enqueue(new Uint8Array(row.data));
        else c.close();
      }
    });
    return new Response(stream.pipeThrough(new FixedLengthStream(track.size)), {
      headers: { "Content-Type": EXT[track.ext], "Cache-Control": "private, max-age=86400", "X-Content-Type-Options": "nosniff" }
    });
  }
  async upload(req) {
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer /, "");
    const person = [...this.people.values()].find((p) => p.token === token);
    if (!person) return json(403, { error: "Rejoins le salon avant d’ajouter un morceau." });
    let title;
    try {
      title = text(decodeURIComponent(req.headers.get("X-Title") || ""), 200);
    } catch {
      title = "";
    }
    const ext = title.includes(".") ? title.split(".").pop().toLowerCase() : "";
    if (!Object.hasOwn(EXT, ext)) return json(415, { error: "Format non pris en charge. Utilise MP3, M4A, AAC, WAV ou FLAC." });
    const size = Number(req.headers.get("Content-Length"));
    const maxFile = Number(this.env.MAX_FILE_MB || 60), maxRoom = Number(this.env.MAX_ROOM_MB || 1e3);
    if (!(size > 0) || !req.body) return json(411, { error: "Fichier vide." });
    if (size > maxFile * 1048576) return json(413, { error: `Fichier trop lourd (${maxFile} Mo maximum).` });
    if (this.queue.reduce((s, q) => s + q.size, 0) + this.pending + size > maxRoom * 1048576) {
      return json(413, { error: "Le salon est plein. Retire des morceaux." });
    }
    const id = crypto.randomUUID();
    this.pending += size;
    try {
      const block = new Uint8Array(CHUNK);
      let fill = 0, n = 0, got = 0;
      const flush = () => {
        if (fill) this.sql.exec("INSERT INTO chunks (track, n, data) VALUES (?, ?, ?)", id, n++, block.slice(0, fill).buffer);
        fill = 0;
      };
      for await (const part of req.body) {
        got += part.length;
        if (got > size) throw new Error("taille dépassée");
        for (let i = 0; i < part.length; ) {
          const k = Math.min(CHUNK - fill, part.length - i);
          block.set(part.subarray(i, i + k), fill);
          fill += k;
          i += k;
          if (fill === CHUNK) flush();
        }
      }
      flush();
      if (got !== size) throw new Error("envoi incomplet");
    } catch (e) {
      console.error("Envoi", e.message);
      this.sql.exec("DELETE FROM chunks WHERE track = ?", id);
      return json(400, { error: "Envoi interrompu ou stockage plein. Réessaie." });
    } finally {
      this.pending -= size;
    }
    this.queue.push({ id, title: title.slice(0, -ext.length - 1) || "Sans titre", ext, by: person.name, size, duration: 0 });
    if (!this.cur && !this.playing && !this.loading && this.queue.length === 1) this.cur = id;
    this.changed();
    return json(201, { id });
  }
  // --- Lecture synchronisée ------------------------------------------------------
  position() {
    return this.playing ? Math.max(0, Date.now() - this.startedAt) : this.pos;
  }
  state() {
    const { name, queue, cur, pos, playing, loading, startedAt, epoch, idle, sing } = this;
    return { t: "state", name, queue, cur, pos, playing, loading, startedAt, epoch, idle, sing };
  }
  send(ws, msg) {
    try {
      ws.send(JSON.stringify(msg));
    } catch {
    }
  }
  broadcast(msg, except) {
    for (const p of this.people.values()) if (p.id !== except) this.send(p.ws, msg);
  }
  changed() {
    this.broadcast(this.state());
    this.save();
  }
  clearTimers() {
    clearTimeout(this.endTimer);
    clearTimeout(this.startTimer);
  }
  // Chacun charge le morceau ; la lecture part quand tout le monde est prêt
  prepare(id, pos = 0) {
    this.clearTimers();
    Object.assign(this, { cur: id, pos, playing: false, loading: true, idle: false, epoch: this.epoch + 1, failed: 0 });
    this.waiting = new Set(this.people.keys());
    this.asked = this.waiting.size;
    this.startTimer = setTimeout(() => this.start(), 3e4);
    this.changed();
  }
  start() {
    if (!this.loading) return;
    this.clearTimers();
    this.loading = false;
    this.playing = true;
    this.startedAt = Date.now() + 500 - this.pos;
    this.scheduleEnd();
    this.changed();
  }
  scheduleEnd() {
    clearTimeout(this.endTimer);
    const track = this.queue.find((q) => q.id === this.cur);
    if (this.playing && track?.duration) {
      this.endTimer = setTimeout(() => this.next(), Math.max(0, this.startedAt + track.duration * 1e3 - Date.now()));
    }
  }
  pause() {
    const pos = this.position();
    this.clearTimers();
    Object.assign(this, { pos, playing: false, loading: false });
    this.changed();
  }
  next() {
    const following = this.queue[this.queue.findIndex((q) => q.id === this.cur) + 1];
    if (following) return this.prepare(following.id);
    this.clearTimers();
    Object.assign(this, { cur: null, pos: 0, playing: false, loading: false });
    this.changed();
  }
  ready(p, m) {
    if (m.epoch !== this.epoch) return;
    const track = this.queue.find((q) => q.id === this.cur);
    const d = Number(m.duration);
    if (track && !track.duration && d > 0 && d < 6 * 3600) {
      track.duration = d;
      if (this.playing) {
        this.scheduleEnd();
        this.changed();
      }
    }
    if (!this.loading || !this.waiting.delete(p.id)) return;
    if (m.failed) this.failed++;
    if (!this.waiting.size) {
      if (this.failed >= this.asked) {
        this.pause();
        return this.broadcast({ t: "notice", text: "Ce morceau est illisible. Essaie un fichier MP3 ou M4A." });
      }
      this.start();
    } else if (!m.failed) {
      clearTimeout(this.startTimer);
      this.startTimer = setTimeout(() => this.start(), 6e3);
    }
  }
  control(m, me) {
    const track = this.queue.find((q) => q.id === (m.id ?? this.cur));
    switch (m.op) {
      case "play":
        if (this.playing || this.loading) return;
        if (track) return this.prepare(track.id, this.pos);
        if (this.queue[0]) this.prepare(this.queue[0].id);
        return;
      case "pause":
        this.idle = false;
        return this.pause();
      case "resume":
        if (!this.playing && !this.loading && this.idle && track && Number(m.pos) >= 0) this.prepare(track.id, Number(m.pos));
        return;
      case "next":
        return this.next();
      case "select":
        if (track) this.prepare(track.id);
        return;
      case "seek": {
        const pos = Number(m.pos);
        if (!track?.duration || !(pos >= 0)) return;
        const target = Math.max(0, Math.min(pos, track.duration * 1e3 - 1e3));
        if (this.playing || this.loading) return this.prepare(track.id, target);
        this.pos = target;
        return this.changed();
      }
      case "remove":
        if (!track || !m.id) return;
        if (this.cur === track.id) this.next();
        this.queue = this.queue.filter((q) => q !== track);
        this.sql.exec("DELETE FROM chunks WHERE track = ?", track.id);
        return this.changed();
      case "sing":
        this.sing = !!m.on;
        return this.changed();
    }
  }
  // --- Participants ------------------------------------------------------------------
  connect(ws) {
    let me = null, joining = false;
    const seen = () => {
      if (me) me.seen = Date.now();
    };
    const helloTimer = setTimeout(() => {
      if (!me) ws.close(1008);
    }, 1e4);
    ws.addEventListener("message", async (e) => {
      if (typeof e.data !== "string" || e.data.length > 65536) return;
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (!m || typeof m !== "object") return;
      seen();
      if (m.t === "time") return this.send(ws, { t: "time", c: m.c, s: Date.now() });
      if (m.t === "hello" && !joining) {
        joining = true;
        const key = text(m.key, 64);
        const ice = await this.iceServers();
        if (ws.readyState !== 1) return;
        for (const p of [...this.people.values()]) if (key && p.key === key) {
          this.leave(p);
          p.ws.close(4e3);
        }
        const max = Number(this.env.MAX_PEOPLE || 8);
        if (this.people.size >= max) {
          this.send(ws, { t: "refused", text: `Le salon est complet (${max} personnes).` });
          return ws.close(1008);
        }
        me = { id: crypto.randomUUID(), token: crypto.randomUUID(), key, name: text(m.name, 20) || "Anonyme", mic: false, speaking: false, ws, seen: Date.now() };
        const people = [...this.people.values()].map(({ id, name, mic, speaking, open }) => ({ id, name, mic, speaking, open }));
        this.people.set(me.id, me);
        this.keep();
        this.sweep ??= setInterval(() => this.dropSilent(), 2e4);
        this.send(ws, { t: "welcome", id: me.id, token: me.token, people, ice });
        this.send(ws, this.state());
        return this.broadcast({ t: "joined", id: me.id, name: me.name }, me.id);
      }
      if (!me || !this.people.has(me.id)) return;
      if (m.t === "signal") {
        const to = this.people.get(m.to);
        if (to) this.send(to.ws, { t: "signal", from: me.id, data: m.data });
      } else if (m.t === "voice") {
        me.mic = !!m.mic;
        me.speaking = !!m.speaking;
        me.open = !!m.open;
        this.broadcast({ t: "voice", id: me.id, mic: me.mic, speaking: me.speaking, open: me.open }, me.id);
      } else if (m.t === "ready") this.ready(me, m);
      else if (m.t === "ended") {
        if (this.playing && m.id === this.cur && m.epoch === this.epoch) this.next();
      } else if (m.t === "ctl") this.control(m, me);
    });
    const gone = () => {
      clearTimeout(helloTimer);
      if (me) this.leave(me);
    };
    ws.addEventListener("close", () => {
      gone();
      try {
        ws.close();
      } catch {
      }
    });
    ws.addEventListener("error", gone);
  }
  dropSilent() {
    for (const p of [...this.people.values()]) {
      if (Date.now() - p.seen > 75e3) {
        this.leave(p);
        try {
          p.ws.close(1001);
        } catch {
        }
      }
    }
  }
  leave(p) {
    if (!this.people.delete(p.id)) return;
    this.broadcast({ t: "left", id: p.id });
    if (this.loading && this.waiting.delete(p.id)) {
      this.asked--;
      if (!this.waiting.size && this.people.size) this.start();
    }
    if (this.people.size) return;
    clearInterval(this.sweep);
    this.sweep = null;
    this.sing = false;
    if (this.playing || this.loading) {
      this.idle = true;
      this.pause();
    }
  }
  async iceServers() {
    const { env } = this;
    const list = [{ urls: ["stun:stun.cloudflare.com:3478"] }];
    if (!env.TURN_KEY_ID || !env.TURN_API_TOKEN) return list;
    try {
      const res = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {
        method: "POST",
        headers: { Authorization: `Bearer ${env.TURN_API_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({ ttl: 86400 }),
        signal: AbortSignal.timeout(4e3)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      for (const s of [(await res.json()).iceServers].flat()) list.push({ ...s, urls: [s.urls].flat().filter((u) => !/:53(\?|$)/.test(u)) });
    } catch (e) {
      console.error("TURN indisponible :", e.message);
    }
    return list;
  }
};

// <stdin>
var FILES = { "/app.js": { "type": "text/javascript; charset=utf-8", "etag": '"884573fb9cba7309"', "text": "// Cordée : client web\nconst $ = (id) => document.getElementById(id);\nconst store = {\n  get(k, d) { try { return JSON.parse(localStorage.getItem('cordee.' + k)) ?? d; } catch { return d; } },\n  set(k, v) { try { localStorage.setItem('cordee.' + k, JSON.stringify(v)); } catch { /* navigation privée */ } },\n};\nconst wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;\n\nconst prefs = { music: true, voices: true, duck: true, volume: 80, offset: 0, mic: '', mode: 'ptt', headset: false, ...store.get('prefs', {}) };\nconst savePrefs = () => store.set('prefs', prefs);\nlet key = store.get('key', '');\nif (!key) { key = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join(''); store.set('key', key); }\n\nlet ws = null, inRoom = false, roomCode = '', myName = '', myId = '', token = '', ice = [];\nlet state = null;\nlet ctx = null;\nconst people = new Map(); // id -> { id, name, mic, speaking, pc, audio, ... }\nconst send = (m) => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };\n\nlet statusTimer = 0;\nfunction status(text, ms = 0) {\n  clearTimeout(statusTimer);\n  $('status').textContent = text || '';\n  $('status').hidden = !text;\n  if (text && ms) statusTimer = setTimeout(() => status(''), ms);\n}\n\n// ---------------------------------------------------------------- Horloge commune\nlet samples = [], clockOffset = 0;\nconst serverNow = () => performance.timeOrigin + performance.now() + clockOffset;\nconst localNow = () => performance.timeOrigin + performance.now();\nfunction onTime(m) {\n  const t = localNow();\n  samples.push({ rtt: t - m.c, offset: m.s - (m.c + t) / 2 });\n  samples = samples.slice(-40);\n  clockOffset = samples.reduce((a, b) => (b.rtt < a.rtt ? b : a)).offset; // l'aller-retour le plus court est le plus fiable\n}\nconst askTime = () => send({ t: 'time', c: localNow() });\nsetInterval(() => { if (inRoom) askTime(); }, 5000);\n\n// ---------------------------------------------------------------- Musique\n// Une vraie balise audio : elle continue écran verrouillé et reçoit les touches du casque.\nconst player = new Audio();\nplayer.preload = 'auto';\nplayer.playsInline = true;\nplayer.preservesPitch = player.webkitPreservesPitch = false; // 1 % d'écart de hauteur s'entend moins que l'étirement du son\nconst sound = { id: null, url: '', expect: false, token: 0, timer: 0, settle: 0, errs: [], fixing: 0, learn: '', jumped: 0, halted: false, offline: false };\n// Retard propre à ce téléphone au démarrage et après un saut : appris une fois, réutilisé ensuite\nconst lags = { start: 0, seek: 0.05, ...store.get('lags', {}) };\nlet canVolume = true; // iOS interdit de régler le volume d'une page : on coupe au lieu de baisser\n\nconst SILENCE = (() => { // 10 s de silence en boucle : garde la page et les touches du casque actives entre deux titres\n  const n = 80000, b = new DataView(new ArrayBuffer(44 + n));\n  const w = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));\n  w(0, 'RIFF'); b.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true);\n  b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true);\n  b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, 'data'); b.setUint32(40, n, true);\n  new Uint8Array(b.buffer, 44).fill(128);\n  return URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' }));\n})();\n\n// Morceaux gardés sur le téléphone : la sortie peut se faire avec très peu de réseau\nconst memory = new Map();\nconst stored = new Set();\nconst mediaUrl = (id) => `/media/${roomCode}/${id}`;\nconst openCache = () => caches.open(`cordee-${roomCode}`);\nconst jobs = new Map();\nfunction getBlob(id) {\n  if (!jobs.has(id)) jobs.set(id, fetchBlob(id).finally(() => jobs.delete(id)));\n  return jobs.get(id);\n}\nasync function fetchBlob(id) {\n  if (memory.has(id)) return memory.get(id);\n  let cache = null;\n  try { cache = await openCache(); } catch { /* navigation privée */ }\n  const hit = await cache?.match(mediaUrl(id));\n  if (hit) { stored.add(id); return hit.blob(); }\n  const res = await fetch(mediaUrl(id));\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  const blob = await res.blob();\n  try { await cache.put(mediaUrl(id), new Response(blob, { headers: { 'Content-Type': blob.type } })); } catch { memory.set(id, blob); }\n  stored.add(id);\n  renderStored();\n  return blob;\n}\nasync function scanStored() {\n  stored.clear();\n  try {\n    const cache = await openCache();\n    const ids = new Set(state.queue.map((q) => q.id));\n    for (const req of await cache.keys()) {\n      const id = req.url.split('/').pop();\n      if (ids.has(id)) stored.add(id); else cache.delete(req);\n    }\n  } catch { /* cache indisponible */ }\n  renderStored();\n}\nlet downloading = false;\nasync function downloadAll() {\n  if (downloading) return;\n  downloading = true;\n  navigator.storage?.persist?.().catch(() => {});\n  try { for (const q of [...state.queue]) if (!stored.has(q.id)) { renderStored(); await getBlob(q.id); } }\n  catch { status('Téléchargement interrompu. Vérifie le réseau et recommence.', 6000); }\n  downloading = false;\n  renderStored();\n}\n\n// Position (s) que l'on devrait entendre maintenant\nconst wanted = () => (serverNow() - state.startedAt + prefs.offset) / 1000 - align.lag;\nconst drift = () => player.currentTime - wanted();\n\nfunction play() {\n  return player.play().then(() => { sound.halted = false; $('unlock').hidden = true; })\n    .catch((e) => { if (e.name === 'NotAllowedError') { sound.halted = true; $('unlock').hidden = false; } });\n}\nfunction idle() {\n  clearTimeout(sound.timer);\n  sound.expect = false;\n  if (sound.url) URL.revokeObjectURL(sound.url);\n  Object.assign(sound, { id: null, url: '' });\n  if (player.src !== SILENCE) { player.src = SILENCE; player.loop = true; setRate(1); }\n  if (player.paused) play();\n}\nasync function load(id) {\n  sound.expect = false;\n  player.pause();\n  const blob = await getBlob(id);\n  return { blob, id };\n}\nfunction attach({ blob, id }) {\n  return new Promise((resolve, reject) => {\n    const done = (fn) => (v) => { player.onloadedmetadata = player.onerror = null; clearTimeout(t); fn(v); };\n    const t = setTimeout(() => player.onerror?.(), 15e3);\n    if (sound.url) URL.revokeObjectURL(sound.url);\n    Object.assign(sound, { id, url: URL.createObjectURL(blob) });\n    player.onloadedmetadata = done(resolve);\n    player.onerror = done(() => reject(new Error('illisible')));\n    player.loop = false;\n    player.src = sound.url;\n  });\n}\nfunction setRate(rate) { if (player.playbackRate !== rate) player.playbackRate = rate; }\nfunction begin() {\n  clearTimeout(sound.timer);\n  const w = wanted();\n  if (w >= player.duration) return;\n  sound.expect = true;\n  setRate(1);\n  Object.assign(sound, { errs: [], fixing: 0, learn: '', settle: performance.now() + Math.max(0, -w * 1000) + 900 });\n  if (w < 0) {\n    if (player.currentTime) player.currentTime = 0;\n    sound.learn = 'start';\n    sound.timer = setTimeout(play, Math.max(0, (-w - lags.start) * 1000));\n  } else {\n    if (Math.abs(player.currentTime - w) > 0.05) { player.currentTime = w + lags.seek; sound.learn = 'seek'; }\n    play();\n  }\n}\n// Chaque correction peut s'entendre : on laisse vivre les écarts imperceptibles au casque\n// (moins de 80 ms), on corrige les moyens très lentement, et on ne saute qu'en dernier recours.\nsetInterval(() => {\n  if (!inRoom || !state?.playing || !sound.expect || player.paused || player.seeking || performance.now() < sound.settle) { sound.errs = []; return; }\n  sound.errs.push(drift());\n  if (sound.errs.length < 5) return;\n  sound.errs = sound.errs.slice(-5);\n  const e = [...sound.errs].sort((a, b) => a - b)[2]; // médiane : ignore les mesures aberrantes\n  if (sound.learn) {\n    if (Math.abs(e) < 1) { lags[sound.learn] = Math.min(0.5, Math.max(0, lags[sound.learn] - e * 0.7)); store.set('lags', lags); }\n    sound.learn = '';\n  }\n  if (sound.fixing) {\n    if (Math.abs(e) < 0.015 || Math.sign(e) !== sound.fixing) { sound.fixing = 0; setRate(1); }\n    return;\n  }\n  if (Math.abs(e) > 0.25 && performance.now() - sound.jumped > 10e3) {\n    sound.jumped = performance.now();\n    player.currentTime = Math.max(0, wanted() + lags.seek);\n    Object.assign(sound, { learn: 'seek', errs: [], settle: sound.jumped + 900 });\n  } else if (Math.abs(e) > 0.08) {\n    sound.fixing = Math.sign(e);\n    setRate(e > 0 ? 0.99 : 1.01);\n  }\n}, 400);\n\nplayer.addEventListener('pause', () => {\n  if (!sound.expect || player.ended || !inRoom) return;\n  // Micro qui s'ouvre ou se ferme : le système coupe un instant, on relance.\n  if (voice.want || voice.on || performance.now() - voice.changed < 4000) { setTimeout(() => { if (sound.expect && player.paused) begin(); }, 400); return; }\n  sound.halted = true; // casque débranché ou appel : on ne relance pas sur le haut-parleur\n  $('unlock').hidden = false;\n});\nplayer.addEventListener('ended', () => {\n  if (!sound.expect) return;\n  sound.expect = false;\n  if (ws?.readyState === 1 && !sound.offline) return send({ t: 'ended', epoch: state.epoch, id: sound.id });\n  // Plus de réseau : le téléphone enchaîne seul sur les morceaux déjà téléchargés\n  const i = state.queue.findIndex((q) => q.id === state.cur);\n  const following = state.queue.slice(i + 1).find((q) => stored.has(q.id));\n  Object.assign(state, following ? { cur: following.id, startedAt: serverNow() + 300 } : { cur: null, playing: false });\n  syncMusic();\n  renderRoom();\n});\n\nasync function syncMusic() {\n  if (!ctx || !state) return;\n  const { cur, epoch, loading, playing } = state;\n  const token = ++sound.token;\n  clearTimeout(sound.timer);\n  if (!cur || !prefs.music || !(playing || loading)) {\n    if (loading) send({ t: 'ready', epoch });\n    return idle();\n  }\n  if (sound.id !== cur) {\n    try {\n      const got = await load(cur);\n      if (token !== sound.token) return;\n      await attach(got);\n    } catch {\n      if (token !== sound.token) return;\n      status('Ce téléphone n’arrive pas à lire le morceau.', 5000);\n      send({ t: 'ready', epoch, failed: true });\n      return idle();\n    }\n    if (token !== sound.token) return;\n    updateGain();\n  }\n  const duration = Number.isFinite(player.duration) ? player.duration : 0;\n  if (loading) {\n    sound.expect = false;\n    player.pause();\n    if (Math.abs(player.currentTime - state.pos / 1000) > 0.05) player.currentTime = state.pos / 1000;\n    return send({ t: 'ready', epoch, duration });\n  }\n  begin();\n  if (!currentTrack()?.duration) send({ t: 'ready', epoch, duration });\n  const following = state.queue[state.queue.findIndex((q) => q.id === cur) + 1];\n  if (following && !stored.has(following.id)) getBlob(following.id).catch(() => {}); // prêt avant la fin\n}\nconst currentTrack = () => state?.queue.find((q) => q.id === state.cur);\n\nconst duck = { down: false, timer: 0, fade: 0 };\nfunction updateGain() {\n  // iPhone ne sait que couper la musique : on ne le fait que pour un vrai appui sur « Parler »,\n  // pas pour chaque bruit capté par un micro ouvert.\n  const others = prefs.voices && [...people.values()].some((p) => p.speaking && (canVolume || !p.open));\n  const mine = voice.speaking && (canVolume || prefs.mode === 'ptt');\n  const down = !!(prefs.duck && !state?.sing && (others || mine)); // en karaoké la musique reste au même niveau\n  clearTimeout(duck.timer);\n  if (duck.down && !down) duck.timer = setTimeout(() => { duck.down = false; applyVolume(); }, 700); // évite les va-et-vient entre deux phrases\n  else duck.down = down;\n  applyVolume();\n}\nfunction applyVolume() {\n  const level = (prefs.volume / 100) ** 2, target = duck.down ? level * 0.2 : level;\n  clearInterval(duck.fade);\n  if (canVolume) {\n    const probe = player.volume > 0.5 ? player.volume - 0.01 : player.volume + 0.01, before = player.volume;\n    player.volume = probe;\n    canVolume = Math.abs(player.volume - probe) < 0.005;\n    player.volume = before;\n  }\n  player.muted = !canVolume && (duck.down || prefs.volume === 0);\n  if (!canVolume) return;\n  let n = 6; // fondu de 0,2 s\n  const from = player.volume;\n  duck.fade = setInterval(() => { n--; player.volume = target + (from - target) * (n / 6); if (!n) clearInterval(duck.fade); }, 33);\n}\n\n// ---------------------------------------------------------------- Touches du casque ou des lunettes\nfunction setupHeadset() {\n  const ms = navigator.mediaSession;\n  if (!ms) return;\n  const on = (action, fn) => { try { ms.setActionHandler(action, fn); } catch { /* touche non gérée */ } };\n  on('play', headsetTalk);\n  on('pause', headsetTalk);\n  on('nexttrack', () => ctl('next'));\n  on('previoustrack', playMine);\n}\nfunction headsetTalk() {\n  if (sound.halted) return resumeAudio();\n  if (prefs.mode === 'off') setMode('ptt');\n  voice.auto = !voice.want;\n  voice.autoAt = performance.now();\n  voice.heard = 0;\n  voice.want = !voice.want;\n  applyVoice();\n}\nfunction playMine() {\n  const id = store.get(`mine.${roomCode}`, '');\n  if (state?.queue.some((q) => q.id === id)) ctl('select', { id });\n  else { beep(220, 0.25); status('Touche « Ma chanson » à côté de ton titre préféré.', 5000); }\n}\nfunction beep(freq, time = 0.12) { // repère sonore, l'écran est dans la poche\n  if (ctx?.state !== 'running') return;\n  const o = new OscillatorNode(ctx, { frequency: freq }), g = new GainNode(ctx, { gain: 0.15 });\n  o.connect(g).connect(ctx.destination);\n  o.start();\n  o.stop(ctx.currentTime + time);\n}\nfunction renderSession() {\n  const ms = navigator.mediaSession;\n  if (!ms || !window.MediaMetadata) return;\n  const track = currentTrack();\n  ms.metadata = new MediaMetadata({ title: track?.title || 'Cordée', artist: state?.name || '', artwork: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }] });\n  ms.playbackState = 'playing'; // une tape envoie toujours « pause », que l'on traduit en « parler »\n}\n\n// ---------------------------------------------------------------- Karaoké\n// La voix du chanteur arrive en retard sur la musique qu'il entend : ceux qui\n// écoutent retardent leur musique d'autant, et les deux retombent ensemble.\nconst align = { lag: 0 };\nconst isSinger = () => prefs.mode === 'open';\nasync function voiceDelay(p) {\n  let rtt = 0, buffer = 0;\n  (await p.pc.getStats()).forEach((s) => {\n    if (s.type === 'candidate-pair' && s.nominated && s.currentRoundTripTime) rtt = s.currentRoundTripTime;\n    if (s.type !== 'inbound-rtp' || !s.jitterBufferEmittedCount) return;\n    const old = p.buf || { d: 0, n: 0 }, n = s.jitterBufferEmittedCount - old.n;\n    if (n > 0) buffer = (s.jitterBufferDelay - old.d) / n;\n    p.buf = { d: s.jitterBufferDelay, n: s.jitterBufferEmittedCount };\n  });\n  return rtt / 2 + buffer + 0.06; // 60 ms : prise de son et encodage\n}\nsetInterval(async () => {\n  if (!inRoom) return;\n  let lag = 0;\n  if (state?.sing && !isSinger()) {\n    try { for (const p of [...people.values()]) if (p.mic) lag = Math.max(lag, await voiceDelay(p)); } catch { lag = align.lag; }\n  }\n  lag = Math.min(0.8, lag);\n  if (Math.abs(lag - align.lag) < 0.08 && !(!lag && align.lag)) return;\n  align.lag = lag;\n  if (state?.playing && sound.expect) begin(); // un seul recalage franc quand le chanteur commence ou s'arrête\n}, 2000);\n\nasync function resumeAudio() {\n  if (!ctx) return;\n  if (ctx.state !== 'running') await Promise.race([ctx.resume().catch(() => {}), wait(400)]);\n  if (player.paused) { sound.halted = false; if (state?.playing && sound.id === state.cur && prefs.music) begin(); else if (!sound.id) await play(); }\n  let blocked = sound.halted;\n  for (const p of people.values()) {\n    if (p.audio?.srcObject && p.audio.paused) await p.audio.play().catch((e) => { if (e.name === 'NotAllowedError') blocked = true; });\n  }\n  $('unlock').hidden = !blocked;\n}\n\n// ---------------------------------------------------------------- Micro\n// Micro coupé = libéré : l'oreillette Bluetooth repasse en qualité musique.\nconst voice = { auto: false, autoAt: 0, heard: 0, changed: 0, stream: null, track: null, on: false, speaking: false, want: false, busy: null, meter: null, releaseTimer: 0 };\nconst setSession = (type) => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* Safari seulement */ } };\n\nconst micProfile = () => `${!!state?.sing}/${prefs.headset}`;\nasync function acquireMic() {\n  clearTimeout(voice.releaseTimer);\n  if (voice.track?.readyState === 'live' && !voice.track.muted && voice.profile === micProfile()) return true;\n  if (voice.busy) return voice.busy;\n  voice.busy = (async () => {\n    try {\n      dropMic(false);\n      setSession('play-and-record');\n      const sing = !!state?.sing; // les filtres « appel » abîment le chant\n      const audio = { echoCancellation: !(sing && prefs.headset), noiseSuppression: !sing, autoGainControl: !sing };\n      voice.profile = micProfile();\n      if (prefs.mic) audio.deviceId = { ideal: prefs.mic };\n      voice.stream = await navigator.mediaDevices.getUserMedia({ audio });\n      voice.track = voice.stream.getAudioTracks()[0];\n      voice.track.enabled = false;\n      voice.track.onended = () => { if (inRoom && prefs.mode === 'open') applyVoice(); };\n      const analyser = new AnalyserNode(ctx, { fftSize: 1024 });\n      const node = ctx.createMediaStreamSource(voice.stream);\n      node.connect(analyser);\n      voice.meter = { analyser, node, data: new Float32Array(1024), last: 0 };\n      await Promise.all([...people.values()].map((p) => p.sender?.replaceTrack(voice.track).catch(() => {})));\n      return true;\n    } catch (e) {\n      setSession('playback');\n      status(e.name === 'NotAllowedError'\n        ? 'Micro refusé. Autorise-le dans les réglages du navigateur pour ce site.'\n        : 'Aucun micro disponible. Vérifie ton oreillette.', 6000);\n      return false;\n    } finally { voice.busy = null; }\n  })();\n  return voice.busy;\n}\nfunction dropMic(session = true) {\n  clearTimeout(voice.releaseTimer);\n  for (const p of people.values()) p.sender?.replaceTrack(null).catch(() => {});\n  voice.meter?.node.disconnect();\n  if (voice.track) voice.track.onended = null;\n  voice.stream?.getTracks().forEach((t) => t.stop());\n  Object.assign(voice, { stream: null, track: null, meter: null });\n  if (session) setSession('playback');\n}\nasync function applyVoice() {\n  if (!inRoom) return;\n  if (voice.want) {\n    renderTalk();\n    const ok = await acquireMic();\n    if (!ok) { voice.want = false; if (prefs.mode === 'open') setMode('off'); }\n  }\n  const on = voice.want && !!voice.track;\n  if (voice.track) voice.track.enabled = on;\n  if (on !== voice.on) { voice.changed = performance.now(); beep(on ? 880 : 440); }\n  if (on && !voice.on) { navigator.vibrate?.(40); voice.autoAt = performance.now(); }\n  voice.on = on;\n  if (!on && voice.track) {\n    clearTimeout(voice.releaseTimer);\n    voice.releaseTimer = setTimeout(dropMic, 2500); // délai pour une réponse immédiate\n  }\n  announce(on && prefs.mode === 'ptt');\n  renderTalk();\n}\nlet lastSent = '';\nfunction announce(speaking) {\n  voice.speaking = speaking;\n  const msg = { t: 'voice', mic: voice.on, speaking, open: prefs.mode === 'open' };\n  const s = JSON.stringify(msg);\n  if (s !== lastSent) { lastSent = s; send(msg); updateGain(); renderPeople(); }\n}\nsetInterval(() => { // détection de parole\n  if (!voice.on || !voice.meter) return;\n  const { analyser, data } = voice.meter;\n  analyser.getFloatTimeDomainData(data);\n  let sum = 0;\n  for (const v of data) sum += v * v;\n  const now = performance.now();\n  if (Math.sqrt(sum / data.length) > 0.012) voice.meter.last = now;\n  if (prefs.mode === 'open') return announce(now - voice.meter.last < 1200);\n  if (!voice.auto) return;\n  // Ouvert au casque : en appel, les touches du casque ne nous parviennent plus, donc le micro se ferme seul\n  const open = now - voice.autoAt;\n  if (voice.meter.last > voice.autoAt) voice.heard = voice.meter.last;\n  if (open > 20e3 || (voice.heard ? now - voice.heard > 1800 : open > 5000)) { voice.want = voice.auto = false; applyVoice(); }\n}, 100);\n\nfunction setMode(mode) {\n  prefs.mode = mode;\n  savePrefs();\n  voice.want = mode === 'open';\n  applyVoice();\n  renderSing();\n}\nfunction renderTalk() {\n  const b = $('talk');\n  const waiting = voice.want && !voice.on;\n  const [main, sub] = prefs.mode === 'off' ? ['Écoute seule', 'Ton micro est coupé']\n    : waiting ? ['Le micro s’ouvre', 'Attends avant de parler']\n    : prefs.mode === 'ptt' ? (voice.on ? ['Parle, on t’entend', 'Touche ou relâche pour couper'] : ['Parler', 'Maintiens, ou touche pour garder ouvert'])\n    : voice.on ? ['Micro ouvert', 'Touche pour couper'] : ['Micro coupé', 'Touche pour rouvrir'];\n  $('talk-main').textContent = main;\n  $('talk-sub').textContent = sub;\n  b.className = 'talk-btn' + (waiting ? ' wait' : voice.on ? ' live' : prefs.mode === 'ptt' ? '' : ' mute');\n  b.disabled = prefs.mode === 'off';\n  for (const m of document.querySelectorAll('[data-mode]')) m.setAttribute('aria-checked', m.dataset.mode === prefs.mode);\n}\n{\n  let downAt = 0, wasOn = false;\n  const b = $('talk');\n  const toggle = (on) => { voice.want = on; voice.auto = false; applyVoice(); };\n  b.addEventListener('pointerdown', (e) => {\n    b.setPointerCapture(e.pointerId);\n    resumeAudio();\n    downAt = performance.now();\n    wasOn = voice.want;\n    if (prefs.mode === 'ptt' && !wasOn) toggle(true);\n  });\n  const up = () => {\n    if (!downAt) return;\n    const long = performance.now() - downAt > 350;\n    downAt = 0;\n    if (prefs.mode === 'open') toggle(!wasOn);\n    else if (prefs.mode === 'ptt' && (long || wasOn)) toggle(false);\n  };\n  b.addEventListener('pointerup', up);\n  b.addEventListener('pointercancel', up);\n  b.addEventListener('contextmenu', (e) => e.preventDefault());\n  b.addEventListener('keydown', (e) => {\n    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); toggle(!voice.want); }\n  });\n}\nfor (const m of document.querySelectorAll('[data-mode]')) m.onclick = () => { resumeAudio(); setMode(m.dataset.mode); };\n\n// ---------------------------------------------------------------- Voix entre téléphones (WebRTC direct)\nfunction addPerson({ id, name, mic = false, speaking = false, open = false }, offerer) {\n  const p = { id, name, mic, speaking, open, offerer, pending: [], link: 'connexion' };\n  people.set(id, p);\n  const pc = p.pc = new RTCPeerConnection({ iceServers: ice });\n  p.audio = document.createElement('audio');\n  p.audio.autoplay = true;\n  p.audio.playsInline = true;\n  p.audio.muted = !prefs.voices;\n  $('audios').append(p.audio);\n  pc.onicecandidate = (e) => { if (e.candidate) signal(id, { candidate: e.candidate }); };\n  pc.ontrack = (e) => {\n    p.audio.srcObject = new MediaStream([e.track]);\n    p.audio.play().catch((err) => { if (err.name === 'NotAllowedError') $('unlock').hidden = false; });\n  };\n  pc.onconnectionstatechange = () => {\n    p.link = { connected: '', failed: 'voix coupée', disconnected: 'réseau faible' }[pc.connectionState] ?? 'connexion';\n    if (pc.connectionState === 'failed') p.offerer ? offer(p, true) : signal(id, { restart: true });\n    renderPeople();\n  };\n  if (offerer) {\n    pc.addTransceiver('audio', { direction: 'sendrecv' });\n    setSenders(p);\n    offer(p);\n  }\n}\nfunction setSenders(p) {\n  p.sender = p.pc.getTransceivers()[0].sender;\n  p.sender.replaceTrack(voice.track).catch(() => {});\n}\nasync function limitBitrate(p) {\n  try {\n    const params = p.sender.getParameters();\n    if (!params.encodings?.length) return;\n    params.encodings[0].maxBitrate = state?.sing ? 96000 : 32000;\n    await p.sender.setParameters(params);\n  } catch { /* facultatif */ }\n}\n// Opus est limité à 32 kbit/s par défaut : plus de débit pour le chant\nconst tuneSdp = ({ type, sdp }) => {\n  const pt = sdp.match(/a=rtpmap:(\\d+) opus\\/48000/i)?.[1];\n  return { type, sdp: pt ? sdp.replace(new RegExp(`(a=fmtp:${pt} [^\\\\r\\\\n]*)`), '$1;maxaveragebitrate=96000') : sdp };\n};\nasync function setLocal(pc, desc) {\n  try { await pc.setLocalDescription(tuneSdp(desc)); } catch { await pc.setLocalDescription(desc); }\n}\nconst signal = (to, data) => send({ t: 'signal', to, data });\nasync function offer(p, iceRestart = false) {\n  try {\n    await setLocal(p.pc, await p.pc.createOffer({ iceRestart }));\n    signal(p.id, { sdp: p.pc.localDescription });\n  } catch (e) { console.warn('offre', e); }\n}\nasync function onSignal({ from, data }) {\n  const p = people.get(from);\n  if (!p) return;\n  // Traitement strictement dans l'ordre d'arrivée\n  p.chain = (p.chain || Promise.resolve()).then(async () => {\n    if (data.restart) return p.offerer && offer(p, true);\n    if (data.candidate) {\n      if (!p.pc.remoteDescription) return p.pending.push(data.candidate);\n      return p.pc.addIceCandidate(data.candidate);\n    }\n    if (!data.sdp) return;\n    await p.pc.setRemoteDescription(data.sdp);\n    if (data.sdp.type === 'offer') {\n      for (const t of p.pc.getTransceivers()) t.direction = 'sendrecv';\n      setSenders(p);\n      await setLocal(p.pc, await p.pc.createAnswer());\n      signal(from, { sdp: p.pc.localDescription });\n    }\n    for (const c of p.pending.splice(0)) await p.pc.addIceCandidate(c);\n    limitBitrate(p);\n  }).catch((e) => console.warn('signal', e));\n}\nfunction removePerson(id) {\n  const p = people.get(id);\n  if (!p) return;\n  p.pc.onconnectionstatechange = null;\n  p.pc.close();\n  p.audio.srcObject = null;\n  p.audio.remove();\n  people.delete(id);\n}\n\n// ---------------------------------------------------------------- Connexion au serveur\nlet rejoined = false;\nlet retry = 0, stopped = true, retryTimer = 0;\nfunction connect() {\n  clearTimeout(retryTimer);\n  const sock = ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws/${roomCode}`);\n  sock.onopen = () => {\n    samples = [];\n    for (let i = 0; i < 6; i++) setTimeout(askTime, i * 120);\n    send({ t: 'hello', code: roomCode, name: myName, key });\n  };\n  sock.onmessage = (e) => { if (sock === ws) handle(JSON.parse(e.data)); };\n  sock.onclose = (e) => {\n    if (sock !== ws || stopped) return;\n    if (e.code === 4000) { // même téléphone, autre onglet\n      leaveRoom();\n      $('join-error').textContent = 'Le salon est ouvert dans un autre onglet de ce téléphone.';\n      return;\n    }\n    sound.offline = true;\n    status('Plus de réseau : la musique continue, la voix reviendra toute seule.');\n    retryTimer = setTimeout(connect, Math.min(8000, 500 * 2 ** retry++));\n  };\n}\nfunction handle(m) {\n  switch (m.t) {\n    case 'time': return onTime(m);\n    case 'refused': stopped = true; leaveRoom(); $('join-error').textContent = m.text; return;\n    case 'welcome':\n      retry = 0;\n      inRoom = true;\n      status('');\n      for (const id of [...people.keys()]) removePerson(id);\n      ({ id: myId, token, ice } = m);\n      for (const p of m.people) addPerson(p, true); // le dernier arrivé appelle les autres\n      lastSent = '';\n      announce(voice.speaking);\n      rejoined = sound.offline;\n      sound.offline = false;\n      $('home').hidden = true;\n      $('room').hidden = false;\n      renderTalk();\n      return renderPeople();\n    case 'joined': addPerson(m, false); return renderPeople();\n    case 'left': removePerson(m.id); updateGain(); return renderPeople();\n    case 'voice': {\n      const p = people.get(m.id);\n      if (p) { p.mic = m.mic; p.speaking = m.speaking; p.open = m.open; updateGain(); renderPeople(); }\n      return;\n    }\n    case 'signal': return onSignal(m);\n    case 'notice': return status(m.text, 6000);\n    case 'state': {\n      const before = state;\n      if (rejoined) {\n        rejoined = false;\n        // Tout le groupe avait perdu le réseau : on reprend là où j'en suis au lieu de couper\n        if (m.idle && sound.expect && m.queue.some((q) => q.id === sound.id)) {\n          ctl('resume', { id: sound.id, pos: player.currentTime * 1000 });\n          m = { ...m, cur: sound.id, playing: true, startedAt: before.startedAt };\n        }\n      }\n      state = m;\n      // Une simple mise à jour de la file ne doit pas relancer le son\n      const same = before && sound.expect && ['cur', 'playing', 'loading', 'startedAt', 'epoch'].every((k) => before[k] === m[k]);\n      if (!same) syncMusic();\n      if (!!before?.sing !== m.sing) {\n        if (!m.sing && align.lag) { align.lag = 0; if (m.playing && sound.expect) begin(); } // retour immédiat à l'heure commune\n        updateGain();\n        for (const p of people.values()) limitBitrate(p);\n        if (voice.want) applyVoice(); // micro rouvert avec les bons filtres\n      }\n      if (!before || before.queue.length !== m.queue.length) scanStored();\n      return renderRoom();\n    }\n  }\n}\n// Retour au premier plan ou changement de réseau : on vérifie tout de suite\nfunction wake() {\n  if (!inRoom || document.visibilityState !== 'visible') return;\n  keepAwake();\n  resumeAudio();\n  if (voice.want) applyVoice();\n  if (ws.readyState > 1) { retry = 0; connect(); }\n  else for (let i = 0; i < 3; i++) setTimeout(askTime, i * 100);\n}\ndocument.addEventListener('visibilitychange', wake);\nwindow.addEventListener('online', () => { if (inRoom) { retry = 0; const old = ws; connect(); old.close(); } });\n\nlet lock = null;\nasync function keepAwake() {\n  try { if (!lock || lock.released) lock = await navigator.wakeLock?.request('screen'); } catch { /* batterie faible */ }\n}\n\n// ---------------------------------------------------------------- Affichage\nfunction renderPeople() {\n  const list = [{ name: `${myName} (toi)`, mic: voice.on, speaking: voice.speaking }, ...people.values()];\n  $('people-list').replaceChildren(...list.map((p) => {\n    const li = document.createElement('li');\n    li.className = `${p.mic ? 'mic' : ''} ${p.speaking ? 'speaking' : ''} ${p.link ? 'waiting' : ''}`;\n    li.textContent = p.name;\n    const note = p.link || (p.speaking ? 'parle' : p.mic ? 'micro ouvert' : '');\n    if (note) {\n      const small = document.createElement('small');\n      small.textContent = note;\n      li.append(' ', small);\n    }\n    return li;\n  }));\n}\nfunction renderRoom() {\n  $('room-title').textContent = state.name;\n  const track = currentTrack();\n  $('track-title').textContent = track ? track.title : state.queue.length ? 'File terminée' : 'Pas encore de musique';\n  $('track-info').textContent = state.loading ? 'Chargement sur tous les téléphones…'\n    : track ? `Ajouté par ${track.by}` : state.queue.length ? 'Relance la file ou choisis un morceau.' : 'Ajoute un MP3 depuis ton téléphone : tout le monde l’entendra.';\n  $('play').textContent = state.playing || state.loading ? 'Pause' : 'Lecture';\n  $('play').disabled = $('next').disabled = !state.queue.length;\n  $('seek').disabled = !track?.duration;\n  $('t-end').textContent = clock(track?.duration || 0);\n  renderSing();\n  renderSession();\n\n  $('queue').replaceChildren(...state.queue.map((q) => {\n    const li = document.createElement('li');\n    if (q.id === state.cur) li.className = 'current';\n    const pick = document.createElement('button');\n    pick.className = 'pick';\n    const title = document.createElement('span');\n    title.textContent = q.title;\n    const by = document.createElement('small');\n    by.textContent = q.duration ? `${clock(q.duration)}, ajouté par ${q.by}` : `Ajouté par ${q.by}`;\n    pick.append(title, by);\n    pick.onclick = () => ctl('select', { id: q.id });\n    const mine = document.createElement('button');\n    mine.className = 'mine';\n    const isMine = store.get(`mine.${roomCode}`, '') === q.id;\n    mine.textContent = 'Ma chanson';\n    mine.setAttribute('aria-pressed', isMine);\n    mine.setAttribute('aria-label', `Ma chanson : ${q.title}`);\n    mine.onclick = () => { store.set(`mine.${roomCode}`, isMine ? '' : q.id); renderRoom(); };\n    const del = document.createElement('button');\n    del.className = 'btn-quiet';\n    del.textContent = 'Retirer';\n    del.setAttribute('aria-label', `Retirer ${q.title}`);\n    del.onclick = () => ctl('remove', { id: q.id });\n    li.append(pick, mine, del);\n    return li;\n  }));\n  renderProgress();\n}\nfunction renderStored() {\n  if (!state) return;\n  const total = state.queue.length, n = state.queue.filter((q) => stored.has(q.id)).length;\n  const mb = Math.ceil(state.queue.filter((q) => !stored.has(q.id)).reduce((s, q) => s + q.size, 0) / 1048576);\n  $('save-all').hidden = !total || n === total;\n  $('save-all').disabled = downloading;\n  $('save-all').textContent = downloading ? `Téléchargement ${n + 1}/${total}` : `Tout télécharger (${mb} Mo)`;\n  $('saved').hidden = !total || n < total;\n}\nfunction renderSing() {\n  const on = !!state?.sing;\n  $('sing-card').hidden = !on;\n  $('sing-btn').hidden = on;\n  $('s-headset').checked = prefs.headset;\n  $('sing-me').setAttribute('aria-pressed', isSinger());\n  $('sing-listen').setAttribute('aria-pressed', !isSinger());\n  $('sing-info').textContent = isSinger()\n    ? 'Chante sur la musique que tu entends. Si un autre chante en même temps à distance, tu l’entendras avec un petit retard.'\n    : 'Ta musique est calée sur la voix de celui qui chante.';\n}\nlet seeking = false;\nfunction renderProgress() {\n  const d = currentTrack()?.duration || 0;\n  if (!state || seeking) return;\n  const pos = Math.min(d || Infinity, Math.max(0, state.playing ? serverNow() - state.startedAt : state.pos) / 1000);\n  $('t-cur').textContent = clock(pos);\n  $('seek').value = d ? (pos / d) * 1000 : 0;\n}\nsetInterval(() => { if (inRoom && state?.playing) renderProgress(); }, 500);\n\n// ---------------------------------------------------------------- Actions\nfunction ctl(op, extra = {}) {\n  resumeAudio();\n  if (ws?.readyState === 1 && !sound.offline) return send({ t: 'ctl', op, ...extra });\n  // Sans réseau : la commande ne vaut que pour ce téléphone, avec les morceaux déjà téléchargés\n  if (op !== 'next' && op !== 'select') return;\n  const i = state.queue.findIndex((q) => q.id === state.cur);\n  const track = op === 'select' ? state.queue.find((q) => q.id === extra.id) : state.queue.slice(i + 1).find((q) => stored.has(q.id));\n  if (!track || !stored.has(track.id)) return;\n  Object.assign(state, { cur: track.id, playing: true, loading: false, startedAt: serverNow() + 300 });\n  syncMusic();\n  renderRoom();\n}\n$('play').onclick = () => ctl(state.playing || state.loading ? 'pause' : 'play');\n$('next').onclick = () => ctl('next');\n$('seek').oninput = () => { seeking = true; $('t-cur').textContent = clock(($('seek').value / 1000) * (currentTrack()?.duration || 0)); };\n$('seek').onchange = () => { seeking = false; ctl('seek', { pos: ($('seek').value / 1000) * (currentTrack()?.duration || 0) * 1000 }); };\n$('unlock').onclick = () => resumeAudio();\n\n$('files').onchange = async (e) => {\n  const files = [...e.target.files];\n  e.target.value = '';\n  for (const [i, f] of files.entries()) {\n    const prefix = files.length > 1 ? `Envoi ${i + 1}/${files.length}` : 'Envoi';\n    try {\n      await new Promise((resolve, reject) => {\n        const x = new XMLHttpRequest();\n        x.open('POST', `/api/rooms/${roomCode}/tracks`);\n        x.setRequestHeader('Authorization', `Bearer ${token}`);\n        x.setRequestHeader('X-Title', encodeURIComponent(f.name));\n        x.setRequestHeader('Content-Type', 'application/octet-stream');\n        x.upload.onprogress = (p) => { $('upload').textContent = `${prefix} : ${f.name}, ${Math.round((p.loaded / p.total) * 100)} %`; };\n        x.onload = () => {\n          if (x.status === 201) return resolve();\n          let msg = 'Envoi refusé par le serveur.';\n          try { msg = JSON.parse(x.responseText).error || msg; } catch { /* réponse d'un proxy */ }\n          reject(new Error(msg));\n        };\n        x.onerror = () => reject(new Error('Envoi interrompu. Vérifie ta connexion et réessaie.'));\n        x.send(f);\n      });\n      $('upload').textContent = '';\n    } catch (err) { $('upload').textContent = `${f.name} : ${err.message}`; return; }\n  }\n};\n\nfor (const b of document.querySelectorAll('[data-close]')) b.onclick = () => b.closest('dialog').close();\nconst inviteUrl = () => `${location.origin}/#${roomCode}`;\n$('invite-btn').onclick = () => {\n  $('qr').src = `/api/qr?d=${encodeURIComponent(inviteUrl())}`;\n  $('invite-code').textContent = roomCode;\n  $('share').textContent = navigator.share ? 'Partager le lien' : 'Copier le lien';\n  $('invite').showModal();\n};\n$('share').onclick = async () => {\n  try {\n    if (navigator.share) await navigator.share({ title: `Cordée : ${state.name}`, url: inviteUrl() });\n    else { await navigator.clipboard.writeText(inviteUrl()); $('share').textContent = 'Lien copié'; }\n  } catch { /* partage annulé */ }\n};\n$('save-all').onclick = downloadAll;\n$('sing-btn').onclick = () => ctl('sing', { on: true });\n$('sing-stop').onclick = () => ctl('sing', { on: false });\n$('sing-me').onclick = () => { resumeAudio(); setMode('open'); };\n$('sing-listen').onclick = () => setMode('off');\n$('s-headset').onchange = (e) => { prefs.headset = e.target.checked; savePrefs(); if (voice.want) applyVoice(); };\n\n// Réglages\n$('settings-btn').onclick = async () => {\n  $('s-music').checked = prefs.music; $('s-voices').checked = prefs.voices; $('s-duck').checked = prefs.duck;\n  $('s-volume').value = prefs.volume; $('s-offset').value = prefs.offset; $('s-offset-out').textContent = `${prefs.offset} ms`;\n  $('settings').showModal();\n  try {\n    const mics = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'audioinput' && d.label);\n    $('s-mic').replaceChildren(new Option('Automatique', ''), ...mics.map((d) => new Option(d.label, d.deviceId)));\n    $('s-mic').value = prefs.mic;\n    if ($('s-mic').selectedIndex < 0) $('s-mic').value = '';\n  } catch { /* liste indisponible */ }\n};\n$('s-music').onchange = (e) => { prefs.music = e.target.checked; savePrefs(); syncMusic(); };\n$('s-voices').onchange = (e) => { prefs.voices = e.target.checked; savePrefs(); for (const p of people.values()) p.audio.muted = !prefs.voices; updateGain(); };\n$('s-duck').onchange = (e) => { prefs.duck = e.target.checked; savePrefs(); updateGain(); };\n$('s-volume').oninput = (e) => { prefs.volume = +e.target.value; savePrefs(); updateGain(); };\n$('s-offset').oninput = (e) => { prefs.offset = +e.target.value; $('s-offset-out').textContent = `${prefs.offset} ms`; savePrefs(); };\n$('s-mic').onchange = (e) => { prefs.mic = e.target.value; savePrefs(); voice.on = false; dropMic(); applyVoice(); };\n\nlet micChecked = false;\n$('pocket-btn').onclick = async () => {\n  resumeAudio();\n  keepAwake();\n  if (!micChecked && prefs.mode !== 'off' && !voice.on) { // l'autorisation doit être donnée écran visible\n    micChecked = await acquireMic();\n    if (!voice.want) dropMic();\n  }\n  $('pocket').hidden = false;\n};\n{\n  let t = 0;\n  const b = $('pocket-exit');\n  b.addEventListener('pointerdown', () => { t = setTimeout(() => { $('pocket').hidden = true; }, 2000); });\n  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(ev, () => clearTimeout(t));\n  b.addEventListener('contextmenu', (e) => e.preventDefault());\n}\n\n// Entrée et sortie\nfunction leaveRoom() {\n  stopped = true;\n  inRoom = false;\n  clearTimeout(retryTimer);\n  voice.want = voice.on = voice.speaking = false;\n  dropMic();\n  sound.token++;\n  sound.expect = sound.offline = false;\n  player.pause();\n  for (const id of [...people.keys()]) removePerson(id);\n  Object.assign(sound, { id: null });\n  memory.clear();\n  stored.clear();\n  state = null;\n  lock?.release?.().catch(() => {});\n  lock = null;\n  const old = ws;\n  ws = null;\n  old?.close();\n  $('room').hidden = true;\n  $('home').hidden = false;\n  $('join-btn').disabled = false;\n}\n$('leave').onclick = () => { $('settings').close(); leaveRoom(); showHome(); };\n\n$('join-form').onsubmit = (e) => {\n  e.preventDefault();\n  $('join-error').textContent = '';\n  if (!navigator.mediaDevices?.getUserMedia) {\n    $('join-error').textContent = 'Le micro exige une adresse en https. Ouvre le lien sécurisé du salon.';\n    return;\n  }\n  myName = $('name').value.trim();\n  roomCode = $('code').value.trim().toLowerCase();\n  if (!myName || !roomCode) return;\n  store.set('name', myName);\n  history.replaceState(null, '', `/#${roomCode}`);\n  $('join-btn').disabled = true;\n  // Créé pendant le geste de l'utilisateur, sinon iOS et Android bloquent le son\n  if (!ctx) {\n    ctx = new AudioContext();\n    setupHeadset();\n  }\n  setSession('playback');\n  ctx.resume();\n  idle(); // débloque la balise audio pendant le geste\n  updateGain();\n  keepAwake();\n  voice.want = prefs.mode === 'open';\n  stopped = false;\n  retry = 0;\n  connect();\n  if (voice.want) {\n    const t = setInterval(() => { if (stopped) return clearInterval(t); if (inRoom) { clearInterval(t); applyVoice(); } }, 100);\n  }\n};\n$('create-form').onsubmit = async (e) => {\n  e.preventDefault();\n  $('create-error').textContent = '';\n  try {\n    const res = await fetch('/api/rooms', { method: 'POST', body: JSON.stringify({ name: $('room-name').value, createCode: $('create-code').value.trim() }) });\n    const body = await res.json();\n    if (!res.ok) throw new Error(body.error);\n    location.hash = body.code;\n    $('create-box').open = false;\n    $('name').focus();\n  } catch (err) { $('create-error').textContent = err.message || 'Serveur injoignable.'; }\n};\nasync function showHome() {\n  $('name').value = store.get('name', '');\n  const code = location.hash.slice(1).toLowerCase();\n  $('code').value = code;\n  $('code-field').hidden = $('create-box').hidden = !!code;\n  $('home-lead').textContent = 'La même musique et la voix de tout le monde, chacun sur son téléphone.';\n  if (!code) return;\n  try {\n    const res = await fetch(`/api/rooms/${encodeURIComponent(code)}`);\n    const body = await res.json();\n    if (res.ok) {\n      $('home-lead').textContent = body.people.length ? `Salon « ${body.name} ». Déjà là : ${body.people.join(', ')}.` : `Salon « ${body.name} ». Tu seras la première personne connectée.`;\n    } else {\n      $('join-error').textContent = 'Ce salon n’existe pas ou a expiré.';\n      $('code-field').hidden = $('create-box').hidden = false;\n    }\n  } catch { $('join-error').textContent = 'Serveur injoignable. Vérifie ta connexion.'; }\n}\nwindow.addEventListener('hashchange', () => { if (!inRoom) showHome(); });\nshowHome();\n\n// Lecture seule, pour le diagnostic depuis la console et les tests\nwindow.cordee = {\n  get info() {\n    return {\n      drift: state?.playing && sound.expect && !player.paused ? Math.round(drift() * 1000) : null, playing: sound.expect && !player.paused,\n      clockOffset, title: currentTrack()?.title, level: player.muted ? 0 : player.volume, offline: sound.offline, stored: stored.size, rate: player.playbackRate,\n      micHeld: !!voice.track, micOn: voice.on, micSettings: voice.track?.getSettings(), lag: Math.round(align.lag * 1000),\n      people: [...people.values()].map((p) => ({ name: p.name, state: p.pc.connectionState, mic: p.mic, speaking: p.speaking })),\n    };\n  },\n  peers: () => [...people.values()].map((p) => p.pc),\n  headset: { talk: headsetTalk, mine: playMine },\n};\n" }, "/fonts/barlow-500.woff2": { "type": "font/woff2", "etag": '"2bb52fb4fc06f72b"', "base64": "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" }, "/fonts/barlow-600.woff2": { "type": "font/woff2", "etag": '"87bea23eaaaeb69e"', "base64": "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" }, "/fonts/barlow-700.woff2": { "type": "font/woff2", "etag": '"988f33884418f5bf"', "base64": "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" }, "/icon.png": { "type": "image/png", "etag": '"94959e5426139fd5"', "base64": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAIAAAB7GkOtAAAQAElEQVR4AezdCXxU1d3/8XOzQIAkJJDEkITIvolW+8i/9t+6VAUFt1Zbxa2uXWyrPkixjwVExI0qUrUW61K1atW69xG0KiqtC9q64QKEJWENJAQCSQhZ73OSQIQkk5k7c++de875+Iphcufcc8/v/Rvud3JnEhLSxp/DBwIIIICAgQIJgv8QQAABBIwUIACMbDtFIyCEAMF4AQLA+IcAAAggYKoAAWBq56kbAQSMFyAAjH0IUDgCCJguQACY/gigfgQQMFaAADC29RSOAAKmCuyrmwDYJ8GfCCCAgGECBIBhDadcBBBAYJ8AAbBPgj8RMEWAOhHYK0AA7IXgDwQQQMA0AQLAtI5TLwIIILBXgADYC2HOH1SKAAIItAkQAG0OfEYAAQSMEyAAjGs5BSOAgKkCHesmADqK8DUCCCBgiAABYEijKRMBBBDoKEAAdBThawR0FaAuBDoIEAAdQPgSAQQQMEWAADCl09SJAAIIdBAgADqA6PsllSGAAAIHChAAB3rwFQIIIGCMAAFgTKspFAEETBUIVTcBEEqG7QgggIDmAgSA5g2mPAQQQCCUAAEQSobtCOgiQB0IhBAgAELAsBkBBBDQXYAA0L3D1IcAAgiEECAAQsDos5lKEEAAga4FCICuXdiKAAIIaC9AAGjfYgpEAAFTBcLVTQCEE+J+BBBAQFMBAkDTxlIWAgggEE6AAAgnxP0IqCrAuhEII0AAhAHibgQQQEBXAQJA185SFwIIIBBGgAAIA6Tu3awcAQQQ6F6AAOjeh3sRQAABbQUIAG1bS2EIIGCqQKR1EwCRSjEOAQQQ0EyAANCsoZSDAAIIRCpAAEQqxTgEVBFgnQhEKEAARAjFMAQQQEA3AQJAt45SDwIIIBChAAEQIZQ6w1gpAgggEJkAARCZE6MQQAAB7QQIAO1aSkEIIGCqgNO6CQCnYoxHAAEENBEgADRpJGUggAACTgUIAKdijEcgqAKsCwGHAgSAQzCGI4AAAroIEAC6dJI6EEAAAYcCBIBDsOAOZ2UIIICAMwECwJkXoxFAAAFtBAgAbVpJIQggYKpAtHUTANHKsR8CCCCguAABoHgDWT4CCCAQrQABEK0c+yEQFAHWgUCUAgRAlHDshgACCKguQACo3kHWjwACCEQpQABECRec3VgJAgggEJ0AARCdG3shgAACygsQAMq3kAIQQMBUgVjrJgBiFWR/BBBAQFEBAkDRxrFsBBBAIFYBAiBWQfZHIF4CHBeBGAUIgBgB2R0BBBBQVYAAULVzrBsBBBCIUYAAiBEwfrtzZAQQQCA2AQIgNj/2RgABBJQVIACUbR0LRwABUwXcqpsAcEuSeRBAAAHFBAgAxRrGchFAAAG3BAgAtySZBwG/BDgOAi4JEAAuQTINAgggoJoAAaBax1gvAggg4JIAAeASpH/TcCQEEEDAHQECwB1HZkEAAQSUEyAAlGsZC0YAAVMF3K6bAHBblPkQQAABRQQIAEUaxTIRQAABtwUIALdFmQ8BrwSYFwGXBQgAl0GZDgEEEFBFgABQpVOsEwEEEHBZgABwGdS76ZgZAQQQcFeAAHDXk9kQQAABZQQIAGVaxUIRQMBUAa/qJgC8kmVeBBBAIOACBEDAG8TyEEAAAa8ECACvZJkXAbcEmAcBjwQIAI9gmRYBBBAIugABEPQOsT4EEEDAIwECwCNY96ZlJgQQQMAbAQLAG1dmRQABBAIvQAAEvkUsEAEETBXwum4CwGth5kcAAQQCKkAABLQxLAsBBBDwWoAA8FqY+RGIVoD9EPBYgADwGJjpEdBOoCCj/rSxu2acVPbspevfm7JmxYxVZbeskB/Lpxe9+99rn7how/lHVmb2btSubg0LIgA0bColIeCugDzjn9p6xn/+8vUls1d+NX3NExdtuvbEigmja8bm1ef1bUxJtuVHfkbTofl1p42tXnBO6brZq2Q8jCvc7e5KmM1dAQLAXU8XZ2MqBOImIM/4kw6pmnly2XOX7T3j/7X1jH/iyJp+vZsjXJaMh8VXrnvx8nVj8/ZEuAvDfBYgAHwG53AIBFEgP6PhlENarurIM/7a64vkc/ynLt447YSK8aMcnPG7LOz4kbvfvrL47CN2dnkvG+MrQADE15+jIxAfgfYzvrxQs2ZW0fLpq5+8eJO8qiPP+FlpTe6uqUeSePC8zbectsWybHdn1nY2vwojAPyS5jgIxFUgr+/e5/gdzvjyQk12qstn/C4L/dUxO247bWuXd7ExXgIEQLzkOS4C3gp0OOOvmLH3Ob5vZ/zO5V1x9I4zDtvVeTtb4iVAAMRLnuMiEEogyu1tV3WmT2h55VZexw/CGb9zJfefs3lQv/rO29kSFwECIC7sHBQBFwTkc/xJh1TJM/7+V3V+M77llVvXr+O7sNzWKXr1sGdNLGu9yaf4CxAA8e8BK0AgQoH2M/4zl66Xr9zK5/hPXbxRnvHjeFUnwpXvP+ysw6vG5PLG0P1J4nabAIgbfagDsx2BdoH9z/irry9qP+OfNLrGn1du21fi7o1fHVvh7oTMFp0AARCdG3sh4InAgPSGtqs68jl+hzN+jtvvzvSkgMgmPX1sdUJCpD9QFtmUjIpGgACIRo19EHBLoOWMP6blOn7bGX/lzNVtV3Xkc3ydzvgduNJTmo8eUtthI18K4bcBAeC3OMczXEBe1Zm474xfPKuo5Yx/Sct1fL3P+J2bfsohVZ03ssVnAQLAZ3AOZ5xA23P8304ob3uOL6/jP73vjN/fl5/ACqb44QW8Dhz/zhAA8e8BK9BMQD7Hl9fx2874a/Y9x/+f8dvCPsfXzKH7cgozG7ofwL0+CBAAPiBzCM0FctMaJo2pkmf8v126ftXMve/VaTvjK/1eHU/bltnLj98/4WkJGkxOAGjQRErwW0Ce8eV1/PYzftH1q5+6ZKM84588uuagdM5rEbWjVw9+MVxEUJ4OIgA85XUyOWMDLND5jC+v43PGD3DHWFpEAgRAREwMMk2g7Yx/3fjytqs68jk+Z3zTHgMm1EsAmNBlagwv0H7Gf/qSDfI6ftsZ/7oJ27iqE96OETELxGsCAiBe8hw3/gLyOr58ji/P+EUzi9rP+BPHVHMdP/69YQW+CBAAvjBzkAAIWJY9MmfPOd+svPX0La/8vGTTnBXyqo58ji/P+Lm8chuABrEE/wUIAP/NOaJPAgkJzWNy95x/ZOXvztjy2i9KNt9U9O9pxQ+cW/rLo3d8Z2htWkpg3oXikweHQaCjAAHQUYSv1RVITGg+NK/2wv+3Y973SxdfWVI6p2jp1OIF55T+/Ls7jhpc26dHs7qlsXIEvBAgALxQZU6fBJITm48oqL34WzvuOqv07auKt9y88t0pJff+aMtPvlM5rrCWd5r71AYOo6wAARD31rEABwI9k5qPLKy9/Nvb//DDze9MWbvlpqIlV5fc/cMtlxxV+c2Be3omOZiKoQggQADwGAi0QK/kpm8dvPtn36lYcPam969ZU3rTyjevLLnzzK0//tbOw/LqkpO4jh/o9rG4gAsQAAFvkHHL69Oj6f8PqfnFdyvuP3fTh1PlGb/o9V+tu/37ZeeP23XIgPqkRONAKFhngXjXRgDEuwPGHz8tpenoodVXHVvx0HmbPrp2zeabVr56xfrbziib/M1do3LrE3iEGv8IAcA7Af56eWfLzF0LZPRq+t7w6v8+btujF2z89DerN964cuHPN9x0atmPjtg1PLvesqyud2MrAgi4LUAAuC3KfJ0E+vVuPHFk9dTjtz3+442fX7d6/Y1FL/10w42nlP/gG1VDshosy9gzficpNiDgrwAB4K+3GUfLSm08aVTVb8aXP3nRhuXTi0pmr3r+8g2zJpaffmjVwf34Z0DMeBBQpQoCBIAKXQr8GvMzGiaOqZo+oaztd2eunbXqmcs2Tp+w7ZSx1fkZ/H78wPePBZoqQADErfOqH3hs3p5fHVPxzKXrS2avXD599dOXbPzN+Ap+d6bqbWX9RgkQAEa124ViExKaz/2vnf+Ztvq9KcW3nFZ20uiafr2bXZiXKRBAwHcBAsB3cpUPOK5w98fT1v5p8uYROVzKV7mRrD3OAkE5PAEQlE4Efx1XH1vxj1+sG5LFqT/4vWKFCEQkQABExMSg+WeWzjm1jB/E1fKRsGVX4itfpd76WtY5DxeMuHFY+rTRWpZJUZ0FCIDOJmzpKHDN8eWXfbuy41a+jlYg7vuV7kxa9FXqLa9lnf3nguFzho2YM+Kchwfe+nr2K1+lbalKjvvyWIBvAgSAb9SqHujUsbtumLhN1dWz7laB9jP+jx4qGDJ7+Mibhk9+eOBtr2e/ujxt6y7O+K1GRn4iAIxse8RF9+/TcO+PSiMezsCgCGyWz/G/7HPza1kdzvj/WJG2rZrfmh2UNsV9HQSA7y1Q6oAPnleaybs8VWjZpsrEhV+k3vSPrB8+VDD4hmGj5HP8Rwrnvp7NGV+F7sVtjQRA3OiDf+ATRlSdMKIm+Os0c4UbK5Ne/iJ1zqtZZz00UJ7xR9884txHB/7ujezXVqRV1HBVx8wHheOqCQDHZObscMV3d5hTbPArbTvj3/hK9pkPDhw0a/iYm4ef9+jA2xdnv74ilTN+8NvXtsKgfSYAgtaRoKwnPaVx/KjqoKzGyHVs2JH0v1+kdjjj3/Fm1hsrU7fv5jq+kY8Jt4smANwW1WW+E0fWWBa/qNnXdq7fnvT3z9Nmv5L9gwcKDp41/JBbhp//6EDO+L72wLCDEQCGNTzick/g6n/EVpEO7DRu3fbkl5al3fBK1vcfGCjP+GNvHX7BXwrmvZm1uChtB8/xO3GxwXUBAsB1Uk0mPGRAnSaVBKkMecZ/8bPUWYuyz7h/YOH1Iw69ddiFjxXc+Wb2m0WpnPGD1ChT1kIAmNJpp3VmpzY63YXxnQVKtid3OOP/+PGB89/KemtVamVtYufxbEHATwECwDdtxQ6Um8Y/5BJNy4orkl74LO36hdmn3z+wYObww24dxhk/Gkf28UWAAPCFWcGDJCfZCq46Dkteuy35+dYz/ml/KpRn/G/cNvyixwt+/3bW26tSd+3hvTpx6AiHjFyAAIjcipEICNu215QnP/dp2syXc079U2H+zBGHzx12cesZf8nqPpzxeYh0LRDUrQRAUDvDuoIh0OGMX3D9yCN+N+ySJwruWtL/n6v7VO3hOn4w+sQqohIgAKJiYyd9BeQZf3V58rOfpM94OeeU+wbmz+SMr2+zja+MADD+IWA8gDzjryrv8cwn6dNfzp60QF7VGfnN3w279K/5dy/p/681qdV1sT/HN54YgKAKEABB7Qzr8kygpj7hvbW9717STz7Hn3hfYd6Mkf/1u6GX/TX/niVZ76ztwxnfM3gmDpwAARC4lrAg1wV211lLi3st+FfmT58ccOTtQwZMH3HygoNnvHzQ3Uv6v7umT009z/FdJ2dCNQQIAM/7xAH8F6hrFP9Zn/LAuxm/eHrAUfMG510/khEj8wAAEABJREFUYsIfB/3m77lPfZxRVNZTCH7HkeA/BKQAASAR+FBeoKHR+nRjysNLM658Jve78wflTh95/D2Dp7444PH/ZHy1JaW5mce58i2mAC8E+IvhhSpzei7Q2CQ+39TzsQ/7Tnk+97i7Ds6dMeKYuwZf/dyARz/MXLa5VxNnfM87wAEiEQj6GAIg6B1ifW0Czc1i+ZYeT/w7/dcvHHTCPQcPmDHyO78f8stn8h56P/Pjjb0bmngktznxGQEHAvy1cYDFUD8FWt6dWZb89Mfp//NSzoR7CwfMGPGteUOv+Fv+/e/1+/f63nWNPHT97AbH0lOAv0V69lXRqtZua/ktCzNezpm0oPXdmbcP+8mT+X98p//Skj61Deq9V0fRLrBscwQIAHN6HcRK2/7VwxteyWr73ZmHz235LQt3L+n/zlrenRnEfrEmzQQIAM0aqlg5h7T+q4d3vpnN785UrHMsVwsBAsCzNjIxAgggEGwBAiDY/WF1CCCAgGcCBIBntEyMAAKmCqhSNwGgSqdYJwIIIOCyAAHgMijTIYAAAqoIEACqdIp1qiPAShFQRIAAUKRRLBMBBBBwW4AAcFuU+RBAAAFFBAgA1xvFhAgggIAaAgSAGn1ilQgggIDrAgSA66RMiAACpgqoVjcBoFrHWC8CCCDgkgAB4BIk0yCAAAKqCRAAqnWM9QZXgJUhoJgAAaBYw1guAggg4JYAAeCWJPMggAACigkQAK41jIkQQAABtQQIALX6xWoRQAAB1wQIANcomQgBBEwVULVuAkDVzrFuBBBAIEYBAiBGQHZHAAEEVBUgAFTtHOsOjgArQUBRAQJA0caxbAQQQCBWAQIgVkH2RwABBBQVIABibhwTIIAAAmoKEABq9o1VI4AAAjELEAAxEzIBAgiYKqB63QSA6h1k/QgggECUAgRAlHDshgACCKguQACo3kHWHz8BjoyA4gIEgOINZPkIIIBAtAIEQLRy7IcAAggoLkAARN1AdkQAAQTUFiAA1O4fq0cAAQSiFiAAoqZjRwQQMFVAl7oJAF06SR0IIICAQwECwCEYwxFAAAFdBAgAXTpJHf4JcCQENBEgADRpJGUggAACTgUIAKdijEcAAQQ0ESAAHDeSHRBAAAE9BAgAPfpIFQgggIBjAQLAMRk7IICAqQK61U0A6NZR6kEAAQQiFCAAIoRiGAIIIKCbAAGgW0epxzsBZkZAMwECQLOGUg4CCCAQqQABEKkU4xBAAAHNBAiAiBvKQAQQQEAvAQJAr35SDQIIIBCxAAEQMRUDEUDAVAFd6yYAdO0sdSGAAAJhBAiAMEDcjQACCOgqQADo2lnqck+AmRDQVIAA0LSxlIUAAgiEEyAAwglxPwIIIKCpAAEQtrEMQAABBPQUIAD07CtVIYAAAmEFCICwRAxAAAFTBXSvmwDQvcPUhwACCIQQIABCwLAZAQQQ0F2AANC9w9QXvQB7IqC5AAGgeYMpDwEEEAglQACEkmE7AgggoLkAARCywdyBAAII6C1AAOjdX6pDAAEEQgoQACFpuAMBBEwVMKVuAsCUTlMnAggg0EGAAOgAwpcIIICAKQIEgCmdps7IBRiJgCECBIAhjaZMBBBAoKMAAdBRhK8RQAABQwQIgE6NZgMCCCBghgABYEafqRIBBBDoJEAAdCJhAwIImCpgWt0EgGkdp14EEEBgrwABsBeCPxBAAAHTBAgA0zpOvaEFuAcBwwQIAMMaTrkIIIDAPgECYJ8EfyKAAAKGCRAA7Q3nBgIIIGCWAAFgVr+pFgEEEGgXIADaKbiBAAKmCphaNwFgauepGwEEjBcgAIx/CACAAAKmChAApnaeur8W4BYChgoQAIY2nrIRQAABAoDHAAIIIGCoAAEgDO08ZSOAgPECBIDxDwEAEEDAVAECwNTOUzcCCAjTCQgA0x8B1I8AAsYKEADGtp7CEUDAdAECwPRHgMn1UzsChgsQAIY/ACgfAQTMFSAAzO09lSOAgOECBgeA4Z2nfAQQMF6AADD+IQAAAgiYKkAAmNp56kbAYAFKbxMgANoc+IwAAggYJ0AAGNdyCkYAAQTaBAiANgc+myRArQgg0CpAALQy8AkBBBAwT4AAMK/nVIwAAgi0ChgYAK118wkBBBAwXoAAMP4hAAACCJgqQACY2nnqRsBAAUo+UIAAONCDrxBAAAFjBAgAY1pNoQgggMCBAgTAgR58pbMAtSGAwAECBMABHHyBAAIImCNAAJjTaypFAAEEDhAwKAAOqJsvEEAAAeMFCADjHwIAqCOQl2Sf0Nu+MN2e2s+em20/MsBeWCCWFNofHWyvGGyvH2rvGiHkh7yxfHDLRnmXHCCHycHXZLbsKHeXk6hTMSv1VoAA8NaX2RGIScC2x/SwL+srHsy1vxxsrxhivVBg3Ztrzcqyrsi0zkyzju4tjkixhve08pKtjERLtP4nb+Qnt2yUd8kBcpgcfEN2y45ydzmJnEpOeGm6PbqHELbdupPen6iuawECoGsXtiIQL4EEYY/raV+dKZ7OE+uGWksHWfMPEmenWwOT957fY1+YnEpO+Ptc64NBLYd4Ks++KsM+MkXIQ8c+OTMoJEAAKNQslqqzQKpln59uP5snNg8Viw+25mSLiakiM8nzkuUhJqVaN+VYbxa2HFouQC5D1LsWNp4XwAFiECAAYsBjV0UEgrzMnkKc1kc8NsBeO9RakGtNSBW9913J8X/Z8tByAXIZ4vER4o18UZIqGkkC//vg3xEJAP+sORIC+wukW/a0fvbKofYT+eKMNCslUH8XmxJEcbp4faB4cpj4pL9oDNTi9lfkdkwC9DUmPnZGIAoBeeqf0d/+coiYmWX1i9/z/YhWvidJ/CdHPDm0JQbqOF1EZKbQIAM6qlA3WKruAonCviJDLBsiru1v9Q34qX//XrTFwNNDxReZonn/O7ittgABoHb/WL1CAif2Fh8MsubmiKA/6w9lWpck3s8Vzw4RG/qEGsJ2tQQIALX6xWqVFBieLJ7LF88XiBE9lFz/AYve2VO8WiheGSgqFSjmgJXzRScBAqATCRsQcFXgvHTx/iAxXrMnzRtTxXNDRFFfV6mYzG+BBL8PyPEQMEYgxRILDhL35YoeWr6XstkSS/LE2wN4q6i6j2gCQN3esfJwAnG9f0iyeKtQnK/9U+RVGeLFQaLa+59Yi2s3dT04AaBrZ6krngJHpYglheKQnvFcg3/H3pHS8spwaW//jsiRXBIgAFyCZBoE9glMThMvDxR9E/d9bcKfDYli0UCxUvvvd3TrpcYBoFurqEcJgeuz7PsHaHrRv/sGNCeIf+aJj7K6H8W9gRIgAALVDhajtsDsLPvX/bR8wTfivnycLT7Mjng0A+MsQADEuQEcXhuB6/rZUww/+7f18rOs+H8f0LYSPocTIADCCXE/AhEITMkU12WZ/dx/fyX5fcCn/fffwO1gChAAwewLq1JJ4MpMMZvLHh069u8csSKjwza+DJoAARC0jrCe2AV8neHoXmIOL3x2Sf6vXLGJ94Z2SROUjQRAUDrBOlQUyE4UDw8QCVz76bp5lngrX+w26v2wXUMEdisBENjWsLCgC8jTvjz75/AzsN00qjapJQPsbkZwVzwFNAyAeHJybJMErsiwj+EKR9iOb+4jvswMO4oBcREgAOLCzkGVF8hLEjN420+EbfxPNr8sKEIqn4cRAD6DczhNBOZli1T+9kTYzIZE8UFOhGNjG8bezgR4CDvzYjQCUuDE3vYpafJPPiIWWNtXbOZ6WcRcfg0kAPyS5ji6CPSwxNwc+QKwLvX4Vsc7uaIJN9+4IzoQARARE4OUEPBnkeN728N7+HMovY6ys6fY0EevkpSvhgBQvoUU4LPANf15Ghst+Wf8yFy0dN7sRwB448qsmgqM62mPS9G0Nh/KKusltsLnA3Skh9AoACItmXEIRC9wKb/eJnq81j2L+EdjWh2C8YkACEYfWIUKAklCnJ7G9Z/YWrUuXTTFNgN7uydAALhnyUy6CxzX207jb0yMXa5NEpvdfyk4xkUZuzsPZ2NbT+GOBc7ivf+OzbraoSS1q61si4MAARAHdA6pogDXf1zrGleBXKOMdSICIFZBn/fP69twwoiqC8ftmHr8trmnb3nkgo0Lf75uydVrP5q2esWMVetvXLnr9uXyQ95YPr1IbpR3yQFymBx8zfHlcke5u5zE52V7ezhfZh/dk+s/LkHLq0CVPV2ai2liEiAAYuLzZWd7TO6ey76948FzN37521UrZqx+4Scb7z17y6yJ5VccvePMb1QdPXT3EQV1w3Ma8vo2ZvRqbluSvJGf0SQ3yrvkADlMDr5h4ja5o9xdTiKnkhNeetT20bl1QvDretvYuvs8ogcv/3bn4+w+AsCZl1ejCQCvZGOZNyGheVzh7quPrXj6kg3rZhctnVo8/8wtZ3+zamBmYyzT7r+vnEpO+Puztn4wda08xFOXbLjq2IojC2vlofcfxu12gcN6EpPtGDHfqOA7gJgN3ZhAgwBwgyEYc6T2bDr/yMpnL12/+caixVeum3Nq2cQx1Zm99z6p926N8hCTxlTfdGrZm1eWyEPLBchl8G1BB/BDOWV1EInlS74DiEXPvX0JAPcso52pZ1LzaWN3PXbhxrWzVi04p3TC6Jre8XuyKQ8tFyCX0VqNfM7b9tH6ldmf+iZyCci9R4B8GcC9yZgpagECIGo6F3ZMT2mcdkL5yhmrnrho0xmHVaUky7OtC9O6NIU837V98M1Ai2iGFajutCxJ4f/rXDrzKEwQiKXThvi0QZ76Z5xU9uVv18w8eVu/Pp5f5ImtSEtYcgK79aVic0+CfAcgHwRufZRV9EyfNtqt2ZgnagECIGq6KHdMTGi+4ujty65bc+2JFX33vWknyrl83c1qjQF5SJkB8kPeMOujb6KJVXvUYzA9gnU6LQHgVCym8SeOrP5gavHc07f28/6l3ZgWGnJnS7TkgPwsAvAfS0AAgZgECICY+CLfeXh23XOXrX/+8g0jcuoj34uRwRHYyb9m5V4zwHTPMqaZCICY+CLc+bwjK9+/Zu34UTURjmdYAAV2NnEJyLW2gOkaZWwTKRwAsRXu094pSc0Lzt583zmlPZJ8OiKH8Uig0ubCl2u0YLpGGdtEBEBsft3uPSSr/q2rSs4ft7PbUdyphsD6er4DcK1TYLpGGdtEBEBsfqH3PmrQ7iVXFR8yoC70EO5RSWBZHd8BuNavmDFdW4nhExEAnjwAJv9X5cs/W6fUuzw9cdBp0iK+A3CvnZ/X8e2Ue5oxzEQAxIAXYtfrTy67f7LJF/31/Ltd1BCi32x2LrCMb4ydo3mxBwHgsursSVt/fUKFy5MqNp28VOJtBsTFY3W9VRPwH9mOi4vzg+5ssst4T61zNy/2IADcVL1ufPmU7213c0ZV55IZoOrSQ61bZtrbvI83lI6T7e/s1vDh4QQgQGMJANeaMeV7266bsM216XSYSJ4zdSijvTh3TR4AABAASURBVIZnq9tvciN6ARijt3N7TwUDwG0CV+a78piK2ZPKXZlKo0l0e6L3j2rBK8ExPj4bbCEZY5yE3d0SIABckDx6aM2cU8pcmIgpgi1QbYvX+SYgth69Vi0kY2xzsLdrAgRArJTZqY0Pn78pAchYIdXY/6Gdul3X8tk9RkCfV6v94ThvxdRiy7Ll2T8nrSmmWdhZHYE3dlsf71FnuQFb6ad7hAQM2KKMXg4BEFP7r/jO9mOG7Y5pClN21ueJ8z07TOmZ63XOrdDnYeA6TlwmJACiZ8/r2zDjZF74jRDQjReEIzyUx8NerBKr+ZXezpHX1IuFNfo8DJwDBHEPAiD6rsz7/pbUnjyjiRxQEyt5ve/aMk1qibx5sY+cBlrsiG7PQABEKXriyOpTxvKOEEd6+jz7kxeyF1Y5qt30wZJLopmuELz6FQqAAOH1SGyee/rWAC2Ipfgu8OtyUcdvhoiMvapZSK7IxjLKVwECIBru8aOqh/MvO0YjJ/fR5OLJpkZx53ZNapFd8fTjjgohuTw9BJNHJ0AARON2zfH8wp9o3Fr30edC0O3brU94S2hrU7v59O5u4cL7pro5AHfFIEAAOMYbV7h7XGGt493Y4WsBTZ44NwpxwWZRJv/4ujRuHSBQ3iguLBUIHYASpC8IAMfduPQo3gfuGE3XHTY0iotLRbMmieZylxrslrP/tiaXp2U6FwUIAGeYSQn26Yfy5h9naJ1GO70K1GmCIG14p1Zcwy+C6qoj08rEe3yr3JVMcLYRAM56cdzwmrQU3vzhDE370X/eKWbxE4EHtlmCSJYDt/FV4AQIAGctOesbO53twOiuBXS7aDJ/h5jPm4L29VpSSJB9X/FncAUUCIDg4HH9x71eaHUVqI1l1jbrocq2m0Z/lgiSwmgCdYonABz0anTuHq7/OPAKM1S3bwJkuVO22neY/X3AvApbIkgKPpQQIAActGkEP/zlQMvIoZZ14zbrp6WiScN0C9PQeltcXipmV1jCssIMdXA3Q70VIAAc+B6Wx4/9OOAyduhTVeKHm8ROk97+uL1JTNog/sbvR1LtQU8AOOjYoXl1DkYz1GCBxbvFMevF+2a8CfKDWnHcevEhz44UfMATAA6a1rcXbwB1wBVuaPgLBeFmCPT9xQ1i4gb7tgp5OUjb60ENzS3vfz1pg13SEOhesLhQAgRAKJkutmek8DPtXbBEu0nb02I7SLOwbqmQMWCt1fEfkCmuF9/bIObvELLM9pK5oZYAAeCgX3wH4AAr3NCyqqT0aaPDjdLh/qV7xLfX2fMq7Dpbk8yThczfbh+1zl7GNVHFH6EBDoDgyfbtZdLreh77G4VZa1uzK6xxxeKlKuUzQJYgC5m1zZJFefwYYXrPBQgAz4k5AAJtAiWN1oWl1rHrxKJqJWNALlsuXpYgC2mriM+qCxAADjq4szbRwWiGditgLOYndWLyZuuoElueT7sVCsqdzbZ4oUrIBctly8X7syyO4o8AAeDAeWctXA64uh9qOOZX9ZY8n8qzqjy3yjNs91bxurfJtp/cZY8rsS8qFXLB8VoGx/VOgDOaA9vKPUkORjO0WwEwJY88q8pz66HF9u0VYmtDgK4LycXIV63HrBU/22KtatD8DbuyEcZ+EAAOWr9+OwHggKv7od1hdr+ndvduaLTmVIhRxeK8zfYbNbb8L14lykMvrhEXbLblYuSr1qVNnPrj1QqfjksAOIBetjnFwWiGdisAZgeeJmG9XG2duckasMaavEk8Umlv8ut7AnkgebhzN9ny0D/YJP5ebcnFdFgeX2opQAA4aGtRWQ8HoxnarcDnpGkIn93NYlGNuKrMGl3c8lrxL7fYf9oh3t9tV7n3G+bkVHJCOa2cXL4OIQ8kD7ewxpKHDrEoNuspEMAACC50UXnP4C5OtZUt2wxm+J7JFwke22VNKxcnbbTy11hHFNuTN9nXldkP7Gi5WBThDxjLYfLCjtzlt+VC7i4nkVPJCeW0cnJ5iPDrYISmAgSAg8auLu9RU89VUQdioYburE0oq0oOdS/bQwmsabAW1Vj3VlpTy1suFh1eItKLwn/IYfLCjtzlDzvk9xaWnCTU/Gw3TYAAcNBx27beLurjYAeGhhB4Z03vEPew2WwBqvdXgABw5v3sZ+nOdmB0VwIwdqXCNgT8FiAAnIn/Y3lqPb8S1JlZx9ENTUIydtzK1wgg4LsAAeCMvLou8fUVqc72YfSBAq8tT5WMB25r+4rPCCDgqwAB4Jj7oaWZjvdhh/0EANwPg5sIxFOAAHCs/8bKPh9v4CfCHLu17fDpxhQJ2HabzwggEF+BAAVAfCGcHN2655/9nIxn7NcCc9/oLwRvpRX8h0AQBAiAaLrw4rL01eX8VLBjujXlyQu/THO8GzsggIA3AgRANK5Nzda1Lx0UzZ5m7zPtpVzB03/Bf50F2BIfAQIgSvc3VqYu/IK3AznQk1wSzcEODEUAAY8FCIDogX/9Ym5dI5ezIwKs2pMguSIayiAEEPBLgACIXnrTzuQ735QvaUY/gzl73vFmf8kVql62I4BAXAQIgJjYb1+c9clG3hIaxvDdtb3uWUJShlHibgT8FyAAYjJvbLYueLSgrCoxplm03rm8OvHCvxRIKK2rpDgElBQIQAAo6fb1ojdUJl/8eH5z89dbuNUu0NAk5Nl/W01S+xZuIIBAcAQIABd68c7aPte8kOvCRNpNMe3F3PeK+c3P2vWVgnQRIADc6eSfl2bOWpTtzly6zCJBJIsu1VCHJwJMGl8BAsA1//lvZc1/i18RsddTUkiQvV/wBwIIBFKAAHCzLbMWHfTQ+xluzqjmXBJBUqi5dlaNgEECBIDLzZ7yfO4di41+y+O8xf0lQkSsDEIAgbgKEACu81s3vprz06cGNJn3vqD6RnH5X/Nmv5oj+IU/gv8QUECAAPCkSU99lPHDhwburDWId3tN4qT7Dv7bJ309AWVSBBDwQCCOZygPqgnSlIuLUo+5a/D7xb2CtCiv1vJBSa/j7h704Tre8emVMPMi4IUAAeCF6t45iyt6TLyv8LbXszS+HNTQaM1alH3SgsKS7fwDCXv7zh8IqCJAAHjbqebmhFtey5644OC125K9PVI8Zi+uSP7ePYPmv5Uly4zH8TmmsgIsPBgCBIAffVha0vvbdw6et7h/XaMfh/PhGLKQ+W/1O2re4GWb+V14PnhzCAQ8ESAAPGHtPGltQ+LsV3PG3T70pWXK/5uIsgRZyKxFB8miOlfKFgQQUEWAAPC1U/JC+YWPFRx716BFX/bx9cAuHWzRV6ly8bIEWUgMU7IrAggEQoAAiEMbPtnYa/IjhfL6iSox0NwsXvgsTS548sMD5eLjQMYhEUDAAwECwAPUyKb8aktKWwzIc6s8w0a2k9+jmprFkx+lj7tjyEWPF8gF+314jocAAl4KxCEAvCxHvbnlWVWeWw+9bejti/tv3RWgf1hGLka+aj3m5mE/eyp/VXlP9WRZMQIIhBMgAMIJ+XL/hh095ryaM+rmYec9mv/Gyj62bfty2C4OIg+9uKjPBX/Jl4uRr1qX7tLw3atdlM0mBIwUIAAC1Pam5oSXv0g/88HCATNGTX6k4JGlfTdV+vQ9gTyQPNy5j+TLQ//ggcK/f54uFxMgGpaiiQBlBEuAAAhWP9pWs7s+YdGXaVc9lzf65hHypddf/i33T+9mvl/cq2qP1TYg9s9yKjmhnPaXz+TKQ8gDycMt/DJdHjr2yZkBAQSUECAAgt4m+SLBY//OnPZi7kl/HJQ/c9QRc4dMfrjgur/nPPBuhrxYFOEPGMth8sKO3OW3/5sjd5eTyKnkhHLaxz7MlIcIugLrQwABDwQIAA9QvZxyzbaei75Ku/df/ae+OEBeLDp87rD0aaPDfshh8sKO3OUP/+wvd5eTeLnGkHNzBwIIBEqAAAhUO1gMAggg4J8AAeCfNUdCAAEEAiXgYwAEqm4WgwACCBgvQAAY/xAAAAEETBUgAEztPHUj4KMAhwqmAAEQzL6wKgQQQMBzAQLAc2IOgAACCARTgAAIZl/0WhXVIIBAIAUIgEC2hUUhgAAC3gsQAN4bcwQEEEAgkAI+BEAg62ZRCCCAgPECBIDxDwEAEEDAVAECwNTOUzcCPghwiGALEADB7g+rQwABBDwTIAA8o2ViBBBAINgCBECw+6P26lg9AggEWoAACHR7WBwCCCDgnQAB4J0tMyOAAAKBFvAwAAJdN4tDAAEEjBcgAIx/CACAAAKmChAApnaeuhHwUICp1RAgANToE6tEAAEEXBcgAFwnZUIEEEBADQECQI0+qbVKVosAAkoIEABKtIlFIoAAAu4LEADumzIjAgggoISABwGgRN0sEgEEEDBegAAw/iEAAAIImCpAAJjaeepGwAMBplRLgABQq1+sFgEEEHBNgABwjZKJEEAAAbUECAC1+hXs1bI6BBBQSoAAUKpdLBYBBBBwT4AAcM+SmRBAAAGlBFwMAKXqZrEIIICA8QIEgPEPAQAQQMBUAQLA1M5TNwIuCjCVmgIEgJp9Y9UIIIBAzAIEQMyETIAAAgioKUAAqNm3YK2a1SCAgJICBICSbWPRCCCAQOwCBEDshsyAAAIIKCngQgAoWTeLRgABBIwXIACMfwgAgAACpgoQAKZ2nroRcEGAKdQWIADU7h+rRwABBKIWIACipmNHBBBAQG0BAkDt/sV39RwdAQSUFiAAlG4fi0cAAQSiFyAAordjTwQQQEBpgRgCQOm6WTwCCCBgvAABYPxDAAAEEDBVgAAwtfPUjUAMAuyqhwABoEcfqQIBBBBwLEAAOCZjBwQQQEAPAQJAjz76WwVHQwABLQQIAC3aSBEIIICAcwECwLkZeyCAAAJaCEQRAFrUTREIIICA8QIEgPEPAQAQQMBUAQLA1M5TNwJRCLCLXgIEgF79pBoEEEAgYgECIGIqBiKAAAJ6CRAAevXT22qYHQEEtBIgALRqJ8UggAACkQsQAJFbMRIBBBDQSsBBAGhVN8UggAACxgsQAMY/BABAAAFTBQgAUztP3Qg4EGCongIEgJ59pSoEEEAgrAABEJaIAQgggICeAgSAnn11typmQwABLQUIAC3bSlEIIIBAeAECILwRIxBAAAEtBSIIAC3rpigEEEDAeAECwPiHAAAIIGCqAAFgauepG4EIBBiitwABoHd/qQ4BBBAIKUAAhKThDgQQQEBvAQJA7/7GVh17I4CA1gIEgNbtpTgEEEAgtAABENqGexBAAAGtBboJAK3rpjgEEEDAeAECwPiHAAAIIGCqAAFgauepG4FuBLjLDAECwIw+UyUCCCDQSYAA6ETCBgQQQMAMAQLAjD47q5LRCCBghAABYESbKRIBBBDoLEAAdDZhCwIIIGCEQBcBYETdFIkAAggYL0AAGP8QAAABBEwVIABM7Tx1I9CFAJvMEiAAzOo31SKAAALtAgRAOwU3EEAAAbMECACz+t19tdyLAAJGCRBfVn6hAAAAmklEQVQARrWbYhFAAIGvBQiAry24hQACCBglsF8AGFU3xSKAAALGCxAAxj8EAEAAAVMFCABTO0/dCOwnwE0zBQgAM/tO1QgggIAgAHgQIIAAAoYKEACGNv6AsvkCAQSMFCAAjGw7RSOAAAKCS0A8CBBAAAFTBRKEMLV06kYAAQTMFuASkNn9p3oEEDBYgAAwuPmUjgACZgv8HwAAAP//2hb8TAAAAAZJREFUAwDfPyWmMCS2NgAAAABJRU5ErkJggg==" }, "/": { "type": "text/html; charset=utf-8", "etag": '"82e0197291ac4c41"', "text": '<!DOCTYPE html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<meta name="theme-color" content="#0d4557">\n<meta name="robots" content="noindex">\n<title>Cordée</title>\n<link rel="manifest" href="/manifest.webmanifest">\n<link rel="icon" href="/icon.png">\n<link rel="apple-touch-icon" href="/icon.png">\n<link rel="stylesheet" href="/style.css">\n</head>\n<body>\n\n<main id="home" class="home">\n  <h1>Cordée</h1>\n  <p id="home-lead">La même musique et la voix de tout le monde, chacun sur son téléphone.</p>\n\n  <form id="join-form">\n    <label for="name">Ton prénom</label>\n    <input id="name" maxlength="20" autocomplete="given-name" required>\n    <div id="code-field">\n      <label for="code">Code du salon</label>\n      <input id="code" maxlength="8" autocapitalize="none" autocomplete="off" spellcheck="false" required>\n    </div>\n    <button class="btn-main" id="join-btn">Rejoindre</button>\n    <p class="error" id="join-error" role="alert"></p>\n  </form>\n\n  <details id="create-box">\n    <summary>Ouvrir un nouveau salon</summary>\n    <form id="create-form">\n      <label for="room-name">Nom du salon</label>\n      <input id="room-name" maxlength="40" placeholder="Ski février">\n      <label for="create-code">Code de création</label>\n      <input id="create-code" autocapitalize="none" autocomplete="off" spellcheck="false" required>\n      <button class="btn-plain">Ouvrir le salon</button>\n      <p class="error" id="create-error" role="alert"></p>\n    </form>\n  </details>\n</main>\n\n<main id="room" class="room" hidden>\n  <header class="top">\n    <h2 id="room-title"></h2>\n    <button class="btn-small" id="invite-btn">Inviter</button>\n    <button class="btn-small" id="settings-btn">Réglages</button>\n  </header>\n  <p id="status" class="status" role="status" hidden></p>\n  <button id="unlock" class="unlock" hidden>Le navigateur bloque le son. Touche ici pour l’activer.</button>\n\n  <ul id="people-list" class="people" aria-label="Participants"></ul>\n\n  <section class="player" id="player" aria-label="Musique">\n    <p id="track-title" class="track-title"></p>\n    <p id="track-info" class="track-info"></p>\n    <input type="range" id="seek" min="0" max="1000" value="0" aria-label="Position dans le morceau">\n    <div class="times"><span id="t-cur">0:00</span><span id="t-end">0:00</span></div>\n    <div class="controls">\n      <button id="play" class="btn-play">Lecture</button>\n      <button id="next" class="btn-plain">Suivant</button>\n    </div>\n  </section>\n\n  <section class="sources">\n    <button id="pocket-btn" class="btn-main">Mettre en poche</button>\n    <button id="sing-btn" class="btn-plain">Karaoké</button>\n  </section>\n\n  <section id="sing-card" class="sing-card" hidden>\n    <p class="track-title">Karaoké</p>\n    <div class="controls">\n      <button id="sing-me" class="btn-plain" aria-pressed="false">Je chante</button>\n      <button id="sing-listen" class="btn-plain" aria-pressed="false">J’écoute</button>\n      <button id="sing-stop" class="btn-quiet">Terminer</button>\n    </div>\n    <label class="check"><input type="checkbox" id="s-headset"> <span>J’ai un casque ou une oreillette<small>Ma voix passe sans filtre, bien plus naturelle. À ne pas cocher sur haut-parleur : ça siffle.</small></span></label>\n    <p id="sing-info" class="hint"></p>\n  </section>\n\n  <section class="queue" id="queue-box" aria-label="File d’attente">\n    <ol id="queue"></ol>\n    <div class="controls">\n      <label class="btn-plain" for="files">Ajouter mes MP3</label>\n      <input type="file" id="files" multiple accept=".mp3,.m4a,.aac,.wav,.flac,audio/*">\n      <button id="save-all" class="btn-plain" hidden></button>\n    </div>\n    <p id="saved" class="track-info" hidden>Tous les morceaux sont sur ce téléphone.</p>\n    <p id="upload" class="track-info" role="status"></p>\n  </section>\n\n  <footer class="talk">\n    <div class="modes" role="radiogroup" aria-label="Micro">\n      <button role="radio" data-mode="ptt">Talkie</button>\n      <button role="radio" data-mode="open">Micro ouvert</button>\n      <button role="radio" data-mode="off">Écoute</button>\n    </div>\n    <button id="talk" class="talk-btn"><span id="talk-main"></span><span id="talk-sub"></span></button>\n  </footer>\n</main>\n\n<dialog id="invite">\n  <h3>Inviter dans le salon</h3>\n  <img id="qr" alt="QR code du lien d’invitation" width="240" height="240">\n  <p>Code : <strong id="invite-code"></strong></p>\n  <div class="controls">\n    <button id="share" class="btn-main">Partager le lien</button>\n    <button class="btn-quiet" data-close>Fermer</button>\n  </div>\n</dialog>\n\n<dialog id="settings">\n  <h3>Réglages de ce téléphone</h3>\n  <label class="check"><input type="checkbox" id="s-music"> <span>Jouer la musique ici<small>À décocher si un autre téléphone est déjà relié à l’enceinte</small></span></label>\n  <label class="check"><input type="checkbox" id="s-voices"> <span>Entendre les voix<small>À décocher quand vous êtes côte à côte, pour éviter l’écho</small></span></label>\n  <label class="check"><input type="checkbox" id="s-duck"> <span>Baisser la musique quand quelqu’un parle</span></label>\n  <label for="s-volume">Volume de la musique</label>\n  <input type="range" id="s-volume" min="0" max="100">\n  <label for="s-mic">Micro</label>\n  <select id="s-mic"><option value="">Automatique</option></select>\n  <label for="s-offset">Décalage de la musique : <output id="s-offset-out"></output></label>\n  <input type="range" id="s-offset" min="-500" max="500" step="10">\n  <p class="hint">Le Bluetooth ajoute un retard propre à chaque appareil. Si ce téléphone est en retard sur les autres, augmente la valeur.</p>\n  <button class="btn-quiet" data-close>Fermer</button>\n  <button id="leave" class="btn-quiet">Quitter le salon</button>\n</dialog>\n\n<div id="pocket" class="pocket" hidden>\n  <div>\n    <p>Au casque ou aux lunettes</p>\n    <ul>\n      <li>1 tape : parler</li>\n      <li>2 tapes : morceau suivant</li>\n      <li>3 tapes : ma chanson pour tout le monde</li>\n    </ul>\n    <p>Ne verrouille pas le téléphone, mets-le en poche comme ça.</p>\n  </div>\n  <button id="pocket-exit">Reste appuyé 2 secondes pour sortir</button>\n</div>\n\n<div id="audios" hidden></div>\n<script type="module" src="/app.js"><\/script>\n</body>\n</html>\n' }, "/manifest.webmanifest": { "type": "application/manifest+json", "etag": '"e09b8db173fb6903"', "text": '{ "name": "Cordée", "short_name": "Cordée", "lang": "fr", "start_url": "/", "display": "standalone", "background_color": "#0d4557", "theme_color": "#0d4557",\n  "icons": [{ "src": "/icon.png", "sizes": "512x512", "type": "image/png", "purpose": "any" }] }\n' }, "/style.css": { "type": "text/css; charset=utf-8", "etag": '"282aafcf34816b12"', "text": '@font-face { font-family: Barlow; font-weight: 500; src: url(/fonts/barlow-500.woff2) format("woff2"); font-display: swap; }\n@font-face { font-family: Barlow; font-weight: 600; src: url(/fonts/barlow-600.woff2) format("woff2"); font-display: swap; }\n@font-face { font-family: Barlow; font-weight: 700; src: url(/fonts/barlow-700.woff2) format("woff2"); font-display: swap; }\n\n/* Contrastes forts : lisible en plein soleil */\n:root {\n  --lake: #0d4557;\n  --deep: #07303e;\n  --mist: #d5e8ea;\n  --sun: #ffd02e;\n  --live: #ff6b57;\n  --ink: #06222c;\n}\n* { box-sizing: border-box; }\n[hidden] { display: none !important; }\nhtml { background: var(--lake); color: #fff; font: 500 1.0625rem/1.4 Barlow, system-ui, sans-serif; -webkit-text-size-adjust: 100%; }\nbody { margin: 0; overflow-x: hidden; }\nh1, h2, h3, p { margin: 0; }\nbutton, input, select { font: inherit; color: inherit; }\nbutton, label[for=files], summary { cursor: pointer; touch-action: manipulation; }\n:focus-visible { outline: 3px solid var(--sun); outline-offset: 3px; }\n\n\ninput:not([type=range], [type=checkbox], [type=file]), select {\n  width: 100%; min-height: 3rem; padding: .5rem .75rem; margin: .25rem 0 1rem;\n  background: #fff; color: var(--ink); border: 0; border-radius: 4px;\n}\ninput::placeholder { color: #56717b; }\ninput[type=range] { width: 100%; height: 2.25rem; margin: 0; accent-color: var(--sun); }\ninput[type=file] { position: absolute; opacity: 0; width: 1px; height: 1px; }\ninput[type=file]:focus-visible + button, label:has(+ input:focus-visible) { outline: 3px solid var(--sun); outline-offset: 3px; }\n\n.btn-main, .btn-plain, .btn-play, .btn-small, .btn-quiet {\n  display: inline-flex; align-items: center; justify-content: center; min-height: 3rem; padding: 0 1.1rem;\n  border: 0; border-radius: 4px; font-weight: 600; text-decoration: none; background: none; color: #fff;\n}\n.btn-main, .btn-play { background: var(--sun); color: var(--ink); }\n.btn-plain { box-shadow: inset 0 0 0 2px var(--mist); }\n.btn-small { min-height: 2.75rem; padding: 0 .6rem; }\n.btn-small, .btn-quiet { text-decoration: underline; text-underline-offset: .25em; text-decoration-thickness: 1px; }\nbutton:disabled { opacity: .5; cursor: default; }\n.controls { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; }\n.error { color: #ffc4ba; min-height: 1.4em; margin-top: .5rem; }\n\n.home { max-width: 26rem; margin: 0 auto; padding: max(3rem, env(safe-area-inset-top)) 1.5rem 3rem; }\n.home h1 { font-size: 3.5rem; font-weight: 700; line-height: 1; letter-spacing: -.02em; margin: .5rem 0 .75rem; }\n.home > p { color: var(--mist); margin-bottom: 2rem; font-size: 1.1875rem; }\n.home .btn-main { width: 100%; min-height: 3.5rem; font-size: 1.1875rem; }\n.home details { margin-top: 1.5rem; }\n.home summary { padding: .75rem 0; font-weight: 600; }\n\n.room { max-width: 34rem; margin: 0 auto; padding: max(.5rem, env(safe-area-inset-top)) 1.25rem 15rem; }\n.top { display: flex; align-items: center; }\n.top h2 { flex: 1; min-width: 0; font-size: 1.375rem; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.top .btn-small:last-child { margin-right: -.6rem; }\n.status, .unlock { width: 100%; padding: .6rem .75rem; margin: .5rem 0; border: 0; border-radius: 4px; background: var(--mist); color: var(--ink); font-weight: 600; text-align: left; }\n.unlock { background: var(--live); }\n\n.people { display: flex; flex-wrap: wrap; gap: .5rem; list-style: none; margin: .75rem 0 1.75rem; padding: 0; }\n.people li { max-width: 100%; padding: .3rem .8rem; border-radius: 1.5rem; background: var(--deep); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.people small { font-weight: 500; font-size: .875rem; }\n.people .waiting { opacity: .7; }\n.people .mic { background: #fff; color: var(--ink); }\n.people .speaking { background: var(--live); color: var(--ink); }\n\n.track-title { font-size: 1.75rem; font-weight: 700; line-height: 1.15; overflow-wrap: anywhere; }\n.track-info { color: var(--mist); }\n.player #seek { margin-top: .5rem; }\n.times { display: flex; justify-content: space-between; font-variant-numeric: tabular-nums; color: var(--mist); font-size: .9375rem; margin-bottom: .5rem; }\n.btn-play { min-width: 8.5rem; }\n\n\n.queue { margin-top: 1.75rem; }\n#queue { list-style: none; margin: 0 0 1rem; padding: 0; }\n#queue li { display: flex; align-items: center; border-top: 1px solid #3a6b7a; }\n#queue li:last-child { border-bottom: 1px solid #3a6b7a; }\n.pick { flex: 1; min-width: 0; min-height: 3.25rem; padding: .4rem 0; border: 0; background: none; text-align: left; font-weight: 600; }\n.pick span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pick small { font-weight: 500; color: var(--mist); }\n#queue li.current .pick { color: var(--sun); }\n#queue .btn-quiet { min-height: 2.75rem; padding: 0 0 0 .75rem; font-size: .9375rem; font-weight: 500; }\n\n.talk { position: fixed; inset: auto 0 0; background: var(--deep); padding: .5rem max(1.25rem, calc(50vw - 15.75rem)) max(1rem, env(safe-area-inset-bottom)); }\n.modes { display: flex; margin-bottom: .5rem; }\n.modes button { flex: 1; min-height: 2.75rem; border: 0; border-bottom: 4px solid transparent; background: none; font-weight: 600; color: var(--mist); }\n.modes button[aria-checked=true] { color: #fff; border-color: var(--sun); }\n.talk-btn { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 6.5rem; border: 0; border-radius: 3.25rem;\n  background: var(--sun); color: var(--ink); -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; touch-action: none; }\n#talk-main { font-size: 1.625rem; font-weight: 700; line-height: 1.15; }\n#talk-sub { font-size: .9375rem; }\n.talk-btn.wait { background: var(--mist); }\n.talk-btn.live { background: var(--live); }\n.talk-btn.mute { background: none; color: #fff; box-shadow: inset 0 0 0 2px var(--mist); }\n\ndialog { width: min(28rem, calc(100vw - 2rem)); max-height: calc(100dvh - 2rem); padding: 1.5rem; border: 0; border-radius: 8px; background: var(--deep); color: #fff; }\ndialog::backdrop { background: rgb(3 20 27 / .7); }\ndialog h3 { font-size: 1.375rem; margin-bottom: 1rem; }\ndialog p { margin-bottom: 1rem; }\n#invite img { display: block; background: #fff; border-radius: 4px; margin-bottom: 1rem; }\n#invite-code { font-size: 1.375rem; letter-spacing: .06em; }\n.check { display: flex; gap: .75rem; padding: .4rem 0; margin-bottom: .5rem; }\n.check input { flex: none; width: 1.5rem; height: 1.5rem; margin: 0; accent-color: var(--sun); }\n.check small, .hint { display: block; color: var(--mist); font-size: .9375rem; }\n#s-volume { margin-bottom: .75rem; }\n#leave { padding: 0; }\n\n.pocket { position: fixed; inset: 0; z-index: 10; background: #000; color: #8a8a8a; display: grid; grid-template-rows: 1fr auto; padding: 3rem 1.5rem 0; font-size: 1.1875rem; touch-action: none; }\n.pocket button { background: none; border: 0; color: #8a8a8a; min-height: 7rem; padding-bottom: env(safe-area-inset-bottom); -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; touch-action: none; }\n\n@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }\n.controls + .hint { margin-top: .75rem; }\n.sources { display: flex; gap: .75rem; margin-top: 1.5rem; }\n.sources button { flex: 1; }\n.sing-card { margin-top: 1.5rem; padding: 1rem 0; border-block: 2px solid var(--sun); }\n.sing-card .controls { margin: .75rem 0; }\n.sing-card [aria-pressed=true] { background: var(--mist); color: var(--ink); }\n.pocket ul { margin: .75rem 0 1.5rem; padding-left: 1.25rem; line-height: 1.8; }\n.mine { flex: none; min-height: 2.75rem; margin-left: .75rem; padding: 0 .6rem; border: 0; border-radius: 4px; background: none; box-shadow: inset 0 0 0 1px #6f97a3; font-size: .9375rem; }\n.mine[aria-pressed=true] { background: var(--sun); color: var(--ink); box-shadow: none; font-weight: 600; }\n' } };
var HEADERS = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", "Permissions-Policy": "microphone=(self), display-capture=(self), camera=(), geolocation=()", "Content-Security-Policy": "default-src 'self'; connect-src 'self' ws: wss:; img-src 'self' data:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'" };
function page(req, path) {
  const f = Object.hasOwn(FILES, path) ? FILES[path] : null;
  if (!f) return null;
  const h = { ...HEADERS, "Content-Type": f.type, ETag: f.etag, "Cache-Control": f.type === "font/woff2" ? "public, max-age=31536000" : "no-cache" };
  if ((req.headers.get("If-None-Match") || "").includes(f.etag)) return new Response(null, { status: 304, headers: h });
  f.body ??= f.text ?? Uint8Array.from(atob(f.base64), (c) => c.charCodeAt(0));
  return new Response(req.method === "HEAD" ? null : f.body, { headers: h });
}
var stdin_default = {
  async fetch(req, env, ctx) {
    const found = (req.method === "GET" || req.method === "HEAD") && page(req, new URL(req.url).pathname);
    return found || worker_default.fetch(req, env, ctx);
  }
};
export {
  Room,
  stdin_default as default
};
