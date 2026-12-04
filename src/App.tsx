import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { CharacterDossierDrawer } from './components/CharacterDossierDrawer';
import { CharacterIndex } from './components/CharacterIndex';
import { RelationshipGraph } from './components/RelationshipGraph';
import { WorldviewAtlas } from './components/WorldviewAtlas';
import { CHARACTERS, CULTIVATION_LADDER, QI_CLAN_PEAKS } from './data/jinghongData';

const CORE_SPOTLIGHT_IDS = ['qi-tinglan', 'su-zixi', 'qi-yuan', 'cen-yanxi'];

export default function App() {
  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const handleSelectCharacter = useCallback(
    (id: string) => {
      if (selectedCharId && selectedCharId !== id) {
        setHistory((prev) => [...prev, selectedCharId]);
      } else if (!selectedCharId) {
        setHistory([]);
      }
      setSelectedCharId(id);
    },
    [selectedCharId],
  );

  const handleCloseDrawer = useCallback(() => {
    setSelectedCharId(null);
    setHistory([]);
  }, []);

  const handleBackDrawer = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const nextHistory = prev.slice(0, -1);
      const previousId = prev[prev.length - 1];
      setSelectedCharId(previousId);
      return nextHistory;
    });
  }, []);

  const jumpToSearch = () => {
    const el = document.getElementById('character-index');
    el?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 280);
  };

  const spotlightChars = CORE_SPOTLIGHT_IDS.map((id) =>
    CHARACTERS.find((c) => c.id === id),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-900 flex flex-col">
      {/* Sticky Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-xl font-serif font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            惊鸿志
          </a>

          {/* Zone 2: 4 single-line text navigation links */}
          <nav
            aria-label="主导航"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
          >
            <a
              href="#worldview"
              className="hover:text-stone-900 hover:underline underline-offset-4 decoration-stone-400 transition-colors whitespace-nowrap shrink-0"
            >
              三界格局
            </a>
            <a
              href="#cultivation"
              className="hover:text-stone-900 hover:underline underline-offset-4 decoration-stone-400 transition-colors whitespace-nowrap shrink-0"
            >
              修为五峰
            </a>
            <a
              href="#relationships"
              className="hover:text-stone-900 hover:underline underline-offset-4 decoration-stone-400 transition-colors whitespace-nowrap shrink-0"
            >
              关系图谱
            </a>
            <a
              href="#character-index"
              className="hover:text-stone-900 hover:underline underline-offset-4 decoration-stone-400 transition-colors whitespace-nowrap shrink-0"
            >
              人物索引
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={jumpToSearch}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-stone-900 text-[#FBF9F5] rounded-md hover:bg-[#9A3412] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>检索人物</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-6 py-12 md:py-16 space-y-20">
        {/* Hero Broadsheet */}
        <section aria-labelledby="hero-title">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-mono tracking-widest text-stone-500">
                  世界观档案汇编 · 仙妖魔三界考略
                </p>
                <h1
                  id="hero-title"
                  className="mt-3 text-4xl sm:text-5xl font-serif font-semibold text-stone-900 leading-[1.18] text-balance"
                >
                  《惊鸿》世界观总览与全人物索引
                </h1>
                <p className="mt-5 text-base text-stone-700 leading-relaxed max-w-2xl">
                  基于《惊鸿人物》与《世界观图谱》两份原档完整整理：清晰呈现仙界、魔界、妖界三足鼎立格局，仙族修为八境与祁氏五峰建制，并提供全员关系星图与多维人物检索。
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-200">
                <p className="text-xs text-stone-500 mb-3">核心人物快速直达</p>
                <div className="flex flex-wrap items-center gap-3">
                  {spotlightChars.map((char) => (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => handleSelectCharacter(char.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-[#F7F4EE] border border-stone-300 rounded-md text-stone-900 hover:border-[#9A3412] hover:text-[#9A3412] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{char.name}</span>
                      <span className="text-xs text-stone-500">· {char.residence ?? char.faction}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Architectural Focal Plate */}
            <div className="lg:col-span-5 bg-[#F7F4EE] border border-stone-200 rounded-lg p-6 flex flex-col justify-between">
              <div className="flex items-baseline justify-between pb-3 border-b border-stone-200">
                <span className="text-xs font-mono tracking-wider text-stone-500">
                  三界鼎立结构示意图
                </span>
                <span className="text-xs font-serif text-stone-600">
                  仙 · 魔 · 妖
                </span>
              </div>

              <div className="my-5 flex items-center justify-center">
                <svg
                  viewBox="0 0 360 220"
                  className="w-full max-w-[360px] h-auto"
                  role="img"
                  aria-label="仙界妖界魔界三足鼎立结构图"
                >
                  {/* Triangle connecting the three realms */}
                  <polygon
                    points="180,36 62,178 298,178"
                    fill="none"
                    stroke="#D6CEBE"
                    strokeWidth="1.25"
                    strokeDasharray="4 3"
                  />
                  <circle
                    cx="180"
                    cy="128"
                    r="38"
                    fill="#FBF9F5"
                    stroke="#A8A092"
                    strokeWidth="1"
                  />
                  <text
                    x="180"
                    y="124"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fontFamily="'Noto Serif SC', serif"
                    fill="#1C1917"
                  >
                    惊鸿世界
                  </text>
                  <text
                    x="180"
                    y="142"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#57534E"
                  >
                    三足鼎立
                  </text>

                  {/* Top Node: Immortal Realm */}
                  <g transform="translate(180, 36)">
                    <rect
                      x="-58"
                      y="-20"
                      width="116"
                      height="40"
                      rx="6"
                      fill="#FBF9F5"
                      stroke="#1E3A8A"
                      strokeWidth="1.5"
                    />
                    <text
                      y="-3"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="'Noto Serif SC', serif"
                      fill="#1E3A8A"
                    >
                      仙界 · 仙盟
                    </text>
                    <text
                      y="12"
                      textAnchor="middle"
                      fontSize="9"
                      fill="#57534E"
                    >
                      宗门世家合议 · 礼法名分
                    </text>
                  </g>

                  {/* Bottom Left Node: Demon Realm */}
                  <g transform="translate(68, 178)">
                    <rect
                      x="-58"
                      y="-20"
                      width="116"
                      height="40"
                      rx="6"
                      fill="#FBF9F5"
                      stroke="#9A3412"
                      strokeWidth="1.5"
                    />
                    <text
                      y="-3"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="'Noto Serif SC', serif"
                      fill="#9A3412"
                    >
                      魔界 · 魔君
                    </text>
                    <text
                      y="12"
                      textAnchor="middle"
                      fontSize="9"
                      fill="#57534E"
                    >
                      魔气心念 · 实力契约
                    </text>
                  </g>

                  {/* Bottom Right Node: Yao Realm */}
                  <g transform="translate(292, 178)">
                    <rect
                      x="-58"
                      y="-20"
                      width="116"
                      height="40"
                      rx="6"
                      fill="#FBF9F5"
                      stroke="#14532D"
                      strokeWidth="1.5"
                    />
                    <text
                      y="-3"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="'Noto Serif SC', serif"
                      fill="#14532D"
                    >
                      妖界 · 妖王
                    </text>
                    <text
                      y="12"
                      textAnchor="middle"
                      fontSize="9"
                      fill="#57534E"
                    >
                      血脉化形 · 强者为尊
                    </text>
                  </g>
                </svg>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed pt-3 border-t border-stone-200">
                仙界以祁氏五峰与浮岚谷、九耀台等宗门机构为骨，并与魔界旧脉、妖族领地及无相阁、慕容家形成跨界羁绊。
              </p>
            </div>
          </div>

          {/* 4-Column Archival Summary Strip (full-width below hero split) */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 border border-stone-200 rounded-lg bg-[#F7F4EE] divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
            <div className="p-5">
              <div className="text-xs text-stone-500">天地格局</div>
              <div className="mt-1 text-2xl font-serif font-semibold text-stone-900 tabular-nums">
                3 界鼎立
              </div>
              <div className="mt-1 text-xs text-stone-600">仙界 · 妖界 · 魔界</div>
            </div>
            <div className="p-5">
              <div className="text-xs text-stone-500">仙族修为阶梯</div>
              <div className="mt-1 text-2xl font-serif font-semibold text-stone-900 tabular-nums">
                {CULTIVATION_LADDER.length} 重境界
              </div>
              <div className="mt-1 text-xs text-stone-600">引气入道至归元巅峰</div>
            </div>
            <div className="p-5">
              <div className="text-xs text-stone-500">祁氏宗门建制</div>
              <div className="mt-1 text-2xl font-serif font-semibold text-stone-900 tabular-nums">
                {QI_CLAN_PEAKS.length} 大主峰
              </div>
              <div className="mt-1 text-xs text-stone-600">归元 · 灵枢 · 斩云 · 天机 · 青简</div>
            </div>
            <div className="p-5">
              <div className="text-xs text-stone-500">完整收录人物</div>
              <div className="mt-1 text-2xl font-serif font-semibold text-stone-900 tabular-nums">
                {CHARACTERS.length} 位人物
              </div>
              <div className="mt-1 text-xs text-stone-600">支持按界域、势力与关键词检索</div>
            </div>
          </div>
        </section>

        {/* Worldview & Cultivation Atlas */}
        <WorldviewAtlas onSelectCharacter={handleSelectCharacter} />

        {/* Interactive Relationship Map */}
        <RelationshipGraph onSelectCharacter={handleSelectCharacter} />

        {/* Full Character Index */}
        <CharacterIndex
          searchInputRef={searchInputRef}
          onSelectCharacter={handleSelectCharacter}
        />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-stone-200 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            <span className="font-serif font-medium text-stone-800">惊鸿志</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>基于《惊鸿人物》与《世界观图谱》设定原档整理呈现</span>
          </div>
          <a
            href="#top"
            className="text-stone-700 hover:text-[#9A3412] underline underline-offset-4 decoration-stone-300"
          >
            返回顶部
          </a>
        </div>
      </footer>

      {/* Museum Accession Dossier Drawer */}
      <CharacterDossierDrawer
        characterId={selectedCharId}
        history={history}
        onClose={handleCloseDrawer}
        onSelectCharacter={handleSelectCharacter}
        onBack={handleBackDrawer}
      />
    </div>
  );
}
