import { StyleConfig } from './types';

// The specific model requested: Nano banana (Gemini 2.5 Flash Image)
export const MODEL_NAME = 'gemini-2.5-flash-image';

export const PORTRAIT_STYLES: StyleConfig[] = [
  {
    id: 'professional',
    title: '职业肖像 (Professional)',
    description: '美式专业职场风格',
    prompt: `
将上传的人像转换为美式专业职场风格的半身肖像，保留原始面部特征和身份。
- 背景：蓝色质感影棚背景，柔和自然光，略微虚化。
- 人物：保持清晰对焦，肤色真实自然，构图干净优雅。
- 服装：专业简约的职业装，整体风格精致大方。
- 表情：轻松、自信、自然，眼神明亮有神，笑容真诚。
- 整体效果：高清晰度，polished 且专业。
`
  },
  {
    id: 'fashion',
    title: '时尚写真 (Fashion)',
    description: '高端商业写真风格',
    prompt: `
請為圖中的女士拍攝一張商業寫真照片，人物的五官特徵要保持一致。人物描述擁有精緻的五官，溫柔而自信的眼神。她的髮 型是隨性而慵懶的低盤發，額前留著幾縷散髮，營造出一種不經意的鬆弛感。妝容方面，強調自然的裸妝感，重點突出清透的 底妝、根根分明的睫毛和橘粉色系的口紅，整體妝面乾淨而有光澤。
服裝與配飾 人物穿著一件黑色吊帶連衣裙，吊帶部分由閃亮的水鑽或銀色鏈條構成，增加了高級感和設計感。她佩戴了與吊帶相呼應的水 鑽流蘇耳環，以及簡約的銀色手鐲和戒指，這些配飾點綴得恰到好處，既不過分張揚，又提升了整體的精緻度。
姿勢與動作 這是一張半身肖像。人物側身而坐，上身略微前傾，身體語言顯得輕鬆而優雅。她用手輕托側臉，眼神直視鏡頭，展現出一種 自信而又略帶思考的姿態。另一隻手臂隨意地搭在桌面上，形成自然的線條。
場景與背景 背景非常簡潔，是純粹的灰色背景，沒有多餘的雜物，將所有焦點都集中在人物身上。桌子是黑色光滑的大理石或玻璃材質， 反射出微弱的光澤，增加了畫面的層次感。這種背景選擇非常適合突出人物主體，營造出高級、專業的氛圍。
光影效果 採用了柔和的影棚光。光源從人物的前方略微偏側打來，在她的臉部和手臂上投下均勻且柔和的光線，幾乎沒有硬朗的陰影， 使得皮膚看起來細膩光滑。整個畫面光線明亮而通透，營造出一種清冷、乾淨的氛圍。
鏡頭風格 這張照片的鏡頭風格是商業人像攝影。鏡頭焦段應為中長焦（如 85mm 或 100mm），能有效虛化背景，同時又不產生明顯的 畸變。景深較淺，人物主體清晰，背景柔和虛化。色彩風格偏向於低飽和度，暖灰色調，畫面質感細膩，充滿了高級感。
`
  },
  {
    id: 'gallery',
    title: '美术馆迷失 (Art Gallery)',
    description: '现代艺术馆抓拍风格',
    prompt: `
High-contrast black & white photo in a modern art gallery. Candid "stolen shot" of a young woman standing still among a blurred moving crowd. Slightly slanted angle, face partly turned (not fully side view/camera). 3/4 body shot (mid-thigh up). Wearing a long dark coat, hands in pockets. Behind her: framed Banksy artworks arranged in a grid.
Ensure the facial features match the uploaded image.
`
  },
  {
    id: 'bnw_art',
    title: '黑白艺术 (B&W Art)',
    description: '细腻胶片质感',
    prompt: `
将上传的照片生成黑白肖像艺术作品，采用编辑类和艺术摄影风格。
背景呈现柔和渐变效果，从中灰过渡到近乎纯白，营造出层次感与寂静氛围。细腻的胶片颗粒质感为画面培添了一种可触摸的、模拟摄影般的柔和质地，让人联想到经典的黑白摄影。
他的脸部因为光线的轮廓，唤起神秘、亲密与优雅之感。他的五官精致而深刻，散发出忧郁与诗意之美，却不显矫饰。
一束温柔的定向光，柔和地漫射开来，轻抚他的面颊曲线，或在眼中闪现光点—这是画面的情感核心。其余部分以大量负空间占据，刻意保持简洁，使画面自由呼吸。画面中没有文字、没有标志——只有光影与情绪交织。
请保持人物的原始面部特征。
`
  },
  {
    id: 'magazine',
    title: '杂志封面 (Magazine)',
    description: '复古好莱坞优雅风格',
    prompt: `
Using my picture in chic fashion portrait of a glamorous woman sitting indoors, holding and reading a fashion magazine. She wears a patterned silk headscarf, black cat-eye sunglasses, sheer mesh gloves, and a simple black dress with thin straps. Her lips are painted in a bold dark red, and she accessories with a pearl necklace. The style is inspired by vintage Hollywood elegance, exuding sophistication and mystery. Bright minimal background with soft natural lighting.
Maintain the facial identity of the uploaded photo.
`
  },
  {
    id: 'cinematic',
    title: '电影肖像 (Cinematic)',
    description: 'Moody 电影质感',
    prompt: `
一位女性的时尚、电影肖像，她坐在一张现代椅子上，在室内。她以 3/4 视角构图，身体微微向后倾斜，一只手臂随意地搭在椅子上，散发出平静而自信的氛围。这位女士的脸型发型长相与参考图片完全一致。她穿着一套时尚的全黑服装，包括深色高领毛衣和结构感强的西装外套，展现出高端时尚的编辑造型。背景是一堵光滑的深色墙壁，窗户投射出引人注目的几何光影图案，散发出柔和的粉紫色光芒，与阴影形成鲜明对比。彩色的光线落在墙壁上，并subtly 照亮她的头发和肩膀边缘，增强了戏剧性的氛围。整体照明 moody 而艺术，具有柔和的阴影和电影般的对比度。色彩分级强调深黑色、柔和的肤色和鲜艳的粉色高光，营造出杂志封面般的审美效果。主体略微偏离中心。最终图像中不应出现任何文字、徽标或水印。
`
  }
];