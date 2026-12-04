import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import { CHARACTERS, type RealmCategory } from '../data/jinghongData';

interface CharacterDossierDrawerProps {
  characterId: string | null;
  history: string[];
  onClose: () => void;
  onSelectCharacter: (id: string) => void;
  onBack: () => void;
}

const REALM_TEXT_COLOR: Record<RealmCategory, string> = {
  仙界: 'text-[#1E3A8A]',
  魔界: 'text-[#9A3412]',
  妖界: 'text-[#14532D]',
  '跨界 / 隐世': 'text-[#78350F]',
};

export function CharacterDossierDrawer({
  characterId,
  history,
  onClose,
  onSelectCharacter,
  onBack,
}: CharacterDossierDrawerProps) {
  const character = characterId
    ? CHARACTERS.find((c) => c.id === characterId) ?? null
    : null;

  useEffect(() => {
    if (!character) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [character, onClose]);

  if (!character) return null;

  const previousChar =
    history.length > 0
      ? CHARACTERS.find((c) => c.id === history[history.length - 1])
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/35 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FBF9F5] border-l border-stone-200 h-full overflow-y-auto shadow-xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Sticky Drawer Top Controls */}
          <div className="sticky top-0 z-10 bg-[#FBF9F5]/95 backdrop-blur-sm px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {previousChar ? (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 hover:text-[#9A3412] cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>返回：{previousChar.name}</span>
                </button>
              ) : (
                <span className="font-mono text-xs tabular-nums text-stone-500">
                  人物档案卷宗 · {character.code}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="关闭档案"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:text-stone-900 border border-stone-200 rounded-md hover:border-stone-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>关闭</span>
            </button>
          </div>

          {/* Dossier Body */}
          <div className="p-6 sm:p-8 space-y-8">
            <header className="pb-6 border-b border-stone-200">
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span className={`font-medium ${REALM_TEXT_COLOR[character.realm]}`}>
                  {character.realm}
                </span>
                <span aria-hidden="true">·</span>
                <span>{character.faction}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{character.code}</span>
              </div>

              <h2
                id="dossier-title"
                className="mt-2 text-3xl sm:text-4xl font-serif font-semibold text-stone-900"
              >
                {character.name}
              </h2>
              <p className="mt-2 text-base text-stone-700">{character.role}</p>
            </header>

            {/* Optional Pull Quote */}
            {character.quote && (
              <blockquote className="py-4 border-y border-stone-200 text-center">
                <p className="text-xl font-serif italic text-stone-800">
                  {character.quote}
                </p>
              </blockquote>
            )}

            {/* Museum Accession Metadata Grid */}
            <dl className="divide-y divide-stone-200 border-y border-stone-200 text-sm">
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">所属界域</dt>
                <dd className="col-span-2 font-medium text-stone-900">
                  {character.realm} · {character.faction}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">年龄考据</dt>
                <dd className="col-span-2 font-mono tabular-nums text-stone-900">
                  {character.age ? `${character.age} 岁` : '原档未详载'}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">居所 / 所在</dt>
                <dd className="col-span-2 text-stone-900">
                  {character.residence ?? '原档未单列居所'}
                </dd>
              </div>
              {character.items && character.items.length > 0 && (
                <div className="py-3 grid grid-cols-3 gap-4">
                  <dt className="text-stone-500">佩器 / 坐骑</dt>
                  <dd className="col-span-2 text-stone-900">
                    {character.items.join(' · ')}
                  </dd>
                </div>
              )}
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-stone-500">性格与特质</dt>
                <dd className="col-span-2 text-stone-900">
                  {character.traits.join(' · ')}
                </dd>
              </div>
            </dl>

            {/* Lore Notes */}
            <div>
              <h3 className="text-xs font-medium tracking-wider text-stone-500 mb-3">
                生平设定与原文考略
              </h3>
              <ul className="space-y-3 text-sm text-stone-800 leading-relaxed">
                {character.loreNotes.map((note, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-mono text-xs tabular-nums text-stone-400 pt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Relations Index */}
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <h3 className="text-xs font-medium tracking-wider text-stone-500">
                  关联人物索引（点击跳转查阅）
                </h3>
                <span className="font-mono text-xs tabular-nums text-stone-400">
                  {character.relations.length} 条
                </span>
              </div>

              {character.relations.length > 0 ? (
                <div className="border-t border-stone-200 divide-y divide-stone-200">
                  {character.relations.map((rel, index) => (
                    <div
                      key={`${rel.targetName}-${index}`}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-xs font-medium text-[#9A3412] shrink-0">
                            {rel.label}
                          </span>
                          <span className="text-sm font-serif font-semibold text-stone-900">
                            {rel.targetName}
                          </span>
                        </div>
                        {rel.note && (
                          <p className="mt-1 text-xs text-stone-600">{rel.note}</p>
                        )}
                      </div>

                      {rel.targetId ? (
                        <button
                          type="button"
                          onClick={() => onSelectCharacter(rel.targetId!)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-stone-300 rounded hover:border-stone-900 hover:bg-stone-900 hover:text-[#FBF9F5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>查阅</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      ) : (
                        <span className="text-xs text-stone-400 shrink-0">
                          无独立条目
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-stone-500 py-3 border-t border-stone-200">
                  该角色于原档中未标注具体关联人物。
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer of Drawer */}
        <div className="px-6 py-4 border-t border-stone-200 bg-[#F7F4EE] text-xs text-stone-500 flex items-center justify-between">
          <span>资料来源：《惊鸿人物》与《世界观图谱》原档</span>
          <span>按 ESC 键关闭</span>
        </div>
      </div>
    </div>
  );
}
