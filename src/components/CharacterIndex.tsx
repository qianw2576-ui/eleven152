import { useMemo, useState, type RefObject } from 'react';
import { ArrowDownUp, ArrowUpRight, LayoutGrid, List, Search, X } from 'lucide-react';
import {
  CHARACTERS,
  type CharacterProfile,
  type FactionGroup,
  type RealmCategory,
} from '../data/jinghongData';

interface CharacterIndexProps {
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSelectCharacter: (id: string) => void;
}

type RealmFilter = '全部' | RealmCategory;
type FactionFilter = '全部势力' | FactionGroup;
type ViewMode = 'cards' | 'table';
type SortKey = 'code' | 'name' | 'realm' | 'faction';

const REALM_FILTERS: RealmFilter[] = ['全部', '仙界', '魔界', '妖界', '跨界 / 隐世'];
const FACTION_FILTERS: FactionFilter[] = [
  '全部势力',
  '祁氏本家',
  '祁氏五峰',
  '仙盟 · 浮岚谷',
  '子溪谷 · 魔脉',
  '九耀台 · 玄甲司',
  '无相阁',
  '慕容家',
  '特殊 · 散记',
];

const REALM_ACCENT_TEXT: Record<RealmCategory, string> = {
  仙界: 'text-[#1E3A8A]',
  魔界: 'text-[#9A3412]',
  妖界: 'text-[#14532D]',
  '跨界 / 隐世': 'text-[#78350F]',
};

