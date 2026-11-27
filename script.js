/* ===== 設定 ===== */
const LIFF_ID = "";
const ACCOUNT_ICON_URL = "https://example.com/account-icon.jpg";
const MAIN_IMAGE_URL = "https://example.com/campaign-image.jpg";
const ACCOUNT_NAME_PREFIX = "公式アカウント";
const ACCOUNT_SUB_PREFIX = "クーポン-";

const $=s=>document.querySelector(s);
const setupPage=$("#setupPage"),couponPage=$("#couponPage"),shopNameInput=$("#shopName"),shopIdInput=$("#shopId"),setupError=$("#setupError");
const accountIcon=$("#accountIcon"),mainImage=$("#mainImage"),nearby=$("#nearbyCouponButton"),useButton=$("#useButton"),useText=$("#useButtonText");
const backdrop=$("#modalBackdrop"),sheet=$("#bottomSheet"),toast=$("#toast");
let used=false;

async function init(){
  accountIcon.src=ACCOUNT_ICON_URL; mainImage.src=MAIN_IMAGE_URL;
  $(".account-prefix").textContent=ACCOUNT_NAME_PREFIX;
  $(".account-sub-prefix").textContent=ACCOUNT_SUB_PREFIX;
  if(LIFF_ID){try{await liff.init({liffId:LIFF_ID});}catch(e){console.error("LIFF initialization failed:",e)}}
  restore();
}
function validate(){
  const shopName=shopNameInput.value.trim(),shopId=shopIdInput.value.trim();setupError.textContent="";
  if(!shopName){setupError.textContent="店舗名を入力してください。";shopNameInput.focus();return null}
  if(!shopId){setupError.textContent="店舗IDを入力してください。";shopIdInput.focus();return null}
  return {shopName,shopId};
}
function show(data){
  $("#shopNameDisplay").textContent=data.shopName;$("#shopIdDisplay").textContent=data.shopId;
  sessionStorage.setItem("couponShopData",JSON.stringify(data));setupPage.classList.add("hidden");couponPage.classList.remove("hidden");scrollTo(0,0);
}
function restore(){try{const d=JSON.parse(sessionStorage.getItem("couponShopData"));if(d?.shopName&&d?.shopId){shopNameInput.value=d.shopName;shopIdInput.value=d.shopId;show(d)}}catch(e){}}
$("#nextButton").addEventListener("click",()=>{const d=validate();if(d)show(d)});
$("#backButton").addEventListener("click",()=>{couponPage.classList.add("hidden");setupPage.classList.remove("hidden");scrollTo(0,0)});
function openSheet(){if(used)return;backdrop.classList.add("open");sheet.classList.add("open");document.body.style.overflow="hidden"}
function closeSheet(){backdrop.classList.remove("open");sheet.classList.remove("open");document.body.style.overflow=""}
function complete(){if(used)return;used=true;closeSheet();useButton.classList.add("used");useButton.disabled=true;useText.textContent="使用済み";nearby.classList.add("show-after-use");toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1050)}
useButton.addEventListener("click",openSheet);$("#sheetClose").addEventListener("click",closeSheet);backdrop.addEventListener("click",closeSheet);$("#confirmButton").addEventListener("click",complete);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSheet()});
$("#closeButton").addEventListener("click",()=>{if(typeof liff!=="undefined"&&liff.isInClient()){liff.closeWindow();return}if(history.length>1)history.back()});
init();
