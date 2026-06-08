import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  BrainCircuit,
  Brush,
  Clapperboard,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import BorderGlow from './BorderGlow';
import { initPortfolioAnimations } from './animations';
import './styles.css';

const stats = [
  { value: '13+', label: 'TVC / 短剧参与制作' },
  { value: '400%', label: '活动订单环比增长' },
  { value: '1.2万+', label: '论坛累计访问量' },
  { value: '3000+', label: '活动参与与反馈' },
];

const projects = [
  {
    year: '2026',
    title: '商业短片与 AIGC 视觉制作',
    type: 'Video / AIGC / Editing',
    desc: '参与 Tiktok、YouTube Shorts 及商业广告内容生产，负责创意概念、分镜、剪辑与 AI 视觉素材生成。',
    image: 'url("/assets/project-aigc-studio.jpg")',
  },
  {
    year: '2025',
    title: '美团校园运营与节庆活动',
    type: 'Brand / Campaign / Operation',
    desc: '策划外卖节、美食补贴等活动，协同 30 人配送团队完成校园拉新与转化增长。',
    image: 'url("/assets/project-campus-food.jpg")',
  },
  {
    year: '2024',
    title: '数字化展示平台与论坛视觉',
    type: 'Visual System / UI / Content',
    desc: '参与科技与文化展示平台建设，完成页面视觉、活动传播与图文内容设计。',
    image: 'url("/assets/project-digital-exhibit.jpg")',
  },
  {
    year: '2024',
    title: '产品海报与校园生活用品系列',
    type: 'Poster / Product / Layout',
    desc: '完成生活用品系列产品图、初稿与视觉调研，推动核心产品进入量产阶段。',
    image: 'url("/assets/project-product-poster.jpg")',
  },
];

const strengths = [
  {
    icon: BrainCircuit,
    title: 'AIGC 复合创作',
    text: '熟悉 Midjourney、Runway、Seedance、GPTImage、Suno 等工具，能把创意、图像、视频与声音整合到完整内容链路。',
  },
  {
    icon: Clapperboard,
    title: '视频与广告制作',
    text: '具备短剧、商业广告、校园活动视频经验，覆盖脚本、分镜、镜头概念、剪辑和后期交付。',
  },
  {
    icon: Brush,
    title: '品牌与视觉设计',
    text: '可独立完成海报、KV、活动视觉、产品图和版式设计，保持风格统一与信息清晰。',
  },
  {
    icon: Layers3,
    title: '跨团队执行',
    text: '有项目管理、社群运营、数据复盘与活动策划经验，能在创意和落地之间稳定推进。',
  },
];

const experiences = [
  '南京瑞雨山科技有限公司 | 联合创始人 / 编导',
  '南京智影文化传媒有限公司 | OPC 内容创作者',
  '南京投客科技有限公司 | 美团校园运营负责人',
  '江苏普美建设工程有限公司 | 实习设计师',
  '文创屋 | 签约设计师',
];

function GlowCard({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <BorderGlow
      className={`glow-wrap ${className}`}
      glowColor="4 100 60"
      colors={['#ff3b2f', '#ff8a7f', '#fff2f0']}
      borderRadius={8}
      backgroundColor="rgba(255, 255, 255, .045)"
      {...props}
    >
      <Component>{children}</Component>
    </BorderGlow>
  );
}

