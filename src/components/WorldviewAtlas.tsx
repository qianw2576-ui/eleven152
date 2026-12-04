import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CHARACTERS,
  CULTIVATION_LADDER,
  QI_CLAN_PEAKS,
  WORLD_ORGANIZATIONS,
  WORLD_OVERVIEW,
} from '../data/jinghongData';

interface WorldviewAtlasProps {
  onSelectCharacter: (id: string) => void;
}

export function WorldviewAtlas({ onSelectCharacter }: WorldviewAtlasProps) {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(7);
  const activeStage = CULTIVATION_LADDER[activeStageIndex];

  const getCharacterName = (id: string) =>
    CHARACTERS.find((c) => c.id === id)?.name ?? id;

  return (
    <div className="space-y-20">
      {/* Section 01: Three Realms */}
      <section id="worldview" className="scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200">
          <div>
            <p className="text-xs font-mono tracking-widest text-stone-500">
              01. 天地格局 · 三界鼎立
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-serif font-semibold text-stone-900">
              世界分仙界、妖界、魔界，三足鼎立
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md leading-relaxed">
            三界各有权力中枢、修行根本与社会风气，既彼此分庭抗礼，又因血脉、师承与旧事交织牵连。
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {WORLD_OVERVIEW.realms.map((realm, idx) => (
            <article
              key={realm.id}
              className="bg-[#F7F4EE] border border-stone-200 rounded-lg p-6 flex flex-col justify-between transition-colors hover:border-stone-400"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-stone-200/80">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-stone-500">
                      0{idx + 1}
                    </span>
                    <h3 className="text-2xl font-serif font-semibold text-stone-900">
                      {realm.name}
                    </h3>
                  </div>
                  <span
                    className="text-xs font-medium tracking-wide"
                    style={{ color: realm.accentHex }}
                  >
                    {realm.subtitle}
                  </span>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-stone-500 tracking-wider">权力中枢</dt>
                    <dd className="mt-1 text-stone-900 font-medium leading-relaxed">
                      {realm.powerCenter}
                    </dd>
                  </div>
                  <div className="pt-3 border-t border-stone-200/70">
                    <dt className="text-xs text-stone-500 tracking-wider">修行根本</dt>
                    <dd className="mt-1 text-stone-800 leading-relaxed">
                      {realm.cultivationWay}
                    </dd>
                  </div>
                  <div className="pt-3 border-t border-stone-200/70">
                    <dt className="text-xs text-stone-500 tracking-wider">界域风气</dt>
                    <dd className="mt-1 text-stone-800 leading-relaxed">
                      {realm.ethos}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200">
                <p className="text-xs text-stone-500 mb-2">
                  关联势力 · {realm.featuredFactions.join(' / ')}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="text-xs text-stone-500">代表人物：</span>
                  {realm.featuredCharacterIds.map((charId) => (
                    <button
                      key={charId}
                      type="button"
                      onClick={() => onSelectCharacter(charId)}
                      className="inline-flex items-center gap-0.5 text-sm font-medium text-stone-800 hover:text-[#9A3412] underline decoration-stone-300 underline-offset-4 hover:decoration-[#9A3412] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{getCharacterName(charId)}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 02: Cultivation Ladder & Qi Clan Five Peaks & Organizations */}
      <section id="cultivation" className="scroll-mt-24 space-y-14">
        {/* Cultivation Ladder */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200">
            <div>
              <p className="text-xs font-mono tracking-widest text-stone-500">
                02. 仙族修为等级 · 祁氏宗门与世间势力
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-serif font-semibold text-stone-900">
                修道八境与祁氏五峰建制
              </h2>
            </div>
            <p className="text-sm text-stone-600">
              点击下方任意境界可查阅对应阶段释义
            </p>
          </div>

          <div className="mt-8 bg-[#F7F4EE] border border-stone-200 rounded-lg p-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {CULTIVATION_LADDER.map((stage, index) => {
                const isSelected = index === activeStageIndex;
                return (
                  <button
                    key={stage.order}
                    type="button"
                    onClick={() => setActiveStageIndex(index)}
                    className={`group text-left px-3.5 py-3 rounded-md border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-stone-900 text-stone-50 border-stone-900'
                        : 'bg-[#FBF9F5] text-stone-800 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <div
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'text-stone-300' : 'text-stone-500'
                      }`}
                    >
                      第 {stage.order} 境
                    </div>
                    <div className="mt-1 text-lg font-serif font-semibold tracking-wide whitespace-nowrap">
                      {stage.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs tabular-nums text-[#9A3412] font-medium">
                  境界 {activeStage.order} / 08
                </span>
                <span className="text-lg font-serif font-semibold text-stone-900">
                  {activeStage.name}
                </span>
              </div>
              <p className="text-sm text-stone-700">{activeStage.summary}</p>
            </div>
          </div>
        </div>

        {/* Qi Clan Five Peaks */}
        <div>
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h3 className="text-xl font-serif font-semibold text-stone-900">
              祁氏下属五个峰
            </h3>
            <span className="text-xs text-stone-500 font-mono tabular-nums">
              共 5 峰 · 各司其职
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {QI_CLAN_PEAKS.map((peak, index) => (
              <div
                key={peak.id}
                className="bg-[#F7F4EE] border border-stone-200 rounded-lg p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-stone-200">
                    <h4 className="text-lg font-serif font-semibold text-stone-900">
                      {peak.name}
                    </h4>
                    <span className="font-mono text-xs tabular-nums text-stone-400">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-stone-700 leading-relaxed">
                    {peak.duty}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-stone-200/80">
                  {peak.knownMembers.length > 0 ? (
                    <ul className="space-y-1.5">
                      {peak.knownMembers.map((member) => (
                        <li key={member.id} className="flex items-center justify-between gap-2 text-xs">
                          <button
                            type="button"
                            onClick={() => onSelectCharacter(member.id)}
                            className="font-medium text-stone-900 hover:text-[#9A3412] underline decoration-stone-300 underline-offset-4 cursor-pointer whitespace-nowrap"
                          >
                            {member.name}
                          </button>
                          <span className="text-stone-500 truncate">{member.title}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-stone-400">文档暂未列明具体在任人物</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Major Organizations & Places */}
        <div>
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h3 className="text-xl font-serif font-semibold text-stone-900">
              三界势力与重要地点名录
            </h3>
            <span className="text-xs text-stone-500 font-mono tabular-nums">
              共 {WORLD_ORGANIZATIONS.length} 处收录
            </span>
          </div>

          <div className="border-t border-stone-200 divide-y divide-stone-200">
            {WORLD_ORGANIZATIONS.map((org) => (
              <div
                key={org.id}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <div className="md:col-span-3 flex items-baseline gap-2.5">
                  <span className="text-base font-serif font-semibold text-stone-900">
                    {org.name}
                  </span>
                  <span className="text-xs text-stone-500">
                    {org.realm} · {org.nature}
                  </span>
                </div>
                <p className="md:col-span-6 text-sm text-stone-700 leading-relaxed">
                  {org.description}
                </p>
                <div className="md:col-span-3 flex flex-wrap md:justify-end gap-x-3 gap-y-1">
                  {org.members.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onSelectCharacter(m.id)}
                      className="text-xs font-medium text-stone-800 hover:text-[#9A3412] underline decoration-stone-300 underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      {m.name}（{m.title}）
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
