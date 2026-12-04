window.CONTROL_EARTH={
title:'ControlEarth: Controllable Ultra-High-Resolution Image Generation for Earth Observation',
authors:['Ziqi Ye','Zepeng Xin','Zhen Zou','Danfeng Li','Ziyang Gong','Hongruixuan Chen','Di Wang','Xiaoxing Hu','Dongshuo Yin','Zhihang Zhong','Yue Zhou','Xiangyong Cao','Xue Yang','Yansheng Li','Haifeng Li','Feng Xu','Haipeng Wang','Junchi Yan'],
// 暂不显示通讯作者标记；改为 true 即可同时恢复 Xue Yang 姓名后的 † 和名单下方的说明。
showCorrespondingAuthor:false,
authorLinks:{
  'Ziqi Ye':'https://conquer997.github.io/',
  'Zepeng Xin':'https://scholar.google.com/citations?user=bAJIGTcAAAAJ',
  'Ziyang Gong':'https://cuzyoung.github.io/ZiyangGong.github.io/',
  'Hongruixuan Chen':'https://chrx97.com/',
  'Di Wang':'https://dotwang.github.io/',
  'Xiaoxing Hu':'https://xiaoxing2001.github.io/',
  'Dongshuo Yin':'https://www.yindongshuo.top/',
  'Zhihang Zhong':'https://zzh-tech.github.io/',
  'Yue Zhou':'https://zhouyue.space/',
  'Xiangyong Cao':'https://scholar.google.com/citations?user=IePM9RsAAAAJ',
  'Xue Yang':'https://yangxue0827.github.io',
  'Yansheng Li':'https://scholar.google.com/citations?user=wn9hc6UAAAAJ',
  'Haipeng Wang':'https://scholar.google.com/citations?hl=en&user=Uvrkb7EAAAAJ',
  'Haifeng Li':'https://scholar.google.com/citations?user=51p_SJAAAAAJ',
  'Feng Xu':'https://scholar.google.com/citations?user=i-N1K9oAAAAJ&hl=en',
  'Junchi Yan':'https://scholar.google.com/citations?user=ga230VoAAAAJ',
},
resources:{
  Paper:'https://arxiv.org/abs/2612.06315',
  Code:'https://github.com/VisionXLab/ControlEarth',
  Dataset:'https://huggingface.co/datasets/conquer997/ControlEarth-4K',
  // Model: '', // 模型公开时取消注释并填入链接，恢复页尾按钮。
},
scenes:[
{name:'Industrial district',key:'harbour',source:'iSAID_P2766_00.png'},
{name:'Logistics · Christchurch',key:'christchurch',source:'AIRS_christchurch_173_13.png'},
{name:'Parks & sports',key:'airfield',source:'iSAID_P1410_10.png'},
{name:'Rural mosaic',key:'countryside',source:'HRSCD_14-2005-0430-6885-LA93_11.png'},
{name:'Residential blocks',key:'urban',source:'WHU-Building_train_the_whole_aerial_image_35_65.png'},
{name:'Las Vegas',key:'vegas',source:'SN2_Vegas_15OCT22183656-S2AS_R6C2-056155973040_01_P001_2_2.png'}
],
details:[
{name:'Airport',key:'airport',source:'P1871_21.png',regions:[[.46,.12,.15,.15],[.10,.354,.18,.18],[.63,.68,.18,.18]]},
{name:'Neighborhood',key:'neighborhood',source:'WHU-Building_train_the_whole_aerial_image_35_25.png',regions:[[.10,.10,.15,.15],[.43,.59,.14,.14],[.03,.73,.24,.24]]},
{name:'Fields & woodland',key:'fields',source:'HRSCD_35-2006-0365-6825-LA93_21.png',regions:[[.15,.15,.18,.18],[.50,.40,.18,.18],[.65,.68,.18,.18]]},
{name:'Airport perimeter',key:'port',source:'iSAID_P1809_11.png',regions:[[.18,.15,.18,.18],[.48,.44,.18,.18],[.68,.68,.18,.18]]},
{name:'Urban hills · Rio',key:'rio',source:'SN1_Rio_013022232022_2_7.png',regions:[[.15,.15,.18,.18],[.48,.42,.18,.18],[.65,.67,.18,.18]]},
{name:'Riverfront · Austin',key:'austin',source:'InriaAerialImageLabeling_austin33_00.png',regions:[[.15,.15,.18,.18],[.50,.40,.18,.18],[.66,.68,.18,.18]]}
],tasks:[
['Semantic Segmentation','Semantic layouts guide category content and spatial regions, providing image–label pairs for segmentation training.'],
['Object Detection','Object conditions guide scene generation for additional detection training examples.'],
['Scene Classification','Scene conditions support class-oriented synthesis for training image classifiers.'],
['Building Extraction','Building layouts guide synthesis of training imagery with corresponding extraction supervision.'],
['Road Extraction','Road conditions guide synthesis around connected spatial structures.'],
['Flood Detection','Task-specific flood conditions support synthetic training data for flood region prediction.']
],
// Corrected author-supplied record: Flood / SegFormer / few-shot / 3x = 62.85 / 77.67.
floodFewShot:{baseline:[58.81,74.16],threeTimes:[62.85,77.67],fourTimes:[63.81,77.93]},
// 引用保留 arXiv 导出的署名，不随网页展示设置改变。
citation:`@misc{ye2026controlearthcontrollableultrahighresolutionimage,
  title={ControlEarth: Controllable Ultra-High-Resolution Image Generation for Earth Observation},
  author={Ziqi Ye and Zepeng Xin and Zhen Zou and Danfeng Li and Ziyang Gong and Hongruixuan Chen and Di Wang and Xiaoxing Hu and Dongshuo Yin and Zhihang Zhong and Yue Zhou and Xiangyong Cao and Xue Yang and Yansheng Li and Haifeng Li and Feng Xu and Haipeng Wang and Junchi Yan},
  year={2026},
  eprint={2612.06315},
  archivePrefix={arXiv},
  primaryClass={cs.CV},
  url={https://arxiv.org/abs/2612.06315},
}`
};
