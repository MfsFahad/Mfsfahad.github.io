// Places on the travel map (Beyond Research page).
// To add a place: copy a line, then change the names and the position (longitude, latitude).
// `label` is the side of the marker where the name is written: top, bottom, left or right.
// `frame` is two corners of the area shown on computers. Without it, the map fits the places.
// `search` is the name to look up in Google Maps, if it is not the same as `en`.
// A new country also needs its shape in worldLand.js to be highlighted.
export const TRAVELS = [
  {
    id: 'japan', en: 'Japan', ja: '日本', at: [137.5, 36], label: 'right',
    places: [
      { en: 'Tokyo', ja: '東京', at: [139.69, 35.69], label: 'right' },
      { en: 'Shizuoka', ja: '静岡', at: [138.38, 34.98], label: 'top' },
      { en: 'Hamamatsu', ja: '浜松', at: [137.73, 34.71], label: 'bottom' },
      { en: 'Nagoya', ja: '名古屋', at: [136.91, 35.18], label: 'left' },
      { en: 'Fukuoka', ja: '福岡', at: [130.4, 33.59], label: 'top' },
      { en: 'Nagasaki', ja: '長崎', at: [129.87, 32.75], label: 'bottom' },
    ],
  },
  {
    id: 'thailand', en: 'Thailand', ja: 'タイ', at: [100.8, 14.5], label: 'right',
    frame: [[97.4, 5.6], [105.6, 20.5]],
    places: [
      { en: 'Bangkok', ja: 'バンコク', at: [100.5, 13.76], label: 'top' },
      { en: 'Pattaya', ja: 'パタヤ', at: [100.88, 12.93], label: 'right' },
      { en: 'Koh Samui', ja: 'サムイ島', at: [100.01, 9.51], label: 'right' },
      { en: 'Phuket', ja: 'プーケット', at: [98.39, 7.89], label: 'left' },
    ],
  },
  {
    id: 'malaysia', en: 'Malaysia', ja: 'マレーシア', at: [101.69, 3.14], label: 'bottom',
    frame: [[99.6, 0.9], [119.3, 7.4]],
    places: [{ en: 'Kuala Lumpur', ja: 'クアラルンプール', at: [101.69, 3.14], label: 'right' }],
  },
  {
    id: 'saudi', en: 'Saudi Arabia', ja: 'サウジアラビア', at: [41, 22], label: 'bottom',
    frame: [[34.6, 16.4], [55.7, 32.2]],
    places: [
      { en: 'Makkah', ja: 'メッカ', at: [39.83, 21.39], label: 'right' },
      { en: 'Madinah', ja: 'メディナ', at: [39.61, 24.47], label: 'top' },
      { en: 'Abha', ja: 'アブハー', at: [42.5, 18.22], label: 'right' },
    ],
  },
  {
    id: 'india', en: 'India', ja: 'インド', at: [79, 25.5], label: 'top',
    frame: [[68.2, 8], [97.4, 35.5]],
    places: [
      { en: 'Kolkata', ja: 'コルカタ', at: [88.36, 22.57], label: 'bottom' },
      { en: 'Darjeeling', ja: 'ダージリン', at: [88.26, 27.04], label: 'top' },
      { en: 'Kashmir', ja: 'カシミール', at: [74.8, 34.08], label: 'top', search: 'Srinagar' },
      { en: 'Agra', ja: 'アグラ', at: [78.01, 27.18], label: 'bottom' },
      { en: 'Delhi', ja: 'デリー', at: [77.21, 28.61], label: 'top' },
    ],
  },
  {
    id: 'germany', en: 'Germany', ja: 'ドイツ', at: [11.6, 48.3], label: 'top',
    frame: [[5.9, 47.3], [15, 55]],
    places: [
      { en: 'Freising', ja: 'フライジング', at: [11.75, 48.4], label: 'top' },
      { en: 'Munich', ja: 'ミュンヘン', at: [11.58, 48.14], label: 'bottom' },
    ],
  },
]
