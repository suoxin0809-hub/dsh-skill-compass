/**
 * Curated grouping and Simplified Chinese presentation for every skill in the
 * current installation. English identifiers stay intact so invocation names
 * never change; titles, summaries and key points are shown in Chinese.
 */

export const GROUPS = [
  {
    id: 'blender-professional',
    title: 'Blender 专业工作流',
    subtitle: 'EL4CTEO/blender-skills · v2.1.2',
    description: '28 个生产级技能，覆盖 Blender 5.2 LTS / 5.3 的建模、材质、角色、场景与交付全流程。',
    icon: 'cube',
    sections: [
      {
        id: 'foundation',
        title: '基础与通用',
        names: [
          'blender-core', 'blender-scene-setup', 'blender-pipeline-automation',
          'blender-asset-qa', 'blender-addon-development',
        ],
      },
      {
        id: 'modeling-materials',
        title: '建模、拓扑与材质',
        names: [
          'blender-hardsurface-modeling', 'blender-sculpting', 'blender-retopology-uv',
          'blender-pbr-materials', 'blender-texture-baking', 'blender-geometry-nodes',
          'blender-gaussian-splats',
        ],
      },
      {
        id: 'character-motion',
        title: '角色、服装与动画',
        names: [
          'blender-character-rigging', 'blender-facial-shapekeys', 'blender-animation',
          'blender-clothing', 'blender-hair-grooming', 'blender-simulation',
        ],
      },
      {
        id: 'scene-delivery',
        title: '场景、镜头与成片',
        names: [
          'blender-lighting-lookdev', 'blender-rendering', 'blender-camera-framing',
          'blender-compositing', 'blender-stylized-npr', 'blender-environment-kits',
          'blender-weather-fx', 'blender-video-editing',
        ],
      },
      {
        id: 'optimization-export',
        title: '游戏优化与导出',
        names: ['blender-game-optimization', 'blender-export-pipelines'],
      },
    ],
  },
  {
    id: 'blender-art-library',
    title: 'Blender 艺术风格库',
    subtitle: 'arjun988 合集 · v1.0.0',
    description: '95 个美术风格、类型世界观与专项工作流手册，用于快速确定视觉语言并衔接 Blender 制作。',
    icon: 'palette',
    sections: [
      {
        id: 'art-worlds',
        title: '风格、类型与世界观',
        names: [
          'analog-found-footage-horror', 'anime-style', 'apocalypse-worlds', 'biome-worlds',
          'body-horror-style', 'brutalist-mood', 'cartoon-style', 'character-archetypes',
          'chibi-style', 'comic-book-style', 'cosmic-eldritch-horror', 'cozy-wholesome-mood',
          'dark-gritty-mood', 'dream-surreal-mood', 'dream-weirdcore-style', 'fantasy-worlds',
          'folk-horror-style', 'frutiger-aero-style', 'genre-action-combat',
          'genre-card-party-idle', 'genre-metroidvania-roguelike', 'genre-narrative-vn',
          'genre-open-world-sandbox', 'genre-puzzle-platformer', 'genre-racing-sports',
          'genre-rpg', 'genre-shooter', 'genre-soulslike', 'genre-stealth',
          'genre-strategy-sim', 'genre-survival', 'hand-painted-style', 'hd-2d-style',
          'historical-worlds', 'horror-style', 'indie-horror-aesthetics', 'isometric-style',
          'liminal-space-style', 'lowpoly-style', 'manga-style', 'mascot-puppet-horror',
          'minimalist-style', 'neon-retrofuturism', 'noir-style', 'painterly-style',
          'pixel-art-style', 'psx-horror-style', 'realistic-style', 'retro-16bit-style',
          'retro-8bit-style', 'sci-fi-punk-worlds', 'stop-motion-craft-style',
          'stylized-style', 'vector-style', 'visual-console-eras', 'voxel-style',
        ],
      },
      {
        id: 'character-motion',
        title: '角色、绑定与动态',
        names: [
          'animation', 'character-artist', 'cloth-sim', 'creature-artist',
          'hair-groom', 'physics-sim', 'rigging',
        ],
      },
      {
        id: 'environment-props',
        title: '场景、建筑与道具',
        names: [
          'archviz', 'environment-artist', 'hard-surface', 'prop-artist',
          'scene-assembly', 'set-dressing', 'vehicle-artist', 'vegetation-artist',
        ],
      },
      {
        id: 'materials-cinematography',
        title: '材质、灯光与镜头',
        names: [
          'camera-cinematography', 'compositing', 'lighting', 'lookdev',
          'materials', 'rendering', 'texture-workflow', 'vfx-fx',
        ],
      },
      {
        id: 'production-pipeline',
        title: '建模、资产与交付',
        names: [
          'asset-optimization', 'blender-director', 'blender-modeler', 'collision-proxy',
          'export-pipeline', 'geometry-nodes', 'godot-export', 'lod-pipeline',
          'meshy-3d', 'procedural-modeling', 'qa-review', 'retopology',
          'sculpting', 'unity-export', 'unreal-export', 'uv-workflow',
        ],
      },
    ],
  },
  {
    id: 'character-rig-craft',
    title: '角色绑定与修形',
    subtitle: 'YILING0013/character-rig-craft · MIT',
    description: '面向 Blender、Maya 与 Unreal 的角色绑定、蒙皮、软组织修形和动画自查体系，含 728 条经验知识库、验收流程与检查脚本。',
    icon: 'rig',
    sections: [
      {
        id: 'character-pipeline',
        title: '绑定、修形与动画验收',
        names: ['character-rig-craft'],
      },
    ],
  },
  {
    id: 'guizang-design',
    title: '歸藏设计',
    subtitle: 'dsh-guizang-design · v0.1.4',
    description: '来自歸藏设计插件的 5 个技能，专注网页演示、精排页面、图文卡片与中文内容表达。',
    icon: 'design',
    sections: [
      {
        id: 'visual-storytelling',
        title: '演示与视觉排版',
        names: ['guizang-page-skill', 'guizang-ppt-skill', 'guizang-social-card-skill'],
      },
      {
        id: 'writing-voice',
        title: '写作与个人语气',
        names: ['humanizer-zh', 'guizang-voice'],
      },
    ],
  },
  {
    id: 'qwen21-nsfw-pose-skill',
    title: 'Qwen 人像姿势与 NSFW 出图',
    subtitle: 'Arekejoker/qwen21-nsfw-pose-skill · Apache-2.0',
    description: '基于 ComfyUI 与 Qwen-Image 2.1 的本地人像与姿势出图技能，含提示词配方、NSFW LoRA、VNCCS 3D 姿势库、在线姿势参考图库与 12 类角色参考目录。',
    icon: 'image',
    sections: [
      {
        id: 'pose-pipeline',
        title: '人像生成与姿势控制',
        names: ['qwen21-nsfw-pose'],
      },
    ],
  },
  {
    id: 'dsh-builtin',
    title: 'DSH 系统与扩展',
    subtitle: 'DSH 内置与已装插件',
    description: '随 DSH 与已安装插件提供的 8 个系统技能，负责插件开发、办公文档、桌面操作与排障。',
    icon: 'system',
    sections: [
      {
        id: 'system-guides',
        title: '系统与插件指南',
        names: [
          'dsh-doc', 'dsh-upgrade-plugin', 'official-plugins',
          'personalized-pages', 'dsh-market-install-card',
        ],
      },
      {
        id: 'productivity',
        title: '办公与桌面工具',
        names: ['office', 'computer-use'],
      },
      {
        id: 'diagnostics',
        title: '诊断与排障',
        names: ['diagnose-windows-sandbox-acl'],
      },
    ],
  },
]

