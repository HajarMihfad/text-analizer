
    let txt = document.getElementById("myText");
    let charNum = document.getElementById("charNum");
    let wordNum = document.getElementById("wordNum");
    let sentNum = document.getElementById("sentNum");
    let bars = document.getElementById("bars");
    let noSpaces = document.getElementById("noSpaces");
    let modeBtn = document.getElementById("modeBtn");
    let body = document.body;

    txt.addEventListener("input", update);
    noSpaces.addEventListener("change", update);

    function update() {
      let text = txt.value;

      if (noSpaces.checked) {
        text = text.replace(/\s/g, "");
      }

      let chars = text.length;

      let words = 0;
      if (txt.value.trim() != "") {
        words = txt.value.trim().split(/\s+/).length;
      }

      let sentences = 0;
      let match = txt.value.match(/\.[\s\n]*/g);
      if (match) {
        sentences = match.length;
      }

      charNum.textContent = chars;
      wordNum.textContent = words;
      sentNum.textContent = sentences;
      let count = {};
      for (let i = 0; i < text.length; i++) {
        let c = text[i].toLowerCase();
        if (c >= "a" && c <= "z") {
          if (!count[c]) {
            count[c] = 1;
          } else {
            count[c]++;
          }
        }
      }

      let entries = Object.entries(count);
      entries.sort(function(a, b) {
        return b[1] - a[1];
      });

      bars.innerHTML = "";
      for (let i = 0; i < Math.min(5, entries.length); i++) {
        let letter = entries[i][0];
        let num = entries[i][1];
        let percent = Math.round((num / text.length) * 100);
        bars.innerHTML += `<div>${letter.toUpperCase()} (${percent}%)</div>
        <div class="bar"><span style="width:${percent}%;"></span></div>`;
      }
    }

    modeBtn.addEventListener("click", function() {
      body.classList.toggle("light-mode");
      if (body.classList.contains("light-mode")) {
        modeBtn.textContent = "🌞";
      } else {
        modeBtn.textContent = "🌙";
      }
    });
 
