import React, { useState, useMemo } from 'react';
import {
  Search,
  RotateCcw,
  Plus,
  X,
  Calendar,
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Trash2,
  Edit3,
  Share2,
  Bookmark,
} from 'lucide-react';
import { SubPageId, RecipeItem, DietTagItem, RecipeStatus, DietTagStatus } from '../../types';
import {
  INITIAL_RECIPES,
  INITIAL_TAGS,
  RECIPE_STATUS_OPTIONS,
  RECIPE_CATEGORY_OPTIONS,
  DIET_TAG_STATUS_OPTIONS,
  DEFAULT_RECIPE_COVER,
  deriveRecipeSummary,
  deriveDietTagSummary,
} from '../../data/dietData';
import { DietSummaryStrip } from './DietSummaryStrip';

interface DietManagementProps {
  subPageId: SubPageId;
  onNotice: (msg: string) => void;
  onConfirmDelete: (title: string, message: string, onConfirm: () => void) => void;
}

export const DietManagement: React.FC<DietManagementProps> = ({
  subPageId,
  onNotice,
  onConfirmDelete,
}) => {
  const [recipes, setRecipes] = useState<RecipeItem[]>(INITIAL_RECIPES);
  const [tags, setTags] = useState<DietTagItem[]>(INITIAL_TAGS);

  // Filters
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [categoryFilter, setCategoryFilter] = useState('全部');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [tagStatusFilter, setTagStatusFilter] = useState<'全部' | DietTagStatus>('全部');

  // Modals
  const [recipeModal, setRecipeModal] = useState<{
    isOpen: boolean;
    item: RecipeItem | null;
    isCreate: boolean;
  }>({ isOpen: false, item: null, isCreate: false });

  const [recipeForm, setRecipeForm] = useState<Partial<RecipeItem>>({
    title: '',
    category: '午餐',
    tags: ['低盐'],
    status: '已发布',
    coverImage: DEFAULT_RECIPE_COVER,
    detailHtml: '',
  });

  const [tagModal, setTagModal] = useState<{
    isOpen: boolean;
    item: DietTagItem | null;
    isCreate: boolean;
  }>({ isOpen: false, item: null, isCreate: false });

  const [tagForm, setTagForm] = useState<{ name: string; status: '启用' | '禁用' }>({
    name: '',
    status: '启用',
  });

  // Filtered Recipes (Sorted Descending by date)
  const filteredRecipes = useMemo(() => {
    let list = [...recipes];
    if (statusFilter !== '全部') list = list.filter((r) => r.status === statusFilter);
    if (categoryFilter !== '全部') list = list.filter((r) => r.category === categoryFilter);
    if (keyword) {
      const k = keyword.toLowerCase();
      list = list.filter((r) => r.title.toLowerCase().includes(k) || r.tags.some((t) => t.toLowerCase().includes(k)));
    }
    // 更新时间区间真实过滤（按日期部分比较，含起止日）
    if (dateStart) list = list.filter((r) => r.lastUpdateTime.slice(0, 10) >= dateStart);
    if (dateEnd) list = list.filter((r) => r.lastUpdateTime.slice(0, 10) <= dateEnd);
    return list.sort((a, b) => b.lastUpdateTime.localeCompare(a.lastUpdateTime));
  }, [recipes, statusFilter, categoryFilter, keyword, dateStart, dateEnd]);

  const isDateRangeInvalid = Boolean(dateStart && dateEnd && dateStart > dateEnd);
  const recipeSummary = useMemo(() => deriveRecipeSummary(recipes), [recipes]);
  const tagSummary = useMemo(() => deriveDietTagSummary(tags), [tags]);

  // Filtered Tags
  const filteredTags = useMemo(() => {
    let list = [...tags];
    if (tagStatusFilter !== '全部') list = list.filter((t) => t.status === tagStatusFilter);
    if (keyword) {
      const k = keyword.toLowerCase();
      list = list.filter((t) => t.name.toLowerCase().includes(k));
    }
    return list.sort((a, b) => b.lastUpdateTime.localeCompare(a.lastUpdateTime));
  }, [tags, keyword, tagStatusFilter]);

  // Save recipe
  const handleSaveRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    const title = (recipeForm.title || '').trim();
    if (!title) {
      onNotice('请输入菜谱标题');
      return;
    }
    if (recipeModal.isCreate) {
      const newItem: RecipeItem = {
        id: 'REC_' + Date.now(),
        title,
        category: recipeForm.category || '午餐',
        tags: recipeForm.tags || ['低盐'],
        sharesCount: 0,
        collectsCount: 0,
        status: (recipeForm.status as RecipeStatus) || '已发布',
        updater: '管理员',
        lastUpdateTime: '2026-09-19 16:30:00',
        coverImage: recipeForm.coverImage,
        detailHtml: recipeForm.detailHtml,
      };
      setRecipes([newItem, ...recipes]);
      onNotice('成功新增食谱');
    } else if (recipeModal.item) {
      setRecipes(
        recipes.map((r) =>
          r.id === recipeModal.item!.id
            ? { ...r, ...recipeForm, title, lastUpdateTime: '2026-09-19 16:30:00' }
            : r
        )
      );
      onNotice('食谱已被更新');
    }
    setRecipeModal({ isOpen: false, item: null, isCreate: false });
  };

  const handleOpenRecipeModal = (item?: RecipeItem) => {
    if (item) {
      setRecipeForm({ ...item });
      setRecipeModal({ isOpen: true, item, isCreate: false });
    } else {
      setRecipeForm({
        title: '',
        category: '午餐',
        tags: ['低盐', '低糖'],
        status: '已发布',
        coverImage: DEFAULT_RECIPE_COVER,
        detailHtml: '',
      });
      setRecipeModal({ isOpen: true, item: null, isCreate: true });
    }
  };

  const handleDeleteRecipe = (item: RecipeItem) => {
    onConfirmDelete('删除食谱', `确定要删除食谱“${item.title}”吗？`, () => {
      setRecipes(recipes.filter((r) => r.id !== item.id));
      onNotice('食谱已删除');
    });
  };

  const handleSaveTag = (e: React.FormEvent) => {
    e.preventDefault();
    const name = tagForm.name.trim();
    if (!name) {
      onNotice('请输入标签名称');
      return;
    }
    if (tags.some((t) => t.name === name && t.id !== tagModal.item?.id)) {
      onNotice('已存在同名膳食标签');
      return;
    }
    if (tagModal.isCreate) {
      const newT: DietTagItem = {
        id: 'TAG_' + Date.now(),
        name,
        recipeCount: 0,
        updater: '管理员',
        lastUpdateTime: '2026-09-19 16:00:00',
        status: tagForm.status,
      };
      setTags([newT, ...tags]);
      onNotice('已新增膳食标签');
    } else if (tagModal.item) {
      setTags(
        tags.map((t) =>
          t.id === tagModal.item!.id
            ? { ...t, name, status: tagForm.status, lastUpdateTime: '2026-09-19 16:00:00' }
            : t
        )
      );
      onNotice('标签修改已保存');
    }
    setTagModal({ isOpen: false, item: null, isCreate: false });
  };

  const handleToggleTagStatus = (tag: DietTagItem) => {
    const next = tag.status === '启用' ? '禁用' : '启用';
    setTags(tags.map((t) => (t.id === tag.id ? { ...t, status: next } : t)));
    onNotice(`标签“${tag.name}”设为：${next}`);
  };

  const handleDeleteTag = (tag: DietTagItem) => {
    onConfirmDelete('删除标签', `确定要删除膳食标签“${tag.name}”吗？`, () => {
      setTags(tags.filter((t) => t.id !== tag.id));
      onNotice('标签已删除');
    });
  };

  const renderHeaderTitle = (title: string) => (
    <div className="flex items-center space-x-2.5 pb-2">
      <span className="w-1 h-4 bg-[#10b981] rounded-full"></span>
      <h1 className="text-sm font-semibold text-gray-800">{title}</h1>
    </div>
  );

  // 1. RECIPES LIST PAGE
  if (subPageId === 'ops_diet_recipes') {
    return (
      <div className="p-6 max-w-[1600px] mx-auto text-xs space-y-6">
        <DietSummaryStrip variant="recipes" summary={recipeSummary} />
        {/* Search & Filter bar */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-4">
          {renderHeaderTitle('食谱管理')}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center space-x-2">
              <span className="text-gray-500 font-medium">状态</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-200 rounded-md px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#10b981]"
              >
                <option value="全部">全部状态</option>
                {RECIPE_STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-gray-500 font-medium">分类</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="border border-gray-200 rounded-md px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#10b981]"
              >
                <option value="全部">全部分类</option>
                {RECIPE_CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-gray-500 font-medium">更新时间</span>
              <div className="flex items-center space-x-1.5 border border-gray-200 rounded-md px-3 py-1.5 bg-white">
                <input
                  type="date"
                  value={dateStart}
                  onChange={(e) => setDateStart(e.target.value)}
                  className="focus:outline-none text-gray-700 text-xs"
                />
                <span className="text-gray-400">~</span>
                <input
                  type="date"
                  value={dateEnd}
                  onChange={(e) => setDateEnd(e.target.value)}
                  className="focus:outline-none text-gray-700 text-xs"
                />
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
              </div>
            </div>

            {isDateRangeInvalid && <span className="text-red-500">起始日期不能晚于结束日期</span>}

            <div className="flex items-center space-x-2 min-w-[240px]">
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="请输入关键字/菜谱名称"
                className="flex-1 px-3 py-1.5 border border-gray-200 rounded-md text-gray-700 focus:outline-none focus:border-[#10b981]"
              />
              <button
                onClick={() => onNotice(`查询到 ${filteredRecipes.length} 项食谱`)}
                className="p-2 bg-[#10b981] hover:bg-[#059669] text-white rounded-md transition-colors shrink-0"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setKeyword('');
                  setStatusFilter('全部');
                  setCategoryFilter('全部');
                  setDateStart('');
                  setDateEnd('');
                  onNotice('重置筛选');
                }}
                className="p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-md transition-colors shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Action bar & Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="p-4 flex items-center justify-between border-b border-gray-100">
            <div className="text-gray-500">共 <span className="text-[#10b981] font-semibold">{filteredRecipes.length}</span> 条食谱数据</div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleOpenRecipeModal()}
                className="px-4 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-md font-medium transition-colors flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>新增</span>
              </button>
              <button
                onClick={() => onNotice('勾选批量下架食谱')}
                className="px-4 py-1.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-md font-medium transition-colors"
              >
                批量下架
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-gray-600 bg-gray-50/50">
                  <th className="py-3.5 px-4 font-medium w-16">封面</th>
                  <th className="py-3.5 px-4 font-medium">菜谱标题</th>
                  <th className="py-3.5 px-4 font-medium">分类</th>
                  <th className="py-3.5 px-4 font-medium">标签</th>
                  <th className="py-3.5 px-4 font-medium text-center">分享/收藏</th>
                  <th className="py-3.5 px-4 font-medium">更新人</th>
                  <th className="py-3.5 px-4 font-medium">更新时间</th>
                  <th className="py-3.5 px-4 font-medium text-center">状态</th>
                  <th className="py-3.5 px-4 font-medium text-center">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredRecipes.length === 0 && (
                  <tr><td colSpan={9} className="py-8 text-center text-gray-400">暂无符合条件的食谱</td></tr>
                )}
                {filteredRecipes.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-12 h-12 object-cover rounded-lg border border-gray-100"
                      />
                    </td>
                    <td className="py-3.5 px-4 font-medium text-gray-800">{item.title}</td>
                    <td className="py-3.5 px-4 text-gray-600">{item.category}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {item.tags.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[11px]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center text-gray-500 font-mono">
                      {item.sharesCount} / {item.collectsCount}
                    </td>
                    <td className="py-3.5 px-4 text-gray-700">{item.updater}</td>
                    <td className="py-3.5 px-4 font-mono text-gray-500 whitespace-nowrap">{item.lastUpdateTime}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.status === '已发布'
                            ? 'bg-emerald-100 text-emerald-700'
                            : item.status === '草稿'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center space-x-3">
                        <button onClick={() => handleOpenRecipeModal(item)} className="text-blue-600 hover:underline font-medium">
                          编辑
                        </button>
                        <button onClick={() => handleDeleteRecipe(item)} className="text-red-500 hover:underline font-medium">
                          删除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal for Recipe Form */}
        {recipeModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
            <div className="bg-white rounded-xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                <h3 className="text-sm font-semibold text-gray-800">
                  {recipeModal.isCreate ? '新增食谱' : '编辑食谱'}
                </h3>
                <button
                  onClick={() => setRecipeModal({ isOpen: false, item: null, isCreate: false })}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveRecipe} className="p-6 space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-gray-600 font-medium">菜谱标题 <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={recipeForm.title || ''}
                    onChange={(e) => setRecipeForm({ ...recipeForm, title: e.target.value })}
                    placeholder="请输入菜谱标题"
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-gray-600 font-medium">餐次分类</label>
                    <select
                      value={recipeForm.category || '午餐'}
                      onChange={(e) => setRecipeForm({ ...recipeForm, category: e.target.value })}
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-md bg-white focus:outline-none focus:border-[#10b981]"
                    >
                      {RECIPE_CATEGORY_OPTIONS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-600 font-medium">状态</label>
                    <select
                      value={recipeForm.status || '已发布'}
                      onChange={(e) => setRecipeForm({ ...recipeForm, status: e.target.value as RecipeStatus })}
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-md bg-white focus:outline-none focus:border-[#10b981]"
                    >
                      {RECIPE_STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-600 font-medium">封面图片 URL</label>
                  <input
                    type="text"
                    value={recipeForm.coverImage || ''}
                    onChange={(e) => setRecipeForm({ ...recipeForm, coverImage: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-600 font-medium">详细描述/烹饪方法</label>
                  <textarea
                    rows={3}
                    value={recipeForm.detailHtml || ''}
                    onChange={(e) => setRecipeForm({ ...recipeForm, detailHtml: e.target.value })}
                    placeholder="输入烹饪步骤及营养分析"
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end space-x-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setRecipeModal({ isOpen: false, item: null, isCreate: false })}
                    className="px-4 py-1.5 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-md"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-md font-medium"
                  >
                    确定
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. DIET TAGS PAGE
  return (
    <div className="p-6 max-w-[1600px] mx-auto text-xs space-y-6">
      <DietSummaryStrip variant="tags" summary={tagSummary} />
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-4">
        {renderHeaderTitle('膳食标签管理')}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-gray-500 font-medium">状态</span>
            <select
              value={tagStatusFilter}
              onChange={(e) => setTagStatusFilter(e.target.value as '全部' | DietTagStatus)}
              className="border border-gray-200 rounded-md px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#10b981]"
            >
              <option value="全部">全部状态</option>
              {DIET_TAG_STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center space-x-3 flex-1 max-w-md">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="请输入标签名称"
            className="flex-1 px-3 py-1.5 border border-gray-200 rounded-md text-gray-700 focus:outline-none focus:border-[#10b981]"
          />
          <button
            onClick={() => onNotice(`搜寻到 ${filteredTags.length} 个膳食标签`)}
            className="p-2 bg-[#10b981] hover:bg-[#059669] text-white rounded-md transition-colors shrink-0"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => { setKeyword(''); setTagStatusFilter('全部'); onNotice('重置搜索'); }}
            className="p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-md transition-colors shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="p-4 flex items-center justify-end space-x-3 border-b border-gray-100">
          <button
            onClick={() => {
              setTagForm({ name: '', status: '启用' });
              setTagModal({ isOpen: true, item: null, isCreate: true });
            }}
            className="px-4 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-md font-medium transition-colors flex items-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>新增标签</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-600 bg-gray-50/50">
                <th className="py-3.5 px-4 font-medium">标签名称</th>
                <th className="py-3.5 px-4 font-medium text-center">关联食谱数</th>
                <th className="py-3.5 px-4 font-medium">更新人</th>
                <th className="py-3.5 px-4 font-medium">更新时间</th>
                <th className="py-3.5 px-4 font-medium text-center">状态</th>
                <th className="py-3.5 px-4 font-medium text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTags.length === 0 && (
                <tr><td colSpan={6} className="py-8 text-center text-gray-400">暂无符合条件的膳食标签</td></tr>
              )}
              {filteredTags.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-gray-800">{item.name}</td>
                  <td className="py-3.5 px-4 text-center font-mono text-gray-600">{item.recipeCount}</td>
                  <td className="py-3.5 px-4 text-gray-700">{item.updater}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-500 whitespace-nowrap">{item.lastUpdateTime}</td>
                  <td className="py-3.5 px-4 text-center">
                    <button
                      onClick={() => handleToggleTagStatus(item)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        item.status === '启用' ? 'bg-[#10b981] text-white' : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {item.status}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <div className="flex items-center justify-center space-x-3">
                      <button
                        onClick={() => {
                          setTagForm({ name: item.name, status: item.status });
                          setTagModal({ isOpen: true, item, isCreate: false });
                        }}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        编辑
                      </button>
                      <button onClick={() => handleDeleteTag(item)} className="text-red-500 hover:underline font-medium">
                        删除
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tag Modal */}
      {tagModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-xl w-full max-w-sm overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-800">
                {tagModal.isCreate ? '新增标签' : '编辑标签'}
              </h3>
              <button
                onClick={() => setTagModal({ isOpen: false, item: null, isCreate: false })}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTag} className="p-6 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-gray-600 font-medium">标签名称 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={tagForm.name}
                  onChange={(e) => setTagForm({ ...tagForm, name: e.target.value })}
                  placeholder="如：低盐"
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-medium">状态</span>
                <button
                  type="button"
                  onClick={() => setTagForm({ ...tagForm, status: tagForm.status === '启用' ? '禁用' : '启用' })}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    tagForm.status === '启用' ? 'bg-[#10b981] text-white' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {tagForm.status}
                </button>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setTagModal({ isOpen: false, item: null, isCreate: false })}
                  className="px-4 py-1.5 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-md"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-md font-medium"
                >
                  确定
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
