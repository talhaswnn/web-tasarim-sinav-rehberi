/* Bağımlılıksız, XSS-güvenli tek geçişli sözdizimi renklendirici (HTML / CSS / JS) */
(function (global) {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function wrap(cls, text) {
    return '<span class="tok-' + cls + '">' + escapeHtml(text) + '</span>';
  }

  var JS_RE = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|return|if|else|switch|case|break|for|while|try|catch|new|typeof|true|false|null|undefined|this)\b|\b(?:document|window|console|BigInt|Symbol|Date)\b|\b\d+(?:\.\d+)?n?\b|\b[a-zA-Z_$][\w$]*(?=\s*\())/g;

  function highlightJS(code) {
    var out = '';
    var last = 0;
    JS_RE.lastIndex = 0;
    var m;
    while ((m = JS_RE.exec(code)) !== null) {
      if (m.index > last) {
        out += escapeHtml(code.slice(last, m.index));
      }
      var t = m[0];
      if (t.indexOf('//') === 0 || t.indexOf('/*') === 0) {
        out += wrap('com', t);
      } else if (t[0] === '"' || t[0] === "'" || t[0] === '`') {
        out += wrap('str', t);
      } else if (/^\d/.test(t)) {
        out += wrap('num', t);
      } else if (/^(const|let|var|function|return|if|else|switch|case|break|for|while|try|catch|new|typeof|true|false|null|undefined|this)$/.test(t)) {
        out += wrap('kw', t);
      } else if (/^(document|window|console|BigInt|Symbol|Date)$/.test(t)) {
        out += wrap('builtin', t);
      } else {
        out += wrap('fn', t);
      }
      last = JS_RE.lastIndex;
    }
    if (last < code.length) {
      out += escapeHtml(code.slice(last));
    }
    return out;
  }

  var CSS_RE = /(\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[a-z-]+|#[0-9a-fA-F]{3,8}\b|[a-z-]+(?=\s*:)|(?<=:\s*)[^;{}\n]+|\b\d+(?:\.\d+)?(?:px|cm|mm|pt|%|em|rem)?\b|::[a-z-]+|:[a-z-]+|[.#][a-zA-Z_][\w-]*)/g;

  function highlightCSS(code) {
    var out = '';
    var last = 0;
    CSS_RE.lastIndex = 0;
    var m;
    while ((m = CSS_RE.exec(code)) !== null) {
      if (m.index > last) {
        out += escapeHtml(code.slice(last, m.index));
      }
      var t = m[0];
      if (t.indexOf('/*') === 0) {
        out += wrap('com', t);
      } else if (t[0] === '"' || t[0] === "'") {
        out += wrap('str', t);
      } else if (t[0] === '@') {
        out += wrap('kw', t);
      } else if (/^#[0-9a-fA-F]{3,8}$/.test(t)) {
        out += wrap('num', t);
      } else if (t.indexOf('::') === 0 || t[0] === ':') {
        out += wrap('pseudo', t);
      } else if (t[0] === '.' || t[0] === '#') {
        out += wrap('sel', t);
      } else if (/^\d/.test(t)) {
        out += wrap('num', t);
      } else {
        var nextChar = code[CSS_RE.lastIndex];
        var prevChar = code.slice(0, m.index).trim().slice(-1);
        if (prevChar === ':') {
          out += wrap('val', t);
        } else if (nextChar === ':' || /\s*:/.test(code.slice(CSS_RE.lastIndex, CSS_RE.lastIndex + 3))) {
          out += wrap('prop', t);
        } else {
          out += escapeHtml(t);
        }
      }
      last = CSS_RE.lastIndex;
    }
    if (last < code.length) {
      out += escapeHtml(code.slice(last));
    }
    return out;
  }

  function highlightTag(tag) {
    var m = tag.match(/^(<\/?)([a-zA-Z][\w-]*)([\s\S]*?)(\/?>)$/);
    if (!m) return escapeHtml(tag);
    var attrs = m[3].replace(
      /([a-zA-Z_:][\w:.-]*)(\s*=\s*)("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\s>]+)/g,
      function (_, name, eq, val) {
        return wrap('attr', name) + escapeHtml(eq) + wrap('str', val);
      }
    );
    return escapeHtml(m[1]) + wrap('tag', m[2]) + attrs + escapeHtml(m[4]);
  }

  var HTML_RE = /(<!--[\s\S]*?-->|<script[^>]*>[\s\S]*?<\/script>|<style[^>]*>[\s\S]*?<\/style>|\/\*[\s\S]*?\*\/|<\/?[a-zA-Z][\w-]*(?:\s[^>]*)?\/?>)/gi;

  function highlightHTML(code) {
    var out = '';
    var last = 0;
    HTML_RE.lastIndex = 0;
    var m;
    while ((m = HTML_RE.exec(code)) !== null) {
      if (m.index > last) {
        out += escapeHtml(code.slice(last, m.index));
      }
      var t = m[0];
      if (t.indexOf('<!--') === 0 || t.indexOf('/*') === 0) {
        out += wrap('com', t);
      } else if (/^<script/i.test(t)) {
        var sm = t.match(/^(<script[^>]*>)([\s\S]*?)(<\/script>)$/i);
        if (sm) {
          out += highlightTag(sm[1]) + highlightJS(sm[2]) + highlightTag(sm[3]);
        } else {
          out += highlightTag(t);
        }
      } else if (/^<style/i.test(t)) {
        var st = t.match(/^(<style[^>]*>)([\s\S]*?)(<\/style>)$/i);
        if (st) {
          out += highlightTag(st[1]) + highlightCSS(st[2]) + highlightTag(st[3]);
        } else {
          out += highlightTag(t);
        }
      } else {
        out += highlightTag(t);
      }
      last = HTML_RE.lastIndex;
    }
    if (last < code.length) {
      out += escapeHtml(code.slice(last));
    }
    return out;
  }

  function highlight(code, lang) {
    if (lang === 'js' || lang === 'javascript') return highlightJS(code);
    if (lang === 'css') return highlightCSS(code);
    if (lang === 'html') return highlightHTML(code);
    return escapeHtml(code);
  }

  global.SyntaxHL = {
    highlight: highlight,
    escapeHtml: escapeHtml
  };
})(typeof window !== 'undefined' ? window : globalThis);
