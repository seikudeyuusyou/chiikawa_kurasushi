/*
 * =========================================================
 * 設定
 * =========================================================
 */

/*
 * LINE Developersで発行したLIFF IDを入れてください。
 *
 * 例：
 * const LIFF_ID = "1234567890-AbCdEfGh";
 */
const LIFF_ID = "";


/*
 * アカウントアイコン
 *
 * 正方形画像URLを指定してください。
 * CSS側で円形に切り抜きます。
 */
const ACCOUNT_ICON_URL =
  "./img/account-icon.png";


/*
 * 中心画像
 *
 * この画像には以下をすべて含めてください。
 *
 * ・キャンペーン画像
 * ・「抽選にチャレンジ！」のボタン
 * ・copyright
 *
 * 「ちいかわ 寿司皿1枚プレゼントクーポン」
 * 「有効期限 2026/12/06 23:59まで」
 * 「100万名様」
 * はHTML側で表示するものではありません。
 */
const MAIN_IMAGE_URL =
  "./img/campaign-image.png";


/*
 * アカウント名
 *
 * 最終表示：
 *   [ACCOUNT_NAME_PREFIX] [shop-name]
 */
const ACCOUNT_NAME_PREFIX = "くら寿司";


/*
 * アカウントsub
 *
 * 最終表示：
 *   [ACCOUNT_SUB_PREFIX][shop-id]
 */
const ACCOUNT_SUB_PREFIX = "@kura-";


/*
 * クーポンタイトル・有効期限
 */
const COUPON_TITLE =
  "ちいかわ 寿司皿1枚プレゼントクーポン";

const COUPON_EXPIRY =
  "2026/12/06 23:59まで";


/*
 * =========================================================
 * DOM
 * =========================================================
 */

const setupPage =
  document.getElementById("setupPage");

const couponPage =
  document.getElementById("couponPage");

const shopNameInput =
  document.getElementById("shopName");

const shopIdInput =
  document.getElementById("shopId");

const nextButton =
  document.getElementById("nextButton");

const setupError =
  document.getElementById("setupError");

const accountNamePrefix =
  document.getElementById("accountNamePrefix");

const accountSubPrefix =
  document.getElementById("accountSubPrefix");

const shopNameDisplay =
  document.getElementById("shopNameDisplay");

const shopIdDisplay =
  document.getElementById("shopIdDisplay");

const accountIcon =
  document.getElementById("accountIcon");

const mainImage =
  document.getElementById("mainImage");

const couponTitle =
  document.getElementById("couponTitle");

const couponExpiry =
  document.getElementById("couponExpiry");

const couponMeta =
  document.getElementById("couponMeta");

const couponHeading =
  document.getElementById("couponHeading");

const couponGuide =
  document.getElementById("couponGuide");

const backButton =
  document.getElementById("backButton");

const closeButton =
  document.getElementById("closeButton");

const useButton =
  document.getElementById("useButton");

const useIcon =
  document.getElementById("useIcon");

const useButtonText =
  document.getElementById("useButtonText");

const modalBackdrop =
  document.getElementById("modalBackdrop");

const bottomSheet =
  document.getElementById("bottomSheet");

const sheetClose =
  document.getElementById("sheetClose");

const confirmButton =
  document.getElementById("confirmButton");

const toast =
  document.getElementById("toast");


let used = false;


/*
 * =========================================================
 * 初期化
 * =========================================================
 */

async function initialize() {
  accountNamePrefix.textContent =
    ACCOUNT_NAME_PREFIX;

  accountSubPrefix.textContent =
    ACCOUNT_SUB_PREFIX;

  couponTitle.textContent =
    COUPON_TITLE;

  couponExpiry.textContent =
    COUPON_EXPIRY;

  if (ACCOUNT_ICON_URL) {
    accountIcon.src =
      ACCOUNT_ICON_URL;
  }

  if (MAIN_IMAGE_URL) {
    mainImage.src =
      MAIN_IMAGE_URL;
  }


  /*
   * LIFF IDが設定されている場合だけ
   * LIFFを初期化します。
   *
   * LIFF ID未設定でも通常のHTTPSページとして
   * 動作確認できます。
   */
  if (LIFF_ID) {
    try {
      await liff.init({
        liffId: LIFF_ID
      });

      console.log(
        "LIFF initialized:",
        liff.isInClient()
      );
    } catch (error) {
      console.error(
        "LIFF initialization failed:",
        error
      );
    }
  }


  restoreShopData();
}


/*
 * =========================================================
 * 店舗情報
 * =========================================================
 */

