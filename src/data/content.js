import image1 from '../assets/img/image1.webp'
import image2 from '../assets/img/image2.webp'
import image3 from '../assets/img/image3.webp'
import brush from '../assets/img/brush.webp'
import brushTypes from '../assets/img/brush-types.webp'

export const images = { image1, image2, image3, brush, brushTypes }

// Home — highlight cards
export const highlights = [
  {
    no: '壱',
    title: '手仕事',
    body: '一本の筆に、幾つもの工程と職人の指先の記憶が宿ります。機械では届かない、やわらかな穂先。',
  },
  {
    no: '弐',
    title: '精緻',
    body: '毛先を一切切り揃えず、自然のままの穂を組む「命毛」の技。肌に触れた瞬間に、その差が伝わります。',
  },
  {
    no: '参',
    title: '伝統',
    body: '江戸の末より百五十年。熊野の地に受け継がれてきた技を、次の世代へと静かに繋いでいきます。',
  },
]

// Story — timeline
export const timeline = [
  {
    year: '1846',
    era: '弘化三年',
    title: '筆づくりの始まり',
    body: '農閑期の副業として、熊野の人々が奈良や有馬から筆を仕入れ、行商したことに始まります。',
  },
  {
    year: '1877',
    era: '明治十年',
    title: '産地としての確立',
    body: '筆づくりの技術が地域に根づき、熊野は日本有数の筆の産地として名を馳せるようになりました。',
  },
  {
    year: '1975',
    era: '昭和五十年',
    title: '伝統的工芸品へ',
    body: '「熊野筆」が国の伝統的工芸品に指定。手仕事の価値が、あらためて見直されます。',
  },
  {
    year: '2024',
    era: '令和',
    title: '世界へ',
    body: '書筆・画筆・化粧筆。熊野の穂先は海を越え、世界中の手に選ばれ続けています。',
  },
]

// Artisans
export const artisans = [
  {
    name: '田中 誠一',
    role: '筆司 · 五十年',
    img: image1,
    body: '「毛の声を聴く」と語る田中は、指先の感触だけで穂の善し悪しを見極めます。半世紀、机に向かい続けた手が、いまも一本ずつ命を吹き込みます。',
  },
  {
    name: '佐々木 美咲',
    role: '化粧筆職人 · 二十年',
    img: image2,
    body: '肌に触れる化粧筆は、やわらかさが命。佐々木は山羊や馬の毛を撫でるように整え、触れた人が思わず息をのむ穂先を仕上げます。',
  },
  {
    name: '中村 拓海',
    role: '軸師 · 十五年',
    img: image3,
    body: '胡桃の木を削り、手に馴染む軸を生む。中村の削る軸は、道具でありながら、持つ人の所作までも静かに整えていきます。',
  },
]

// Process — crafting steps
export const steps = [
  { no: '01', title: '選毛', body: '山羊・馬・鼬など、用途に応じて最良の毛を選び抜きます。' },
  { no: '02', title: '毛揉み', body: '籾殻の灰をまぶし、毛の脂を丁寧に取り除きます。' },
  { no: '03', title: '寸切り', body: '穂の長さを整え、根元を揃えていきます。' },
  { no: '04', title: '練り混ぜ', body: '数種の毛を混ぜ合わせ、しなやかな腰を生み出します。' },
  { no: '05', title: '衣毛巻き', body: '穂の外側を上質な毛で包み、美しい形に整えます。' },
  { no: '06', title: '軸付け', body: '削り出した軸に穂を植え込み、一本の筆に仕立てます。' },
  { no: '07', title: '仕上げ', body: '糊で形を整え、検品を経て、ようやく世に送り出されます。' },
]

// Collection — products
export const products = [
  {
    name: '命毛 · フェイスブラシ',
    reading: 'Inochige Face Brush',
    price: '¥12,800',
    material: '最高級 灰リス',
    img: brush,
    body: '毛先を一切カットせず、自然のままの穂を束ねた最上級の化粧筆。',
  },
  {
    name: '胡桃軸 · アイシャドウ',
    reading: 'Walnut Eye Brush',
    price: '¥6,400',
    material: 'イタチ · 胡桃軸',
    img: brushTypes,
    body: '繊細なグラデーションを描くための、コシのある小筆。',
  },
  {
    name: '書筆 · 玄',
    reading: 'Calligraphy Brush "Gen"',
    price: '¥9,200',
    material: '馬毛 · 竹軸',
    img: image2,
    body: '墨含みがよく、はらいの美しさを引き出す伝統の書筆。',
  },
  {
    name: '面相筆 · 白鷺',
    reading: 'Detail Brush "Shirasagi"',
    price: '¥7,800',
    material: '面相毛 · 木軸',
    img: image3,
    body: '極細の線を自在に操る、日本画のための一本。',
  },
]

// Materials
export const materials = [
  { title: '毛', body: '山羊、馬、鼬。それぞれの毛が持つ、腰・やわらかさ・墨含みを見極めて。' },
  { title: '軸', body: '胡桃や竹を削り出し、手に吸いつくような握り心地に仕上げます。' },
  { title: '技', body: '数十の工程、そのすべてが手仕事。数値化できない感覚が支えています。' },
  { title: '金具', body: '穂と軸を結ぶ口金は、時を経ても緩まぬよう、丁寧に締め上げます。' },
]

// Why Kumano — values
export const values = [
  { title: '手仕事', body: '一本ずつ、人の手で。工程のすべてに職人の判断が生きています。' },
  { title: '精度', body: '穂先の一分の狂いも見逃さない、熟練の眼と指先。' },
  { title: '伝統', body: '百五十年、絶やすことなく受け継がれてきた熊野の技。' },
]
