const GOLD_API_KEY =
  "41f683567db045c29465025a7fcac4fe0967f85b76308ba07cdbaa52ae13a5e3";
const NEWS_API_KEY = "31ET4YZ65fzovN6u9L5KdwygCeke9SKlpr5jGnLZ";

const GOLD_API_URL = "https://api.gold-api.com/price/XAU";
const NEWS_API_URL =
  "https://api.thenewsapi.com/v1/news/all?search=gold+XAU&language=en&limit=10&api_token=" +
  NEWS_API_KEY;

const JOD_RATE = 0.709;

const GOLD_WEIGHTS = {
  rashadi: 8.544,
  english: 7.9881,
  bar: 116.64,
};

const KARAT_PURITY = {
  24: 1.0,
  21: 0.875,
  18: 0.75,
};

const TROY_OUNCE = 31.1035;

const UPDATE_INTERVAL = 60000;
