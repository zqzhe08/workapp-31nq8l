/* 体育部工具箱 · 访问密码页（纯前端门禁，只能挡路人，不是真正的安全措施） */
(function () {
  "use strict";
  var HASH = "8dc4085e3b2c31ee73afd8e528288556ea43da4a8b80e16e903a456a7cf22e5c";
  var KEY = "hub.gate";

  function isUnlocked() {
    try { return localStorage.getItem(KEY) === HASH; } catch (e) { return false; }
  }
  if (isUnlocked()) return;

  var root = document.documentElement;
  root.classList.add("gate-locked");

  var css = "" +
    "html.gate-locked body{overflow:hidden!important}" +
    "html.gate-locked body>*:not(#hub-gate){display:none!important}" +
    "html.gate-locked .toast{display:none!important}" +
    "#hub-gate{position:fixed;inset:0;z-index:2147483000;background:#f2f5f1;display:flex;align-items:center;justify-content:center;padding:24px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif}" +
    "#hub-gate .box{background:#fff;border-radius:20px;padding:28px 22px 22px;width:100%;max-width:340px;box-shadow:0 18px 50px rgba(23,34,28,.16);text-align:center}" +
    "#hub-gate .badge{width:52px;height:52px;border-radius:15px;background:linear-gradient(150deg,#2c7a5b,#17513b);color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;margin:0 auto 14px}" +
    "#hub-gate h2{font-size:19px;margin:0 0 4px;color:#17221c;font-weight:700}" +
    "#hub-gate p{font-size:12px;color:#748077;margin:0 0 18px}" +
    "#hub-gate input{width:100%;box-sizing:border-box;padding:13px 12px;border-radius:12px;border:1px solid #d6cfbf;font-size:17px;text-align:center;outline:none;background:#fff;color:#17221c;letter-spacing:2px}" +
    "#hub-gate input:focus{border-color:#2c7a5b;box-shadow:0 0 0 3px rgba(44,122,91,.12)}" +
    "#hub-gate button{width:100%;margin-top:12px;padding:13px;border-radius:12px;border:0;background:#1b5e46;color:#fff;font-size:15px;font-weight:600}" +
    "#hub-gate button:active{opacity:.9}" +
    "#hub-gate .err{color:#b94b3c;font-size:12px;min-height:18px;margin-top:10px}";

  function render() {
    if (document.getElementById("hub-gate")) return;
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    var g = document.createElement("div");
    g.id = "hub-gate";
    g.innerHTML = '<div class="box"><div class="badge">体</div>' +
      '<h2>体育部工具箱</h2><p>请输入访问密码</p>' +
      '<input id="hub-gate-input" type="password" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" placeholder="访问密码">' +
      '<button id="hub-gate-ok" type="button">进入</button>' +
      '<div class="err" id="hub-gate-err"></div></div>';
    document.body.appendChild(g);

    var input = document.getElementById("hub-gate-input");
    var err = document.getElementById("hub-gate-err");

    function submit() {
      var value = input.value || "";
      if (!value) { err.textContent = "请输入密码"; return; }
      if (!(window.crypto && window.crypto.subtle)) { err.textContent = "当前环境无法校验密码"; return; }
      window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)).then(function (buf) {
        var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ("0" + b.toString(16)).slice(-2);
        }).join("");
        if (hex === HASH) {
          try { localStorage.setItem(KEY, HASH); } catch (e) { /* ignore */ }
          root.classList.remove("gate-locked");
          var gate = document.getElementById("hub-gate");
          if (gate) gate.remove();
        } else {
          err.textContent = "密码不对，请重试";
          input.value = "";
          input.focus();
        }
      }).catch(function () {
        err.textContent = "校验失败，请刷新页面重试";
      });
    }

    document.getElementById("hub-gate-ok").addEventListener("click", submit);
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") { event.preventDefault(); submit(); }
    });
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 250);
  }

  if (document.body) render();
  else document.addEventListener("DOMContentLoaded", render);
})();