export const SKILL_ZH = {
  // ── Blender 专业工作流（28）───────────────────────────────────────────────
  'blender-core': {
    title: 'Blender 核心入口',
    description: '通过 MCP 或无头 CLI 在 Blender 5.2 LTS / 5.3 中运行 bpy，检查 .blend、查找工具、解决 API 错误，并规划从灰模到成片的完整项目。',
    points: ['明确目标与验收标准', '按交付物选择专业技能', '执行并检查每次交接'],
  },
  'blender-scene-setup': {
    title: '场景整理',
    description: '按单位、命名、轴心与集合整理 Blender 场景，审计变换和丢失文件，追加载入或链接库、管理覆盖并建立资产库目录。',
    points: ['只审计不修改几何', '限定修正范围', '按复用目标组织场景'],
  },
  'blender-pipeline-automation': {
    title: '批处理与自动化',
    description: '在无头 Blender 中批量转换 FBX、GLB、OBJ、USD 或 .blend 文件夹，盘点资产库、跨文件执行技能、分片任务并诊断 CLI 与 CI 自动化。',
    points: ['选择批处理操作', '保留输入与结果证据', '复现失败案例'],
  },
  'blender-asset-qa': {
    title: '资产质量检查',
    description: '检查 Blender 网格的闪面、悬浮部件、法线翻转、孔洞、UV 缺陷、蒙皮权重与缺失贴图，并生成多角度视觉检查结果。',
    points: ['获取测量数据与预览图', '按严重程度定位缺陷', '准确说明检查覆盖范围'],
  },
  'blender-addon-development': {
    title: 'Blender 插件开发',
    description: '编写或调试 Blender 插件与扩展，覆盖操作器、面板、属性、偏好设置与模态工具，并排查注册、清单、打包与重载问题。',
    points: ['明确接口契约', '实现并注销资源', '验证打包后的代码'],
  },
  'blender-hardsurface-modeling': {
    title: '硬表面建模',
    description: '为 Blender 制作硬表面道具、家具、车辆与机械部件，选择倒角、布尔、细分与加权法线流程，优化轮廓并解决夹面与着色接缝。',
    points: ['先在工作副本上搭建', '控制倒角与布尔结果'],
  },
  'blender-sculpting': {
    title: '雕刻与高模',
    description: '在 Blender 中雕刻有机形体与生物，处理多级精度、体素重构、动态拓扑、遮罩、面组与程序化雕刻操作，为拓扑重构或高低模烘焙做准备。',
    points: ['选择合适的曲面方式', '无头模式雕刻', '直接塑造高模细节'],
  },
  'blender-retopology-uv': {
    title: '拓扑重构与 UV',
    description: '为 Blender 雕刻或扫描模型重拓扑、展开并打包 UV，按像素/米设置纹理密度或准备光照贴图，可选手动布线、Quadriflow、减面或共面简化。',
    points: ['选择减面与重构方式', '按贴图需求展开 UV', '检查例外与异常'],
  },
  'blender-pbr-materials': {
    title: 'PBR 材质',
    description: '构建并贴图 Blender PBR 材质，连接 Principled BSDF 的贴图、ORM、法线、粗糙度、透明与置换并设置正确色彩空间，添加磨损、脏污、锈蚀、贴花、顶点色与平铺材质。',
    points: ['从贴图或预设搭建', '正确解释各通道', '调整光照响应'],
  },
  'blender-texture-baking': {
    title: '贴图烘焙',
    description: '在 Blender Cycles 中烘焙法线、AO、曲率、厚度、ID 或 PBR 贴图，将高模雕刻细节转移到低模，或把程序化材质展平以便导出。',
    points: ['检查高低模配对', '执行诊断烘焙', '逐项检查贴图信号'],
  },
  'blender-geometry-nodes': {
    title: '几何节点',
    description: '构建或调试 Blender 几何节点、程序化修改器、字段与属性，检查接口、从 JSON 连线节点树、实例化几何，并处理重复区与模拟区。',
    points: ['检查并搭建节点', '编写规格定义', '诊断数据流'],
  },
  'blender-gaussian-splats': {
    title: '高斯泼溅扫描',
    description: '在 Blender 中检查并导入 PLY/SPZ 格式的三维高斯泼溅扫描，核查点数、透明度、旋转与球谐函数，支持局部裁切预览与过滤副本，原生编辑需 Blender 5.3。',
    points: ['低成本识别扫描类型', '导入测量后再裁剪', '在运动中检查结果'],
  },
  'blender-character-rigging': {
    title: '角色绑定与蒙皮',
    description: '创建并适配 Blender 骨架、Rigify 元骨架与游戏骨架，处理 IK/FK、蒙皮、权重绘制、变形骨骼与关节处的压力测试。',
    points: ['适配 Rigify 角色', '绑定并检查权重', '准备目标引擎骨架'],
  },
  'blender-facial-shapekeys': {
    title: '面部形态键',
    description: '为 Blender 角色建立形态键与面部绑定，覆盖 ARKit 表情、口型、镜像表情、修正形态与驱动器，并验证是否真正驱动网格。',
    points: ['检查并创建表情通道', '拆分、镜像与控制', '验证整套表情'],
  },
  'blender-animation': {
    title: '动画与重定向',
    description: '为 Blender 物体和骨骼制作关键帧动画，支持 F 曲线、动作槽与 NLA 片段，可重定向 Mixamo/BVH、烘焙控制器并检查循环与卡顿。',
    points: ['建立清晰可读的运动', '在 Blender 5.x 中写入关键帧', '重定向动作并检查衔接'],
  },
  'blender-clothing': {
    title: '服装与穿插检查',
    description: '让 Blender 服装跟随角色姿势与体型变形，支持衬衫、裤装和多层服饰，转移权重、隐藏遮挡面并检查穿模。',
    points: ['构建贴合角色的服装', '在运动中验证变形'],
  },
  'blender-hair-grooming': {
    title: '毛发梳理',
    description: '在 Blender 曲面制作头发、毛发或胡须，覆盖头皮遮罩、引导曲线、插值子发、卷曲、成簇、发丝材质与游戏发片贴图集。',
    points: ['从头皮权重开始', '塑造整体走向', '转换为游戏发片'],
  },
  'blender-simulation': {
    title: '模拟与缓存',
    description: '在 Blender 中模拟布料垂坠、刚体碰撞、软体、毛发动态、流体或烟雾，支持固定点、碰撞体、缓存烘焙、几何节点物理与运动关键帧转换。',
    points: ['选择解算器与测试区间', '配置刚体模拟', '处理布料与毛发'],
  },
  'blender-lighting-lookdev': {
    title: '灯光与外观开发',
    description: '搭建 Blender 影棚灯光、HDRI 环境、三点布光、产品背景与循环转台，用于在受控光线下评估材质或展示成品资产。',
    points: ['搭建展示灯架', '塑造主辅光', '设置相机并复核'],
  },
  'blender-rendering': {
    title: '渲染出图',
    description: '在 Blender Cycles、EEVEE 或 Workbench 中渲染静帧、动画帧与预览，设置 GPU、降噪、采样、色彩管理、多相机任务、EXR 通道与 MP4 输出。',
    points: ['先渲染低成本样张', '无可用 GPU 时应对', '按交付尺寸检查细节'],
  },
  'blender-camera-framing': {
    title: '镜头构图',
    description: '新建适配的 Blender 相机，或逐帧检查主体裁切、安全区、产品覆盖、文案留白、竖屏与正交布局、镜头偏移和裁剪范围。',
    points: ['移动前先检查镜头', '单独适配相机', '根据证据判断构图'],
  },
  'blender-compositing': {
    title: '合成与后期',
    description: '在 Blender 合成器中完成成片，检查场景效果、合成透明背景、调整场景线性曝光与饱和度、添加辉光并排查视图与最终渲染差异。',
    points: ['先检查现有合成链', '构建可撤销的效果', '验证最终交付输出'],
  },
  'blender-stylized-npr': {
    title: '卡通与三渲二',
    description: '在 Blender 中制作动漫、卡通或赛璐璐风格，包括色阶、轮廓光、墨线描边、反向壳、Line Art、蜡笔与游戏风格化渲染。',
    points: ['建立清晰色阶', '选择描边方式', '验证并交付风格'],
  },
  'blender-environment-kits': {
    title: '地形与模块化场景',
    description: '从噪声或高度图生成 Blender 地形，按坡度与高度散布树木岩石，导出生物群系遮罩，并检查模块化墙地件的吸附网格。',
    points: ['生成地形', '布置生物群系', '检查模块化套件'],
  },
  'blender-weather-fx': {
    title: '天空与天气特效',
    description: '在 Blender 中设置黎明、黄金时刻、日落或月夜星空，调整曝光与体积雾，制作循环雨雪、灰烬、余烬、湿润路面、水洼、积雪与风暴闪电。',
    points: ['确立时间与天光', '叠加雨夜街道层', '适配雪景或飘散粒子'],
  },
  'blender-video-editing': {
    title: '视频剪辑与追踪',
    description: '在 Blender VSE 中把镜头、素材、音乐、字幕与转场剪成 MP4 或序列帧，也能在实时剪辑器中跟踪特征并反求相机，完成 VFX 匹配。',
    points: ['组装时间线剪辑', '在实时窗口反求相机', '处理 Blender 5.x 细节'],
  },
  'blender-game-optimization': {
    title: '游戏资产优化',
    description: '降低 Blender 游戏资产的三角面、绘制调用与贴图内存，按移动、Web、VR 或桌面预算测量，清理网格、生成 LOD 并规划碰撞与实例化。',
    points: ['测量性能基线', '生成静态 LOD', '降低实际渲染成本'],
  },
  'blender-export-pipelines': {
    title: '导出与重导入验证',
    description: '按 Unity、Unreal、Roblox、Godot 或 Web 要求导出 FBX、glTF/GLB、USD，并重新导入比对尺寸、UV、材质、蒙皮、形态键与动画顶点。',
    points: ['选择目标平台', '限定导出范围', '保留动画与材质数据'],
  },

  // ── Blender 艺术风格库（95）──────────────────────────────────────────────
  'analog-found-footage-horror': {
    title: '模拟与拾得录像恐怖',
    description: '面向 Blender 镜头的模拟信号、VHS、CRT 与拾得录像恐怖美学，包含摄影机瑕疵与纪录片式构图。',
    points: ['手持或固定监控视角', '时间戳与追踪干扰 UI 可选', 'VHS 模糊、色度失真与扫描线'],
  },
  'animation': {
    title: '动画制作',
    description: '适用于游戏的 Blender 动画，涵盖走跑待机循环、战斗、机械、镜头动画、约束、曲线编辑器与 NLA 工作流。',
    points: ['运动循环', '动画原则应用', '机械动画'],
  },
  'anime-style': {
    title: '动漫赛璐璐风格',
    description: '面向 Blender 的动漫与赛璐璐美术方向，强调硬色块、卡通着色器、干净轮廓与动漫化人体比例。',
    points: ['核心原则', '着色方法', '建模要点'],
  },
  'apocalypse-worlds': {
    title: '末世与反乌托邦世界',
    description: '面向 Blender 的末日与反乌托邦世界观美术，包括废土、丧尸城市、外星入侵、后人类与乌托邦反差场景。',
    points: ['崩塌感语言：回收材料、褪色品牌、即兴修补', '方向：废土、丧尸城市、外星入侵、反乌托邦、乌托邦外衣与后人类遗迹'],
  },
  'archviz': {
    title: '建筑可视化',
    description: '面向 Blender 的室内外建筑表现，强调真实尺度、相机构图、PBR 材质与静帧/动画成片交付。',
    points: ['尺度与建模', '相机布局', '灯光表现'],
  },
  'asset-optimization': {
    title: '资产优化',
    description: '校验并优化 Blender 资产的三角面、拓扑、UV 利用率、材质数量、命名与集合，确保满足游戏实时性能后再导出。',
    points: ['审计清单', '几何与拓扑', 'UV 与材质'],
  },
  'biome-worlds': {
    title: '生物群系世界',
    description: '面向 Blender 的生物群系与场景美术，覆盖水下、沙漠、极地、丛林、洞穴与浮空岛环境。',
    points: ['气候决定色板、雾气、植被密度与材质磨损'],
  },
  'blender-director': {
    title: 'Blender 导演',
    description: '在启动任何 Blender 资产任务、规划制作管线、协调多专业协作或匹配参考图/概念图时使用，统领硬表面、环境、角色、生物与导出流程。',
    points: ['角色定义', '核心理念', '导演工作流'],
  },
  'blender-modeler': {
    title: 'Blender 建模核心',
    description: '专注 Blender 编辑模式、修改器、集合、精确建模与场景组织的核心建模技能，适用于通用建模、灰模、清理与非破坏性流程。',
    points: ['核心工作流', '场景组织', '修改器堆栈原则'],
  },
  'body-horror-style': {
    title: '肉体恐怖风格',
    description: '面向 Blender 的肉体恐怖美术方向，聚焦肉体异常、变异、融合与具有生理错位感的材质叙事。',
    points: ['解剖结构看似正常却已错位', '材质过渡：皮肤→血肉→金属→塑料', '少量湿润高光，不默认走血腥路线'],
  },
  'brutalist-mood': {
    title: '粗野主义氛围',
    description: '面向 Blender 建筑与场景的粗野主义混凝土纪念性氛围，强调原始混凝土、宏大尺度与冷峻构图。',
    points: ['纪念性混凝土质感', '冷峻克制的构图', '被巨大尺度压小的人物'],
  },
  'camera-cinematography': {
    title: '电影摄影',
    description: '面向 Blender 的电影摄影技能，覆盖取景、镜头、构图、相机动画与超越基础渲染设置的镜头语言。',
    points: ['命名规范', '镜头指南', '构图检查清单'],
  },
  'cartoon-style': {
    title: '卡通风格',
    description: '面向 Blender 游戏与动画的卡通美术方向，强调挤压拉伸、易读轮廓、大胆配色与图形化剪影。',
    points: ['风格原则', '交接要点', '参考指南'],
  },
  'character-archetypes': {
    title: '角色原型',
    description: '面向 Blender 的角色原型美术方向，覆盖奇幻种族、恐怖生物、职业角色（骑士、刺客、侦探）与机械、仿生人、Q 版等体型。',
    points: ['建模前先锁定剪影、材质与比例语言', '按族群读取参考：奇幻种族、恐怖生物、科幻体型与职业套装'],
  },
  'character-artist': {
    title: '角色建模师',
    description: '面向 Blender 的 AAA 角色建模，覆盖人体解剖、风格化处理、面部布线、服装、毛发与可绑定动画的网格，适合游戏角色与表情资产。',
    points: ['比例标准', '边环布线策略', '面部结构'],
  },
  'chibi-style': {
    title: 'Q 版风格',
    description: '面向 Blender 角色的 Q 版与 SD 比例美术方向，采用大头、简化解剖与可爱剪影规则。',
    points: ['头部夸张放大', '头身比常用 1/2 至 1/3，手指简化，大眼睛视题材可选'],
  },
  'cloth-sim': {
    title: '布料模拟',
    description: '在 Blender 中为角色与道具制作服装灰模、布料模拟、固定点组，并烘焙为形态键或缓存。',
    points: ['网格预处理', '顶点组设置', '初始参数建议'],
  },
  'collision-proxy': {
    title: '碰撞体代理',
    description: '面向游戏的碰撞体制作，包括 UCX/UHX 命名、凸包、胶囊体与简单碰撞网格。',
    points: ['碰撞体类型', 'Unreal 命名规则', 'Unity 注意事项'],
  },
  'comic-book-style': {
    title: '漫画绘本风格',
    description: '面向 Blender 的漫画与图像小说美术方向，突出墨线、半调网点暗示与高反差构图。',
    points: ['风格原则', '参考指南'],
  },
  'compositing': {
    title: '合成基础',
    description: '面向 Blender 合成器的工作流，包括美颜合成堆栈、渲染通道、调色、眩光与交付输出。',
    points: ['推荐渲染通道', '默认美颜堆栈', '调色规则'],
  },
  'cosmic-eldritch-horror': {
    title: '宇宙恐怖与古神',
    description: '面向 Blender 的宇宙恐怖、古神与洛夫克拉夫特式美术方向，强调非欧几里得暗示、不可能尺度与不可理解形体。',
    points: ['尺度反差：渺小人类对巨大形体', '只给暗示，永不彻底解释怪物', '非欧几里得建筑线索'],
  },
  'cozy-wholesome-mood': {
    title: '温馨治愈氛围',
    description: '面向 Blender 资产与场景的温馨、可爱、治愈、放松与宁静氛围方向。',
    points: ['暖色主光与柔和补光', '圆润的道具造型语言', '杂物代表舒适而非危险'],
  },
  'creature-artist': {
    title: '生物建模师',
    description: '面向 Blender 的 AAA 幻想、外星与怪物生物建模，强调可信解剖、肌肉走向、骨骼结构与可动画资产。',
    points: ['设计原则', '生物类型', '肌肉走向'],
  },
  'dark-gritty-mood': {
    title: '暗黑粗粝氛围',
    description: '面向 Blender 的暗黑、阴沉、粗粝、锈蚀、废弃、衰败、工业、孤独与忧郁氛围方向。',
    points: ['磨损即叙事', '低调布光', '忧郁低饱和色板'],
  },
  'dream-surreal-mood': {
    title: '梦核超现实氛围',
    description: '面向 Blender 场景的梦境、超现实、神秘、迷幻、充满希望又混沌的氛围方向。',
    points: ['扭曲逻辑', '玩弄尺度', '柔软物理'],
  },
  'dream-weirdcore-style': {
    title: '梦核怪核风格',
    description: '受 Dreamcore、Weirdcore 与 Traumacore 启发的 Blender 美术方向，营造怀旧错位、阈限怀旧与超现实童年空间。',
    points: ['柔雾与泛光', '童年物品被放大或遗弃', '文字叠层与谜语文案可选'],
  },
  'environment-artist': {
    title: '环境艺术家',
    description: '面向 Blender 的 AAA 环境美术，覆盖模块化套件、建筑、地形、植被与场景构图，兼顾游戏优化与空间叙事。',
    points: ['核心原则', '模块化套件流程', '网格标准'],
  },
  'export-pipeline': {
    title: '导出管线',
    description: '面向 Blender 到 FBX、glTF、OBJ、USD、Alembic 的生产导出，验证尺度、轴心、旋转、法线、材质、动画与碰撞。',
    points: ['导出前检查', '格式选择', 'FBX 游戏默认设置'],
  },
  'fantasy-worlds': {
    title: '奇幻世界',
    description: '面向 Blender 的奇幻世界观美术，覆盖中世纪、高魔、暗黑奇幻与都市奇幻的资产语言。',
    points: ['细分题材', '风格原则'],
  },
  'folk-horror-style': {
    title: '民俗恐怖风格',
    description: '面向 Blender 的民俗恐怖美术方向，强调乡村仪式错位、田园白昼的不安与群体性的怪异。',
    points: ['美丽自然配错误习俗', '手工仪式道具', '村庄尺度、田野与树林'],
  },
  'frutiger-aero-style': {
    title: 'Frutiger Aero 风格',
    description: '面向 Blender 的 Frutiger Aero 美术方向，融合光泽拟物、水蓝色界面线索、自然与科技的乐观想象与千禧年代未来感。',
    points: ['光泽气泡', '清新绿与蓝', '自然与科技的乐观结合'],
  },
  'genre-action-combat': {
    title: '动作格斗游戏',
    description: '面向 Blender 的动作、清版格斗与对战游戏可读战斗空间与道具语言美术方向。',
    points: ['清晰可读的竞技场', '攻击动作剪影', '可破坏物明确易懂'],
  },
  'genre-card-party-idle': {
    title: '卡牌聚会与放置游戏',
    description: '面向 Blender 的卡牌、构筑、派对、放置点击、教育与节奏游戏的场景展示空间美术方向。',
    points: ['桌面信息清晰', '3D 图标易辨识', '为 UI 预留舞台空间'],
  },
  'genre-metroidvania-roguelike': {
    title: '银河城与肉鸽游戏',
    description: '面向 Blender 的银河恶魔城、肉鸽与轻肉鸽游戏美术，涵盖区域门槛、房间模块与单局可读道具。',
    points: ['模块化房间', '能力门槛', '生物群系熟练度'],
  },
  'genre-narrative-vn': {
    title: '叙事与视觉小说',
    description: '面向 Blender 的视觉小说、互动电影、步行模拟与故事驱动展示空间美术方向。',
    points: ['情绪化镜头', '背景板可直接合成', '少量但明确的交互高亮'],
  },
  'genre-open-world-sandbox': {
    title: '开放世界与沙盒',
    description: '面向 Blender 的开放世界与沙盒游戏美术，强调地标、可穿越尺度与探索道具。',
    points: ['地标引导', '生物群系边界', '移动与穿越玩具'],
  },
  'genre-puzzle-platformer': {
    title: '解谜与平台跳跃',
    description: '面向 Blender 的解谜与平台游戏美术，突出可交互物、跳跃体积与清晰危险物语言。',
    points: ['交互物醒目', '危险物有独特颜色和形状', '跳跃距离在网格上真实可信'],
  },
  'genre-racing-sports': {
    title: '竞速与体育游戏',
    description: '面向 Blender 的竞速与体育游戏美术，包括赛道地标、体育场套件与高速可读性。',
    points: ['为速度服务的地标', '赛道边缘清晰', '体育场模块化套件'],
  },
  'genre-rpg': {
    title: '角色扮演游戏',
    description: '面向 Blender 的 RPG、JRPG、CRPG、ARPG 与 MMORPG 世界美术，包括战利品稀有度与区域辨识。',
    points: ['区域识别度', '任务聚落枢纽', '战利品稀有度视觉语言'],
  },
  'genre-shooter': {
    title: '射击游戏',
    description: '面向 Blender 的第一/第三人称射击、大逃杀与撤离射击游戏地图和道具美术，强调视线与掩体语言。',
    points: ['视线通廊', '掩体布局', '地标引导'],
  },
  'genre-soulslike': {
    title: '魂类游戏',
    description: '面向 Blender 的魂类游戏美术，强调宏大忧郁空间、雾门、篝火地标与高致死可读性。',
    points: ['巨型遗迹', '忧郁的宏大感', '雾门设计'],
  },
  'genre-stealth': {
    title: '潜行游戏',
    description: '面向 Blender 的潜行空间美术，包含阴影体积、便于巡逻的布局与隐蔽材质。',
    points: ['阴影就是玩法', '会发出声响的材质', '垂直潜入路线'],
  },
  'genre-strategy-sim': {
    title: '策略与模拟游戏',
    description: '面向 Blender 的策略、RTS、回合制、塔防、MOBA、城市建造与殖民模拟游戏美术方向。',
    points: ['标志性建筑', '地块清晰', '单位在相机距离下仍可读'],
  },
  'genre-survival': {
    title: '生存与生存恐怖',
    description: '面向 Blender 的生存与生存恐怖空间美术，强调资源道具、制作可读性与紧张路线。',
    points: ['资源必须一眼可辨', '安全区与危险区', '制作台要有标志性'],
  },
  'geometry-nodes': {
    title: '几何节点（旧版技能）',
    description: '面向 Blender 的程序化建模、散布系统、植被、建筑、管线与可复用节点组，用于程序化资产与实例化流程。',
    points: ['节点组规范', '核心模式', '散布系统'],
  },
  'godot-export': {
    title: 'Godot 导出',
    description: '面向 Godot 的 Blender 导出，优先 GLTF/GLB 并确保尺度、材质、动画片段与碰撞形状正确。',
    points: ['导出前检查', '格式选择', '导出设置'],
  },
  'hair-groom': {
    title: '毛发梳理（旧版技能）',
    description: '使用曲线、粒子毛发、几何节点与游戏发片流程，在 Blender 中制作头发与毛发。',
    points: ['路径选择', '游戏发片流程', '影视毛发流程'],
  },
  'hand-painted-style': {
    title: '手绘风格',
    description: '面向 Blender 的手绘贴图美术方向，强调笔触固有色、柔和明暗过渡与克制风格化 PBR。',
    points: ['把明暗画进固有色', '除湿润或金属高光外保持低粗糙度变化', '用柔和倒角承接笔触'],
  },
  'hard-surface': {
    title: '硬表面（旧版技能）',
    description: '面向 Blender 的 AAA 硬表面建模，涵盖科幻、工业、军事、载具、武器、机器人与机械道具，强调布尔与倒角、分件线、机械细节与倒角。',
    points: ['设计原则', '布尔工作流', '倒角工作流'],
  },
  'hd-2d-style': {
    title: 'HD-2D 风格',
    description: '结合像素角色/精灵与 3D 环境的美术方向，强调景深与戏剧化灯光。',
    points: ['角色采用像素面片或锁定纹素', '环境为柔和 3D 加手绘贴图', '强景深与体积光'],
  },
  'historical-worlds': {
    title: '历史与时代世界',
    description: '面向 Blender 的历史与时代世界观美术，覆盖西部、海盗、武士忍者、维京、古埃及希腊罗马、维多利亚、现代与军事题材。',
    points: ['时代准确的剪影与材质', '分组：西部、海盗、武士忍者、维京、古文明、维多利亚、现代、军事'],
  },
  'horror-style': {
    title: '心理恐怖风格',
    description: '受《寂静岭》《生化危机》等启发的 Blender 心理恐怖美术，适用于稀疏工业环境、模拟质感与张力布光。',
    points: ['设计哲学', '视觉语言', '建模规则'],
  },
  'indie-horror-aesthetics': {
    title: '独立恐怖美学',
    description: '面向 Blender 的独立恐怖美学合集，涵盖寂静岭式雾锈、家庭模拟恐怖、PSX 粗糙画面、企业办公室恐怖、木屋森林医院等。',
    points: ['参考驱动的独立恐怖外观', '按子类型读取参考：雾锈、家庭模拟、PSX、企业空旷空间等'],
  },
  'isometric-style': {
    title: '等距视角风格',
    description: '面向 Blender 的等距与策略游戏美术，包括立体微缩构图、真实等距相机、易读剪影与地块资产规则。',
    points: ['相机设置', '资产规则', '建模要点'],
  },
  'lighting': {
    title: '灯光（旧版技能）',
    description: '面向 Blender 的电影与游戏灯光，涵盖三点布光、HDRI、恐怖灯光、体积光、轮廓光与氛围照明。',
    points: ['三点布光', '灯光类型', '色温'],
  },
  'liminal-space-style': {
    title: '阈限空间风格',
    description: '面向 Blender 的阈限空间与后室美术，使用空荡过渡建筑、错误熟悉感与无尽重复。',
    points: ['子空间分类', '风格原则'],
  },
  'lod-pipeline': {
    title: 'LOD 管线',
    description: '面向 Blender 游戏网格的专用 LOD 生成、命名、屏幕尺寸目标与验证流程。',
    points: ['常用预算参考', '生成方法', '命名规范'],
  },
  'lookdev': {
    title: '外观开发',
    description: '面向 Blender 资产的外观开发循环，结合材质、灯光、相机与截图对比，直到着色表现正确。',
    points: ['标准灯架', '迭代规则', '必须执行'],
  },
  'lowpoly-style': {
    title: '低多边形风格',
    description: '受 PS1/PS2、《致命公司》《缄默祸运》等启发的低多边形美术，强调易读剪影、最少面数、简单材质与强氛围。',
    points: ['核心规则', '面数指南', '建模方法'],
  },
  'manga-style': {
    title: '漫画风格',
    description: '受漫画启发的 Blender 美术，突出黑白明度设计、速度线、网点质感与漫画分镜。',
    points: ['风格原则', '与动漫风格的区别'],
  },
  'mascot-puppet-horror': {
    title: '吉祥物与木偶恐怖',
    description: '面向 Blender 的吉祥物与木偶恐怖美术：让欢快的品牌角色显得不对劲，使用毛毡泡沫材质与诡异表演感。',
    points: ['友善外形搭配空洞或错位的眼神', '手作材质：毛毡、毛绒、塑料', '把舞台布置成走样的儿童节目'],
  },
  'materials': {
    title: '材质（旧版技能）',
    description: '面向 Blender 的 PBR 与风格化材质，覆盖金属、木材、混凝土、布料、玻璃、泥土、锈蚀与程序化着色器。',
    points: ['主材质库', 'PBR 数值区间', '程序化材质模式'],
  },
  'meshy-3d': {
    title: 'Meshy 三维生成',
    description: '在需要用 Meshy 从提示词或图片生成 Blender 资产，或对已有模型重贴图时使用，支持文生 3D、图生 3D 与多图生成。',
    points: ['角色定位', '核心工作流', '技术指南'],
  },
  'minimalist-style': {
    title: '极简主义风格',
    description: '面向 Blender 的极简与抽象倾向美术，强调精简形体、有限色板与有意留白。',
    points: ['少量形状', '少量颜色', '有意的负空间'],
  },
  'neon-retrofuturism': {
    title: '霓虹复古未来',
    description: '面向 Blender 的霓虹、蒸汽波、合成波与复古未来氛围，使用网格地平线、铬金属与黄昏色板。',
    points: ['日落渐变', '网格透视', '铬金属与霓虹'],
  },
  'noir-style': {
    title: '黑色电影风格',
    description: '面向 Blender 的黑色电影美术，强调高反差布光、潮湿街道、剪影与单色或有限色调整。',
    points: ['有动机的硬主光、百叶窗与霓虹切线', '负补光', '烟雾与光束'],
  },
  'painterly-style': {
    title: '绘画风格',
    description: '面向 Blender 的绘画美术方向，涵盖水彩与油画质感，使用柔和边缘、颜料纹理与插画式灯光。',
    points: ['子风格', '风格原则'],
  },
  'physics-sim': {
    title: '物理模拟（旧版技能）',
    description: '面向 Blender 的刚体、软体与破坏模拟，包含约束、细胞破碎残骸与烘焙缓存。',
    points: ['刚体速查规则', '破坏方案', '软体设置'],
  },
  'pixel-art-style': {
    title: '像素艺术风格',
    description: '面向 Blender 的像素美术与纹素限制方向，用于像素化渲染、低分辨率贴图或接近 HD-2D 的像素观感。',
    points: ['风格原则', '参考指南'],
  },
  'procedural-modeling': {
    title: '程序化建模',
    description: '使用几何节点与修改器流程在 Blender 中程序化创建岩石、建筑、植被、道路、地形、管线、电缆与科幻面板。',
    points: ['系统类别', '岩石生成', '建筑生成'],
  },
  'prop-artist': {
    title: '道具美术',
    description: '面向 Blender 的日常与主角道具建模，包括家具、工具、家居物件、套件拼装部件与易读游戏道具。',
    points: ['设计原则', '道具层级', '套件拼装规则'],
  },
  'psx-horror-style': {
    title: 'PSX 主机恐怖风格',
    description: '结合低精模型仿射贴图、有限色深、雾气与心理恐怖构图的 Blender PS1 时代恐怖美术。',
    points: ['核心原则', '与相近风格的区别', '建模要点'],
  },
  'qa-review': {
    title: '质检复核',
    description: '面向 Blender 资产的生产质检关卡，通过视口截图、校验清单、命名审计与可交付判定进行验收。',
    points: ['必需截图', '按需加载检查清单', '缺陷严重度'],
  },
  'realistic-style': {
    title: '写实风格',
    description: '面向 Blender 的照片级 AAA 写实美术，涵盖摄影测量清理、真实尺度、高模流程、PBR 精度与扫描优化。',
    points: ['核心标准', '尺度验证', '高模流程'],
  },
  'rendering': {
    title: '渲染（旧版技能）',
    description: '面向 Blender 的 Cycles 与 EEVEE 渲染，包含采样、降噪、相机设置、渲染通道、色彩管理与性能优化。',
    points: ['引擎选择', '相机设置', 'Cycles 参数'],
  },
  'retopology': {
    title: '拓扑重构（旧版技能）',
    description: '面向 Blender 的生产级重拓扑，为动画准备低面数、四边面优先、边环合理且面流高效的网格。',
    points: ['重拓扑方法', '边环规则', '极点管理'],
  },
  'retro-16bit-style': {
    title: '16 位复古风格',
    description: '面向 Blender 的 16 位复古美术，借鉴 SNES/Genesis 时代的丰富色彩、抖动线索与精灵般清晰度。',
    points: ['比 8 位更丰富的色板', '抖动与渐变线索', '仍遵守纹素纪律'],
  },
  'retro-8bit-style': {
    title: '8 位复古风格',
    description: '面向 Blender 的 8 位复古美术，受 NES 时代限制启发的像素与低清观感。',
    points: ['严苛的色板限制', '粗颗粒可读性', '精灵逻辑'],
  },
  'rigging': {
    title: '绑定（旧版技能）',
    description: '面向 Blender 的生产级绑定，涵盖骨架、IK/FK、约束、权重绘制、机械绑定、面部绑定与驱动器。',
    points: ['骨架命名', '骨骼层级', 'IK 与 FK 选择'],
  },
  'scene-assembly': {
    title: '场景装配',
    description: '面向 Blender 的大型场景布局，涉及集合、链接、覆盖、利于流送的组织方式与场景装配。',
    points: ['集合结构', '链接策略', '布局规则'],
  },
  'sci-fi-punk-worlds': {
    title: '科幻与朋克世界',
    description: '面向 Blender 的科幻与朋克世界观美术，包括硬科幻、太空、赛博朋克、蒸汽朋克、柴油朋克、原子朋克、太阳朋克、生物朋克与发条朋克。',
    points: ['先选一条朋克或科幻路线', '路线：硬科幻、太空歌剧、赛博、蒸汽、柴油、原子、太阳、生物与发条朋克'],
  },
  'sculpting': {
    title: '雕刻（旧版技能）',
    description: '面向 Blender 的有机与硬表面雕刻，使用动态拓扑、多级精度、笔刷、Alpha、皱纹与损伤细节。',
    points: ['何时雕刻', '动态拓扑与多级精度对比', '笔刷选择'],
  },
  'set-dressing': {
    title: '场景陈设',
    description: '面向室内外场景的陈设与环境叙事摆放，通过道具密度、叙事集群与可读性规则提升空间表现。',
    points: ['密度规则', '集群方法', '道具来源'],
  },
  'stop-motion-craft-style': {
    title: '定格动画手作风格',
    description: '面向 Blender 的定格动画与手作美学，涵盖黏土动画、纸艺与手工实物材质线索。',
    points: ['子风格', '风格原则'],
  },
  'stylized-style': {
    title: '风格化美术',
    description: '面向 Blender 的风格化美术方向，涉及形状语言、夸张处理、色彩和谐、NPR 渲染与手绘资产流程。',
    points: ['核心原则', '形状语言', '比例夸张'],
  },
  'texture-workflow': {
    title: '贴图工作流',
    description: '面向 Blender 的生产贴图流程，包括图集、AO/曲率/法线/粗糙度烘焙、贴花与贴图内存优化。',
    points: ['标准 PBR 贴图组', '烘焙设置', '需要烘焙的贴图'],
  },
  'unity-export': {
    title: 'Unity 导出',
    description: '面向 Unity 的 Blender 导出，处理尺度、轴向、材质、人形/通用骨骼、LOD 与碰撞体导入。',
    points: ['导出前检查', '推荐格式', '变换默认值'],
  },
  'unreal-export': {
    title: 'Unreal Engine 导出',
    description: '面向 Unreal Engine 的 Blender 导出，处理 FBX 尺度、LOD、UCX 碰撞、插槽、材质与骨骼网格工作流。',
    points: ['导出前检查', '尺度说明', 'FBX 静态网格默认值'],
  },
  'uv-workflow': {
    title: 'UV 工作流',
    description: '面向 Blender 的生产级 UV 展开，包括接缝布局、UV 打包、纹素密度、UDIM、光照贴图 UV 与模块化 UV 布局。',
    points: ['接缝摆放规则', '纹素密度', '展开方法'],
  },
  'vector-style': {
    title: '矢量风格',
    description: '面向 Blender 的矢量干净美术，使用平涂色块、锐利剪影与界面图标般的图形清晰度。',
    points: ['平涂填充', '干净边缘', '标志性形状'],
  },
  'vegetation-artist': {
    title: '植被艺术家',
    description: '面向 Blender 的植被与枝叶制作，包括树木、植物、草片、树冠 LOD 与适合游戏的叶片图集。',
    points: ['路径选择', '游戏植物结构', '图集规则'],
  },
  'vehicle-artist': {
    title: '载具艺术家',
    description: '面向 Blender 的专用载具建模，覆盖汽车、卡车、飞机、舰船、机甲与交通资产，注重比例、面板走向与游戏 LOD。',
    points: ['设计原则', '灰模检查清单', '游戏资产拆分'],
  },
  'vfx-fx': {
    title: '视觉特效',
    description: '面向 Blender 的电影与游戏 VFX，包括烟雾、火焰、粒子、拖尾与几何节点特效设置。',
    points: ['路径选择', '特效类型', '体积域规则'],
  },
  'visual-console-eras': {
    title: '游戏主机视觉年代',
    description: '面向 Blender 的视觉年代美术，涵盖 PS1 到 PS5、街机、DOS、CRT、VHS 与胶片颗粒等表现线索。',
    points: ['匹配年代限制：面数、贴图过滤、光照模型与后期堆栈'],
  },
  'voxel-style': {
    title: '体素风格',
    description: '面向 Blender 的体素与《我的世界》邻近风格美术，强调方块网格建模、有限色板与区块友好资产。',
    points: ['核心原则', '建模技巧', '材质要点'],
  },

  // ── 歸藏设计（5）─────────────────────────────────────────────────────────
  'guizang-page-skill': {
    title: '歸藏网页排版',
    description: '把文档、文章或笔记排成精排单页 HTML，支持 PDF 与长图导出；适合排版、生成网页或做成页面等需求。',
    points: ['文档、文章与笔记单页排版', '两种视觉风格与两种模式', 'PDF 与长图导出'],
  },
  'guizang-ppt-skill': {
    title: '歸藏网页 PPT',
    description: '生成横向翻页的单文件网页 PPT，带 WebGL 背景、演讲者视图、观众屏同步、讲稿备注与杂志风、瑞士风模板。',
    points: ['电子杂志 × 电子墨水', '瑞士国际主义', '单 HTML 演示与演讲者视图'],
  },
  'guizang-social-card-skill': {
    title: '歸藏图文卡片',
    description: '生成歸藏风格的小红书图文、社交卡片、实况照片拼图、三宫格与四宫格以及公众号封面等图片组。',
    points: ['小红书图文与封面', '实况照片与拼图布局', '杂志感与瑞士风版式'],
  },
  'humanizer-zh': {
    title: '中文自然润色',
    description: '编辑中文文章、评论与文档，去除空话、重复与模板化表达，让文字自然同时保留事实、确定程度与作者声音。',
    points: ['编辑约束与优先级', '文体与作者声音', '自然化工作流程'],
  },
  'guizang-voice': {
    title: '个人语气档案',
    description: '从用户旧文与修改意见学习并保存个人写作语气，写文案、改稿、讲稿或卡片前读取，让输出更像本人。',
    points: ['从旧文样本建档', '在对话中持续学习', '套用个人口吻与节奏'],
  },

  // ── 角色绑定与修形（1）─────────────────────────────────────────────────
  'character-rig-craft': {
    title: '角色绑定、修形与动画',
    description: '面向 Blender、Maya 与 Unreal 的角色绑定、蒙皮权重、软组织修形与动画验收体系，强调先自查再动手，内置 728 条经验知识库、参考文档与四个检查脚本。',
    points: ['六条形体原则：形体优先、折痕、体积、肌肉走向、接触后变形与目视判断', '三项技术与验收：绑定蒙皮、关节修形、角色动画', '用 bl_scan / bl_check 取证、audit 记账并独立复审'],
  },

  // ── Qwen 人像姿势与 NSFW 出图（1）──────────────────────────────────────
  'qwen21-nsfw-pose': {
    title: 'Qwen 2.1 人像姿势与 NSFW 出图',
    description: '面向本地 ComfyUI + Qwen-Image 2.1 的人像与 NSFW 姿势出图流程，覆盖 LoRA、提示词配方、图生图换姿势、VNCCS 3D 姿势库、在线姿势参考与角色素材目录。',
    points: ['四条路线：文生图、编辑换姿、人偶迁移、VNCCS 精确姿势', '统一 CLI：qpose 查询姿势、参考库、生成与自检', '默认启用 NSFW LoRA，偏离配方需说明并记录参数'],
  },

  // ── DSH 系统与扩展（8）───────────────────────────────────────────────────
  'dsh-doc': {
    title: 'DSH 文档与插件开发',
    description: '查询 DeepSeek Harness 自身的事实与开发规范，包括功能、设置、插件、Agent 预设、工具、技能与升级流程。',
    points: ['优先查运行时检查与已安装文档', '构建插件先从工作区 bundle 开始', '只报告已验证的运行结果'],
  },
  'dsh-upgrade-plugin': {
    title: '插件升级修复',
    description: '当已安装的 DSH 插件在版本升级后无法加载时，查找原因、修复或重新启用，并核对与当前运行版本的兼容性。',
    points: ['读取升级与版本兼容文档', '区分安装、启用与激活失败', '重新组合后验证插件能力'],
  },
  'official-plugins': {
    title: '官方插件指引',
    description: '检查 DSH 内置可选插件与官方连接器，按用户需求提供启用或连接建议，不擅自更改插件状态。',
    points: ['只匹配目录中真实存在的插件', '未启用时提供 action-card 邀请', '已启用则直接说明入口与用法'],
  },
  'personalized-pages': {
    title: '个性化页面规划',
    description: '在适合用可复用页面或小工具承载持续交互的任务中，规划侧栏或标签页面并生成创建卡片，由后台 Creator 构建。',
    points: ['区分文件交付与持久页面', '选择左侧、右侧或会话页面', '通过 action-card 提交创建计划'],
  },
  'dsh-market-install-card': {
    title: '社区插件安装卡片',
    description: '在答案下方为推荐的 dsh-market 社区插件提供可点击的安装卡片，让用户自行确认安装。',
    points: ['匹配真实需求再推荐', '每轮最多一个安装卡片', '卡片由结构化 action-card 生成'],
  },
  'office': {
    title: 'Office 文档处理',
    description: '创建、读取、编辑与校验 Word、PowerPoint 和 Excel 文件，渲染 Office 文件与 PDF，并执行转换或重算。',
    points: ['先加载技能再启用文档工具', '支持 docx、pptx、xlsx 与 PDF', '输出前完成渲染或结构校验'],
  },
  'computer-use': {
    title: '桌面操作规范',
    description: '在调用任何电脑操作前必须完整阅读的使用准则，规定最小干扰、权限、应用窗口操作、失败处理与隐私保护。',
    points: ['优先用 API、CLI 与文件编辑', '按干扰等级使用桌面操作', '只观察和操作任务所需窗口'],
  },
  'diagnose-windows-sandbox-acl': {
    title: 'Windows 沙箱 ACL 诊断',
    description: '当 Windows 上遇到意外的 DSH 沙箱拒绝访问或无法列出工作区时，用内置命令检查并修复可证明的 ACL 问题。',
    points: ['检查路径及每一级父目录', '只修复有证据的 ACL 问题', '预期内的沙箱拒绝无需修复'],
  },
}

export const GROUP_OF = new Map()
export const SECTION_OF = new Map()
for (const group of GROUPS) {
  for (const section of group.sections) {
    for (const name of section.names) {
      if (GROUP_OF.has(name)) throw new Error(`Duplicate skill placement: ${name}`)
      GROUP_OF.set(name, group.id)
      SECTION_OF.set(name, section.id)
    }
  }
}
