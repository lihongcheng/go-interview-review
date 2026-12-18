(function () {
  var KEYWORDS = new Set(['break', 'case', 'chan', 'const', 'continue', 'default', 'defer', 'else', 'fallthrough', 'for', 'func', 'go', 'goto', 'if', 'import', 'interface', 'map', 'package', 'range', 'return', 'select', 'struct', 'switch', 'type', 'var']);
  var BUILTINS = new Set(['append', 'cap', 'clear', 'close', 'complex', 'copy', 'delete', 'imag', 'len', 'make', 'max', 'min', 'new', 'panic', 'print', 'println', 'real', 'recover']);
  var TYPES = new Set(['any', 'bool', 'byte', 'comparable', 'complex64', 'complex128', 'error', 'false', 'float32', 'float64', 'int', 'int8', 'int16', 'int32', 'int64', 'iota', 'nil', 'rune', 'string', 'true', 'uint', 'uint8', 'uint16', 'uint32', 'uint64', 'uintptr']);
  var TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`[^`]*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])')|\b(\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?i?|0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+)\b|\b([A-Za-z_][A-Za-z0-9_]*)\b/g;

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlight(src) {
    var out = '';
    var last = 0;
    var m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src)) !== null) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="tok-com">' + esc(m[1]) + '</span>';
      else if (m[2]) out += '<span class="tok-str">' + esc(m[2]) + '</span>';
      else if (m[3]) out += '<span class="tok-num">' + esc(m[3]) + '</span>';
      else {
        var id = m[4];
        if (KEYWORDS.has(id)) out += '<span class="tok-kw">' + id + '</span>';
        else if (BUILTINS.has(id)) out += '<span class="tok-bi">' + id + '</span>';
        else if (TYPES.has(id)) out += '<span class="tok-ty">' + id + '</span>';
        else out += esc(id);
      }
      last = TOKEN.lastIndex;
    }
    out += esc(src.slice(last));
    return out;
  }

  var blocks = document.querySelectorAll('pre code.language-go');
  for (var i = 0; i < blocks.length; i++) {
    blocks[i].innerHTML = highlight(blocks[i].textContent);
  }
})();