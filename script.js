let count = 0;
let results = ["大吉", "中吉", "小吉", "吉", "凶", "極大吉", "超絶凶"];
let luckyItems = ["赤いペン", "消しゴム", "おにぎり", "猫の画像", "新しい靴下"];
let luckyColors = ["white", "red", "blue", "green", "black"];

let btn = document.getElementById("draw-btn");
let display = document.getElementById("display");
let itemDisplay = document.getElementById("item-display");
let itemColor = document.getElementById("item-color");
let countDisplay = document.getElementById("count-display");

const createSparkle = () => {
  const sparkle = document.createElement("span");
  sparkle.innerText = "🌟";
  sparkle.style.position = "fixed";

  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.top = Math.random() * 100 + "vh";

  sparkle.style.fontSize = Math.random() * 20 + 10 + "px";

  document.body.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 2000);
};

btn.addEventListener("click", () => {
  let name = prompt("お名前を教えて下さい");
  if (name === "" || name === null) {
    name = "名無し";
  }

  // ボタンを無効化
  btn.disabled = true;
  btn.innerText = "占っています";
  display.innerText = "運勢を占っています...";
  itemDisplay.innerText = "";
  itemColor.innerText = "";

  // スマホ用：クリックした瞬間に一瞬震わせてバイブの許可を得る
  if (window.navigator.vibrate) {
    window.navigator.vibrate(1);
  }

  count++;
  countDisplay.innerText = "合計" + count + "回";

  setTimeout(() => {
    try {
      let randomNumber = Math.floor(Math.random() * results.length);
      let omikujiResult = results[randomNumber];

      let randomItemNumber = Math.floor(Math.random() * luckyItems.length);
      let item = luckyItems[randomItemNumber];

      let randomColorNumber = Math.floor(Math.random() * luckyColors.length);
      let color = luckyColors[randomColorNumber];

      display.innerText = name + "さんの結果は..." + omikujiResult + "です！";
      itemDisplay.innerText = "ラッキーアイテム:" + item;
      itemColor.innerText = "ラッキーカラー:" + color;

      // シェアボタンを表示する関数を呼ぶ
      showShareButton(name, omikujiResult, count);

      // --- 判定と演出 ---
      if (omikujiResult === "大吉" || omikujiResult === "極大吉") {
        display.style.color = "red";
        // 大吉のバイブレーション
        if (window.navigator.vibrate) {
          window.navigator.vibrate([100, 50, 100]);
        }
        for (let i = 0; i < 100; i++) {
          createSparkle();
        }
      } else {
        display.style.color = "black";
        // 大吉以外でも一瞬だけ震わせる（Androidのみ反応）
        if (window.navigator.vibrate) {
          window.navigator.vibrate(50);
        }
      }
      // ----------------
    } catch (error) {
      console.error("エラーが発生しました", error);
      display.innerText = "おみくじが詰まってしまいました...もう一度引いてね！";
    } finally {
      // 成功しても失敗しても、2秒後に必ずボタンを復活させる
      btn.disabled = false;
      btn.innerText = "おみくじを引く！";
    }
  }, 2000);
});

// --- 関数の定義（addEventListenerの外側に出しました） ---
const shareBtn = document.getElementById("share-btn");

function showShareButton(name, result, count) {
  if (!shareBtn) return;
  shareBtn.style.display = "inline-block";

  shareBtn.onclick = () => {
    const text = encodeURIComponent(
      `${name}さんの今日の運勢は「${result}」でした！\n` +
        `（通算：${count}回目）\n` +
        `#マイおみくじ #JavaScript学習中`,
    );
    const url = encodeURIComponent(window.location.href);
    const twitterUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
    window.open(twitterUrl, "_blank");
  };
}