function validateShopData() {
  const shopName =
    shopNameInput.value.trim();

  const shopId =
    shopIdInput.value.trim();

  setupError.textContent = "";

  if (!shopName) {
    setupError.textContent =
      "店舗名を入力してください。";

    shopNameInput.focus();

    return null;
  }

  if (!shopId) {
    setupError.textContent =
      "店舗IDを入力してください。";

    shopIdInput.focus();

    return null;
  }

  return {
    shopName,
    shopId
  };
}


function showCouponPage(shopData) {
  shopNameDisplay.textContent =
    shopData.shopName;

  shopIdDisplay.textContent =
    shopData.shopId;


  /*
   * 現在のページを再読み込みしても
   * 入力内容を復元できるようにします。
   */
  sessionStorage.setItem(
    "couponShopData",
    JSON.stringify(shopData)
  );


  setupPage.classList.add("hidden");
  couponPage.classList.remove("hidden");

  window.scrollTo(0, 0);
}


function restoreShopData() {
  try {
    const saved =
      sessionStorage.getItem(
        "couponShopData"
      );

    if (!saved) {
      return;
    }

    const shopData =
      JSON.parse(saved);

    if (
      typeof shopData.shopName === "string" &&
      typeof shopData.shopId === "string" &&
      shopData.shopName &&
      shopData.shopId
    ) {
      shopNameInput.value =
        shopData.shopName;

      shopIdInput.value =
        shopData.shopId;

      showCouponPage(shopData);
    }
  } catch (error) {
    console.error(
      "Failed to restore shop data:",
      error
    );
  }
}


nextButton.addEventListener(
  "click",
  () => {
    const shopData =
      validateShopData();

    if (shopData) {
      showCouponPage(shopData);
    }
  }
);


/*
 * =========================================================
 * 戻る
 * =========================================================
 */

backButton.addEventListener(
  "click",
  () => {
    couponPage.classList.add("hidden");
    setupPage.classList.remove("hidden");

    window.scrollTo(0, 0);
  }
);


/*
 * =========================================================
 * クーポン使用確認
 * =========================================================
 */

function openSheet() {
  if (used) {
    return;
  }

  modalBackdrop.classList.add("open");
  bottomSheet.classList.add("open");

  modalBackdrop.setAttribute(
    "aria-hidden",
    "false"
  );

  bottomSheet.setAttribute(
    "aria-hidden",
    "false"
  );

  document.body.style.overflow =
    "hidden";
}


function closeSheet() {
  modalBackdrop.classList.remove("open");
  bottomSheet.classList.remove("open");

  modalBackdrop.setAttribute(
    "aria-hidden",
    "true"
  );

  bottomSheet.setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.style.overflow =
    "";
}


function showToast() {
  toast.classList.add("show");

  window.setTimeout(
    () => {
      toast.classList.remove("show");
    },
    1050
  );
}


function markAsUsed() {
  if (used) {
    return;
  }

  used = true;

  closeSheet();

  /*
   * 動画では使用済み状態になると、
   * キャンペーン画像を非表示にし、
   * タグ・タイトル・有効期限・利用ガイドを
   * グレー系の表示に変更します。
   */
  mainImage.style.display = "none";

  couponMeta.classList.add("used-state");
  couponHeading.classList.add("used-state");
  couponGuide.classList.add("used-state");


  /*
   * 動画では使用済み状態になると、
   * 下部ボタンのアイコンが消えて
   * 「使用済み」だけが表示されます。
   */
  useButton.classList.add("used");

  useButton.disabled = true;

  useIcon.style.display =
    "none";

  useButtonText.textContent =
    "使用済み";


  /*
   * 使用済みにした後だけ
   * 「周辺のクーポンを探す」を表示します。
   */
  const nearbyButton =
    document.getElementById(
      "nearbyCouponButton"
    );

  nearbyButton.style.display =
    "flex";


  showToast();
}


useButton.addEventListener(
  "click",
  openSheet
);

sheetClose.addEventListener(
  "click",
  closeSheet
);

modalBackdrop.addEventListener(
  "click",
  closeSheet
);

confirmButton.addEventListener(
  "click",
  markAsUsed
);


/*
 * =========================================================
 * LIFF終了
 * =========================================================
 */

closeButton.addEventListener(
  "click",
  () => {

    /*
     * LIFFブラウザ内なら
     * LINEのLIFF画面を閉じます。
     */
    if (
      typeof liff !== "undefined" &&
      liff.isInClient()
    ) {
      liff.closeWindow();
      return;
    }


    /*
     * 通常ブラウザでの確認用。
     */
    if (
      window.history.length > 1
    ) {
      window.history.back();
    }
  }
);


/*
 * =========================================================
 * ESCキー
 * =========================================================
 */

document.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Escape") {
      closeSheet();
    }
  }
);


/*
 * 開始
 */
initialize();