function App() {
  React.useEffect(() => {
    initPortfolioAnimations();
  }, []);

  return (
    <>
      <div className="opening-curtain" aria-hidden="true">
        <div className="opening-panel opening-panel-left" />
        <div className="opening-panel opening-panel-right" />
        <div className="opening-mark">LI HAO / PORTFOLIO</div>
      </div>

      <main>
        <section className="hero" id="home">
          <video className="hero-video" src="/assets/hero-bg.mp4" autoPlay muted loop playsInline />
          <div className="hero-shade" />
          <nav className="nav">
            <a className="brand" href="#home">LI HAO</a>
            <div className="nav-links">
              <a href="#profile">经历</a>
              <a href="#work">项目</a>
              <a href="#strength">优势</a>
              <a href="#contact">联系</a>
            </div>
            <a className="contact-pill" href="mailto:2718974649@qq.com">
              <Mail size={17} />
              联系我
            </a>
          </nav>

          <div className="hero-content shell">
            <div className="hero-left">
              <div className="eyebrow"><Sparkles size={16} /> AI Visual / Brand / Motion</div>
              <h1 className="hero-title"><span>释放视觉</span><span>内容的</span><span>品牌势能</span></h1>
              <p>
                以 AIGC 视频、创意编导与品牌视觉为核心，把概念、画面、叙事和交付整合成可被感知的商业表达。
              </p>
              <div className="hero-actions">
                <a href="#work" className="primary-btn">查看作品 <ArrowUpRight size={18} /></a>
                <a href="#profile" className="ghost-btn">了解经历</a>
              </div>
            </div>

            <div className="hero-right">
              <span>Creative</span>
              <span>Branding</span>
              <span>Studio</span>
              <p>Visual Designer / AI Designer / Brand Designer</p>
            </div>

            <div className="hero-metrics">
              <GlowCard className="metric-card metric-solid" animated>
                <strong>13+</strong>
                <span>TVC 与短剧制作</span>
              </GlowCard>
              <GlowCard className="metric-card">
                <strong>597+</strong>
                <span>AIGC 镜头实验</span>
              </GlowCard>
              <GlowCard className="metric-card metric-wide">
                <b>Your Partner in Visual Growth.</b>
                <small>品牌视觉 / AIGC 影像 / 创意内容生产</small>
              </GlowCard>
            </div>
            <div className="hero-marquee">BRANDING</div>
          </div>
        </section>

        <section className="profile shell" id="profile">
          <div className="section-giant">PROFILE</div>
          <div className="profile-copy">
            <span className="section-kicker">Profile</span>
            <h2>李浩，正在把 AIGC 变成可交付的视觉生产力。</h2>
            <p>
              求职方向为 AIGC 视频制作 / 编导 / 创意策划 / 短剧与广告制作。具备环境设计与 AIGC 内容制作复合背景，参与文旅 TVC、商业广告、短剧、动画短片及校园运营项目，能够把创意概念、视觉生产与项目交付结合起来。
            </p>
            <div className="contact-grid">
              <GlowCard as="span"><Phone size={16} /> 15189787359</GlowCard>
              <GlowCard as="span"><Mail size={16} /> 2718974649@qq.com</GlowCard>
              <GlowCard as="span"><MapPin size={16} /> 南京 / 东南大学成贤学院</GlowCard>
            </div>
            <div className="timeline">
              {experiences.map((item) => (
                <GlowCard key={item}>{item}</GlowCard>
              ))}
            </div>
            <div className="stats">
              {stats.map((item) => (
                <GlowCard className="stat" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </GlowCard>
              ))}
            </div>
          </div>
        </section>

        <section className="work shell" id="work">
          <div className="section-giant">SELECTED WORK</div>
          <div className="section-head">
            <span className="section-kicker">Selected Work</span>
            <h2>精选项目</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <BorderGlow
                className="project-card"
                key={project.title}
                glowRadius={42}
                glowColor="4 100 60"
                colors={['#ff3b2f', '#ff8a7f', '#fff2f0']}
                borderRadius={8}
                backgroundColor="rgba(255, 255, 255, .045)"
              >
                <article>
                  <div className="project-image" style={{ background: project.image }}>
                    <span>{project.year}</span>
                  </div>
                  <div className="project-info">
                    <span>{project.type}</span>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                  </div>
                </article>
              </BorderGlow>
            ))}
          </div>
        </section>

        <section className="strength shell" id="strength">
          <div className="section-giant">CAPABILITIES</div>
          <div className="section-head">
            <span className="section-kicker">Capabilities</span>
            <h2>个人优势</h2>
          </div>
          <div className="strength-grid">
            {strengths.map(({ icon: Icon, title, text }) => (
              <BorderGlow
                className="strength-card"
                key={title}
                glowColor="4 100 60"
                colors={['#ff3b2f', '#ff8a7f', '#fff2f0']}
                borderRadius={8}
                backgroundColor="rgba(255, 255, 255, .045)"
              >
                <article>
                  <Icon size={26} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </BorderGlow>
            ))}
          </div>
        </section>

        <section className="closing" id="contact">
          <div className="closing-inner shell">
            <div className="section-giant">CONTACT</div>
            <span className="section-kicker">Contact</span>
            <h2>让视觉更快抵达概念，也更稳地抵达交付。</h2>
            <div className="closing-actions">
              <a className="primary-btn" href="mailto:2718974649@qq.com">2718974649@qq.com <ArrowUpRight size={18} /></a>
              <a className="ghost-btn" href="tel:15189787359">15189787359</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