export function CharacterIndex({
  searchInputRef,
  onSelectCharacter,
}: CharacterIndexProps) {
  const [query, setQuery] = useState('');
  const [realmFilter, setRealmFilter] = useState<RealmFilter>('全部');
  const [factionFilter, setFactionFilter] = useState<FactionFilter>('全部势力');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [sortKey, setSortKey] = useState<SortKey>('code');
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const realmCounts = useMemo(() => {
    const counts: Record<RealmFilter, number> = {
      全部: CHARACTERS.length,
      仙界: 0,
      魔界: 0,
      妖界: 0,
      '跨界 / 隐世': 0,
    };
    CHARACTERS.forEach((c) => {
      counts[c.realm] += 1;
    });
    return counts;
  }, []);

  const filteredCharacters = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matches = CHARACTERS.filter((char) => {
      if (realmFilter !== '全部' && char.realm !== realmFilter) return false;
      if (factionFilter !== '全部势力' && char.faction !== factionFilter) return false;
      if (!normalized) return true;

      const searchable = [
        char.code,
        char.name,
        char.realm,
        char.faction,
        char.age ?? '',
        char.residence ?? '',
        char.role,
        ...(char.items ?? []),
        ...char.traits,
        ...char.loreNotes,
        ...char.keywords,
        ...char.relations.map((r) => `${r.targetName} ${r.label} ${r.note ?? ''}`),
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(normalized);
    });

    return [...matches].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      const cmp = valA.localeCompare(valB, 'zh-CN');
      return sortAsc ? cmp : -cmp;
    });
  }, [query, realmFilter, factionFilter, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const resetAllFilters = () => {
    setQuery('');
    setRealmFilter('全部');
    setFactionFilter('全部势力');
  };

  return (
    <section id="character-index" className="scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="text-xs font-mono tracking-widest text-stone-500">
            04. 人物名录 · 多维检索
          </p>
          <h2 className="mt-2 text-2xl md:text-3xl font-serif font-semibold text-stone-900">
            《惊鸿》全人物索引
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono tabular-nums text-stone-600">
            当前收录 {filteredCharacters.length} / {CHARACTERS.length} 位人物
          </span>
          <div className="flex items-center gap-1 p-1 bg-[#EBE6DF] rounded-md">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'cards'
                  ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>档案卡片</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'table'
                  ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <List className="w-3.5 h-3.5" aria-hidden="true" />
              <span>索引总表</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search & Multi-Axis Filters */}
      <div className="mt-6 bg-[#F7F4EE] border border-stone-200 rounded-lg p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="检索姓名、居所、佩器坐骑、势力或设定词（如：逐月、九耀台、黑豹、蚀月寒毒）"
              aria-label="检索人物索引"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#FBF9F5] border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#9A3412]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="清空搜索关键词"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Realm Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] rounded-md">
            {REALM_FILTERS.map((realm) => {
              const active = realmFilter === realm;
              return (
                <button
                  key={realm}
                  type="button"
                  onClick={() => setRealmFilter(realm)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-stone-900 text-[#FBF9F5]'
                      : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  {realm}（{realmCounts[realm]}）
                </button>
              );
            })}
          </div>
        </div>

        {/* Faction Filter Row */}
        <div className="pt-3 border-t border-stone-200/80 flex flex-wrap items-center gap-x-2 gap-y-2">
          <span className="text-xs text-stone-500 mr-1 whitespace-nowrap">
            所属势力筛选：
          </span>
          {FACTION_FILTERS.map((faction) => {
            const active = factionFilter === faction;
            return (
              <button
                key={faction}
                type="button"
                onClick={() => setFactionFilter(faction)}
                className={`px-2.5 py-1 text-xs rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#FBF9F5] border-[#9A3412] text-[#9A3412] font-medium'
                    : 'bg-transparent border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-900'
                }`}
              >
                {faction}
              </button>
            );
          })}

          {(query || realmFilter !== '全部' || factionFilter !== '全部势力') && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="ml-auto text-xs text-[#9A3412] hover:underline cursor-pointer whitespace-nowrap"
            >
              重置全部条件
            </button>
          )}
        </div>
      </div>

      {/* Results View */}
      {filteredCharacters.length === 0 ? (
        <div className="mt-8 bg-[#F7F4EE] border border-stone-200 rounded-lg py-16 px-6 text-center">
          <p className="text-base font-serif text-stone-800">
            未检索到符合当前条件的人物档案
          </p>
          <p className="mt-2 text-sm text-stone-500">
            请尝试更换关键词，或重置界域与势力筛选条件。
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-5 px-4 py-2 text-xs font-medium bg-stone-900 text-[#FBF9F5] rounded-md hover:bg-[#9A3412] transition-colors cursor-pointer"
          >
            显示全部 24 位人物
          </button>
        </div>
      ) : viewMode === 'cards' ? (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCharacters.map((char) => (
            <CharacterCard
              key={char.id}
              char={char}
              onSelect={() => onSelectCharacter(char.id)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 bg-[#F7F4EE] border border-stone-200 rounded-lg overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-stone-200 text-xs text-stone-500">
                <th className="py-3.5 px-4 font-medium">
                  <button
                    type="button"
                    onClick={() => handleSort('code')}
                    className="inline-flex items-center gap-1 hover:text-stone-900 cursor-pointer whitespace-nowrap"
                  >
                    <span>档案编号</span>
                    <ArrowDownUp className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-3.5 px-4 font-medium">
                  <button
                    type="button"
                    onClick={() => handleSort('name')}
                    className="inline-flex items-center gap-1 hover:text-stone-900 cursor-pointer whitespace-nowrap"
                  >
                    <span>姓名</span>
                    <ArrowDownUp className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-3.5 px-4 font-medium">
                  <button
                    type="button"
                    onClick={() => handleSort('realm')}
                    className="inline-flex items-center gap-1 hover:text-stone-900 cursor-pointer whitespace-nowrap"
                  >
                    <span>界域</span>
                    <ArrowDownUp className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-3.5 px-4 font-medium">
                  <button
                    type="button"
                    onClick={() => handleSort('faction')}
                    className="inline-flex items-center gap-1 hover:text-stone-900 cursor-pointer whitespace-nowrap"
                  >
                    <span>所属势力 / 居所</span>
                    <ArrowDownUp className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-3.5 px-4 font-medium">核心身份与器物</th>
                <th className="py-3.5 px-4 font-medium text-right">年龄</th>
                <th className="py-3.5 px-4 font-medium text-right">详录</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/80 text-sm">
              {filteredCharacters.map((char) => (
                <tr
                  key={char.id}
                  onClick={() => onSelectCharacter(char.id)}
                  className="hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                >
                  <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-stone-500 whitespace-nowrap">
                    {char.code}
                  </td>
                  <td className="py-3.5 px-4 font-serif font-semibold text-stone-900 whitespace-nowrap">
                    {char.name}
                  </td>
                  <td
                    className={`py-3.5 px-4 text-xs font-medium whitespace-nowrap ${REALM_ACCENT_TEXT[char.realm]}`}
                  >
                    {char.realm}
                  </td>
                  <td className="py-3.5 px-4 text-stone-700">
                    {char.faction}
                    {char.residence ? ` · ${char.residence}` : ''}
                  </td>
                  <td className="py-3.5 px-4 text-stone-700 max-w-xs truncate">
                    {char.role}
                    {char.items && char.items.length > 0
                      ? ` · ${char.items.join('、')}`
                      : ''}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-stone-600 text-right whitespace-nowrap">
                    {char.age ?? '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9A3412]">
                      查阅
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function CharacterCard({
  char,
  onSelect,
}: {
  char: CharacterProfile;
  onSelect: () => void;
}) {
  return (
    <article className="bg-[#F7F4EE] border border-stone-200 rounded-lg p-5 flex flex-col justify-between transition-colors hover:border-stone-400">
      <div>
        {/* Quiet 1-line unboxed metadata kicker */}
        <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
          <div className="truncate">
            <span className={`font-medium ${REALM_ACCENT_TEXT[char.realm]}`}>
              {char.realm}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{char.faction}</span>
            {char.age && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="font-mono tabular-nums">{char.age}岁</span>
              </>
            )}
          </div>
          <span className="font-mono tabular-nums text-stone-400 shrink-0">
            {char.code}
          </span>
        </div>

        <h3 className="mt-2.5 text-xl font-serif font-semibold text-stone-900">
          {char.name}
        </h3>
        <p className="mt-1 text-sm text-stone-700 font-medium">{char.role}</p>

        {char.residence && (
          <p className="mt-2 text-xs text-stone-500">
            居所 / 所在：{char.residence}
          </p>
        )}

        {char.items && char.items.length > 0 && (
          <p className="mt-1 text-xs text-stone-600">
            器物 / 坐骑：{char.items.join(' · ')}
          </p>
        )}

        <p className="mt-3 pt-3 border-t border-stone-200/80 text-sm text-stone-700 leading-relaxed line-clamp-3">
          {char.loreNotes[0]}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-stone-200 flex items-center justify-between gap-3">
        <span className="text-xs text-stone-500 truncate">
          {char.relations.length > 0
            ? `关联：${char.relations
                .slice(0, 3)
                .map((r) => r.targetName)
                .join('、')}${char.relations.length > 3 ? ' 等' : ''}`
            : '独立条目档案'}
        </span>
        <button
          type="button"
          onClick={onSelect}
          className="inline-flex items-center gap-1 text-xs font-medium text-stone-900 hover:text-[#9A3412] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>展开档案</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
