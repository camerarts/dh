
import { ToolCategory, NewsItem } from './types';

// Initial Data for Tool Categories (Acts as the source for Sidebar Navigation too)
// Icons are now referenced by string names to be mapped in ToolGrid.tsx
export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'video-creation',
    title: '影视媒体',
    subtitle: '视频创作',
    tools: [
      {
        id: 'free-ai-images',
        title: 'AI 免费绘图',
        description: '高质量免费 AI 图片生成',
        iconName: 'image',
        color: 'text-blue-500'
      },
      {
        id: 'youtube-audio',
        title: 'Youtube 音频',
        description: 'Youtube 音频 MP3 下载器',
        iconName: 'download',
        color: 'text-purple-500'
      },
      {
        id: 'no-copyright-footage',
        title: '无版权素材',
        description: '高清无版权视频素材下载',
        iconName: 'film',
        color: 'text-indigo-500'
      },
      {
        id: 'mp3-cutter',
        title: 'MP3 剪辑',
        description: '在线音频剪辑工具',
        iconName: 'scissors',
        color: 'text-pink-500'
      },
      {
        id: 'video-assets',
        title: '视频素材',
        description: '高清视频素材下载站',
        iconName: 'fileVideo',
        color: 'text-orange-500'
      },
      {
        id: 'watermark-remover',
        title: '去水印',
        description: 'AI 智能去除视频水印',
        iconName: 'eraser',
        color: 'text-cyan-500'
      }
    ]
  },
  {
    id: 'development',
    title: '开发工具',
    subtitle: '编程辅助',
    tools: [
      {
        id: 'json-formatter',
        title: 'JSON 格式化',
        description: 'JSON 校验与格式化工具',
        iconName: 'code2',
        color: 'text-green-600'
      },
      {
        id: 'mobile-tester',
        title: '移动端测试',
        description: '多设备响应式网页测试',
        iconName: 'smartphone',
        color: 'text-gray-600'
      },
      {
        id: 'regex-tool',
        title: '正则测试',
        description: '在线正则表达式测试',
        iconName: 'terminal',
        color: 'text-yellow-600'
      }
    ]
  },
  {
    id: 'design',
    title: '设计资源',
    subtitle: 'UI/UX',
    tools: [
      {
        id: 'color-hunt',
        title: '配色灵感',
        description: '设计师配色方案推荐',
        iconName: 'palette',
        color: 'text-pink-500'
      },
      {
        id: 'icon-store',
        title: '图标库',
        description: '免费矢量图标下载',
        iconName: 'penTool',
        color: 'text-purple-500'
      }
    ]
  },
  {
    id: 'operations',
    title: '系统运维',
    subtitle: '服务器管理',
    tools: [
      {
        id: 'system-monitor',
        title: '系统监控',
        description: '服务器状态检查',
        iconName: 'server',
        color: 'text-red-500'
      },
      {
        id: 'ip-check',
        title: 'IP 查询',
        description: 'IP 地址归属地查询',
        iconName: 'globe',
        color: 'text-blue-600'
      }
    ]
  },
  {
    id: 'office',
    title: '办公文档',
    subtitle: '效率工具',
    tools: [
      {
        id: 'pdf-converter',
        title: 'PDF 转换',
        description: 'PDF 转 Word/Excel',
        iconName: 'fileText',
        color: 'text-red-600'
      },
      {
        id: 'temp-mail',
        title: '临时邮箱',
        description: '十分钟临时邮箱服务',
        iconName: 'mail',
        color: 'text-teal-500'
      },
      {
        id: 'translate',
        title: '谷歌翻译',
        description: '即时文本和网页翻译',
        iconName: 'globe',
        color: 'text-blue-600'
      }
    ]
  }
];

export const NEWS_TABS = ['热点', '科技', '娱乐', '社会', '财经'];

export const MOCK_NEWS: NewsItem[] = [
  { id: 1, title: 'OpenAI 发布 GPT-5 预览版：推理能力大幅提升', hotness: '520w' },
  { id: 2, title: 'SpaceX 星舰第四次试飞圆满成功', hotness: '485w' },
  { id: 3, title: '2025年全球经济展望：复苏与挑战并存', hotness: '410w' },
  { id: 4, title: '苹果 Vision Pro 2 曝光：更轻更便宜', hotness: '360w' },
  { id: 5, title: '国内新能源汽车销量再创新高', hotness: '320w' },
  { id: 6, title: '量子计算领域取得重大突破', hotness: '290w' },
];
