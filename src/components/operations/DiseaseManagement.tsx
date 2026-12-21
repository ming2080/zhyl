import React, { useState, useMemo } from 'react';
import { Search, RotateCcw, Plus, X } from 'lucide-react';
import { SubPageId, DiseaseItem, DiseaseCategoryItem, DiseaseCategoryStatus } from '../../types';
import {
  DEFAULT_DISEASE_CATEGORY,
  DISEASE_CATEGORY_STATUS_OPTIONS,
  INITIAL_DISEASES,
  INITIAL_DISEASE_CATEGORIES,
  deriveDiseaseCategoryOptions,
  deriveDiseaseCategorySummary,
  deriveDiseaseSummary,
  isDiseaseInDateRange,
} from '../../data/diseaseData';
import { DiseaseFilterBar } from './DiseaseFilterBar';
import { DiseaseSummaryStrip } from './DiseaseSummaryStrip';

interface DiseaseManagementProps {
  subPageId: SubPageId;
  onNotice: (msg: string) => void;
  onConfirmDelete: (title: string, message: string, onConfirm: () => void) => void;
}

export const DiseaseManagement: React.FC<DiseaseManagementProps> = ({
  subPageId,
  onNotice,
  onConfirmDelete,
}) => {
  const [diseases, setDiseases] = useState<DiseaseItem[]>(INITIAL_DISEASES);
  const [categories, setCategories] = useState<DiseaseCategoryItem[]>(INITIAL_DISEASE_CATEGORIES);

  // Filters
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [categoryFilter, setCategoryFilter] = useState('全部');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [catStatusFilter, setCatStatusFilter] = useState('全部');

  // Modals
  const [diseaseModal, setDiseaseModal] = useState<{
    isOpen: boolean;
    item: DiseaseItem | null;
    isCreate: boolean;
  }>({ isOpen: false, item: null, isCreate: false });

  const [diseaseForm, setDiseaseForm] = useState<Partial<DiseaseItem>>({
    name: '',
    category: DEFAULT_DISEASE_CATEGORY,
    status: '已发布',
    intro: '',
    symptoms: '',
    complications: '',
    treatments: '',
  });

  const [catModal, setCatModal] = useState<{
    isOpen: boolean;
    item: DiseaseCategoryItem | null;
    isCreate: boolean;
  }>({ isOpen: false, item: null, isCreate: false });

  const [catForm, setCatForm] = useState<{ name: string; sortOrder: number; status: DiseaseCategoryStatus }>({
    name: '',
    sortOrder: 1,
    status: '启用',
  });

  const filteredDiseases = useMemo(() => {
    let list = [...diseases];
    if (statusFilter !== '全部') list = list.filter((d) => d.status === statusFilter);
    if (categoryFilter !== '全部') list = list.filter((d) => d.category === categoryFilter);
    if (dateStart || dateEnd) list = list.filter((d) => isDiseaseInDateRange(d.lastUpdateTime, dateStart, dateEnd));
    if (keyword) {
      const k = keyword.trim().toLowerCase();
      list = list.filter((d) =>
        [d.name, d.category, d.intro, d.symptoms].some((field) => field && field.toLowerCase().includes(k))
      );
    }
    return list.sort((a, b) => b.lastUpdateTime.localeCompare(a.lastUpdateTime));
  }, [diseases, statusFilter, categoryFilter, keyword, dateStart, dateEnd]);

  const filteredCats = useMemo(() => {
    let list = [...categories];
    if (catStatusFilter !== '全部') list = list.filter((c) => c.status === catStatusFilter);
    if (keyword) {
      const k = keyword.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(k));
    }
    return list.sort((a, b) => b.sortOrder - a.sortOrder);
  }, [categories, keyword, catStatusFilter]);

  const categoryOptions = useMemo(
    () => deriveDiseaseCategoryOptions(categories, diseases),
    [categories, diseases]
  );
  const diseaseSummary = useMemo(() => deriveDiseaseSummary(diseases), [diseases]);
  const categorySummary = useMemo(
    () => deriveDiseaseCategorySummary(categories, diseases),
    [categories, diseases]
  );

  const handleOpenDiseaseModal = (item?: DiseaseItem) => {
    if (item) {
      setDiseaseForm({ ...item });
      setDiseaseModal({ isOpen: true, item, isCreate: false });
    } else {
      setDiseaseForm({
        name: '',
        category: DEFAULT_DISEASE_CATEGORY,
        status: '已发布',
        intro: '',
        symptoms: '',
        complications: '',
        treatments: '',
      });
      setDiseaseModal({ isOpen: true, item: null, isCreate: true });
    }
  };

  const handleSaveDisease = (e: React.FormEvent) => {
    e.preventDefault();
    const diseaseName = (diseaseForm.name || '').trim();
    if (!diseaseName) {
      onNotice('请输入疾病名称');
      return;
    }
    if (diseases.some((d) => d.name === diseaseName && d.id !== diseaseModal.item?.id)) {
      onNotice('已存在同名疾病条目');
      return;
    }
    if (diseaseModal.isCreate) {
      const newItem: DiseaseItem = {
        id: 'DIS_' + Date.now(),
        name: diseaseName,
        category: diseaseForm.category || DEFAULT_DISEASE_CATEGORY,
        sharesCount: 0,
        collectsCount: 0,
        status: (diseaseForm.status as any) || '已发布',
        updater: '管理员',
        lastUpdateTime: '2026-09-19 16:30:00',
        intro: diseaseForm.intro,
        symptoms: diseaseForm.symptoms,
        complications: diseaseForm.complications,
        treatments: diseaseForm.treatments,
      };
      setDiseases([newItem, ...diseases]);
      onNotice('已新增疾病数据');
    } else if (diseaseModal.item) {
      setDiseases(
        diseases.map((d) =>
          d.id === diseaseModal.item!.id ? { ...d, ...diseaseForm, name: diseaseName, lastUpdateTime: '2026-09-19 16:30:00' } : d
        )
      );
      onNotice('疾病条目已被修改');
    }
    setDiseaseModal({ isOpen: false, item: null, isCreate: false });
  };

  const handleDeleteDisease = (item: DiseaseItem) => {
    onConfirmDelete('删除疾病', `确定要删除“${item.name}”条目吗？`, () => {
      setDiseases(diseases.filter((d) => d.id !== item.id));
      onNotice('疾病条目已删除');
    });
  };

  const handleSaveCat = (e: React.FormEvent) => {
    e.preventDefault();
    const catName = catForm.name.trim();
    if (!catName) {
      onNotice('请输入分类名称');
      return;
    }
    if (categories.some((c) => c.name === catName && c.id !== catModal.item?.id)) {
      onNotice('已存在同名疾病分类');
      return;
    }
    if (catModal.isCreate) {
      const newCat: DiseaseCategoryItem = {
        id: 'DCAT_' + Date.now(),
        sortOrder: catForm.sortOrder,
        name: catName,
        diseaseCount: 0,
        updater: '管理员',
        lastUpdateTime: '2026-09-19 16:00:00',
        status: catForm.status,
      };
      setCategories([newCat, ...categories]);
      onNotice('已新增疾病分类');
    } else if (catModal.item) {
      setCategories(
        categories.map((c) =>
          c.id === catModal.item!.id
            ? { ...c, name: catName, sortOrder: catForm.sortOrder, status: catForm.status, lastUpdateTime: '2026-09-19 16:00:00' }
            : c
        )
      );
      onNotice('分类设定已更新');
    }
    setCatModal({ isOpen: false, item: null, isCreate: false });
  };

  const handleToggleCatStatus = (cat: DiseaseCategoryItem) => {
    const next = cat.status === '启用' ? '禁用' : '启用';
    setCategories(categories.map((c) => (c.id === cat.id ? { ...c, status: next } : c)));
    onNotice(`分类“${cat.name}”设为：${next}`);
  };

  const handleDeleteCat = (cat: DiseaseCategoryItem) => {
    onConfirmDelete('删除分类', `确定要删除分类“${cat.name}”吗？`, () => {
      setCategories(categories.filter((c) => c.id !== cat.id));
      onNotice('分类已删除');
    });
  };

  const renderHeaderTitle = (title: string) => (
    <div className="flex items-center space-x-2.5 pb-2">
      <span className="w-1 h-4 bg-[#10b981] rounded-full"></span>
      <h1 className="text-sm font-semibold text-gray-800">{title}</h1>
    </div>
  );

  if (subPageId === 'ops_disease_list') {
    return (
      <div className="p-6 max-w-[1600px] mx-auto text-xs space-y-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-4">
          {renderHeaderTitle('疾病管理')}
          <DiseaseFilterBar
            statusFilter={statusFilter}
            categoryFilter={categoryFilter}
            categoryOptions={categoryOptions}
            dateStart={dateStart}
            dateEnd={dateEnd}
            keyword={keyword}
            resultCount={filteredDiseases.length}
            onStatusChange={setStatusFilter}
            onCategoryChange={setCategoryFilter}
            onDateStartChange={setDateStart}
            onDateEndChange={setDateEnd}
            onKeywordChange={setKeyword}
            onSearch={() => onNotice(`检索到 ${filteredDiseases.length} 个疾病条目`)}
            onReset={() => {
              setKeyword('');
              setStatusFilter('全部');
              setCategoryFilter('全部');
              setDateStart('');
              setDateEnd('');
              onNotice('已重置');
            }}
          />
        </div>

        <DiseaseSummaryStrip variant="diseases" summary={diseaseSummary} />

        <div className="bg-white rounded-xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="p-4 flex items-center justify-between border-b border-gray-100">
            <div className="text-gray-500">共 <span className="text-[#10b981] font-semibold">{filteredDiseases.length}</span> 个疾病记录</div>
            <button
              onClick={() => handleOpenDiseaseModal()}
              className="px-4 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-md font-medium transition-colors flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>新增疾病</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-gray-600 bg-gray-50/50">
                  <th className="py-3.5 px-4 font-medium">疾病名称</th>
                  <th className="py-3.5 px-4 font-medium">所属分类</th>
                  <th className="py-3.5 px-4 font-medium">常见症状与表现</th>
                  <th className="py-3.5 px-4 font-medium text-center">分享/收藏</th>
                  <th className="py-3.5 px-4 font-medium">更新人</th>
                  <th className="py-3.5 px-4 font-medium">更新时间</th>
                  <th className="py-3.5 px-4 font-medium text-center">状态</th>
                  <th className="py-3.5 px-4 font-medium text-center">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredDiseases.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-gray-400">
                      暂无符合条件的疾病记录
                    </td>
                  </tr>
                )}
                {filteredDiseases.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-gray-800">{item.name}</td>
                    <td className="py-3.5 px-4 text-gray-600">{item.category}</td>
                    <td className="py-3.5 px-4 text-gray-500 max-w-xs truncate">{item.symptoms || '-'}</td>
                    <td className="py-3.5 px-4 text-center font-mono text-gray-500">
                      {item.sharesCount} / {item.collectsCount}
                    </td>
                    <td className="py-3.5 px-4 text-gray-700">{item.updater}</td>
                    <td className="py-3.5 px-4 font-mono text-gray-500 whitespace-nowrap">{item.lastUpdateTime}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.status === '已发布' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center space-x-3">
                        <button onClick={() => handleOpenDiseaseModal(item)} className="text-blue-600 hover:underline font-medium">
                          编辑
                        </button>
                        <button onClick={() => handleDeleteDisease(item)} className="text-red-500 hover:underline font-medium">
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

        {/* Modal for Disease */}
        {diseaseModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
            <div className="bg-white rounded-xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                <h3 className="text-sm font-semibold text-gray-800">
                  {diseaseModal.isCreate ? '新增疾病条目' : '编辑疾病条目'}
                </h3>
                <button
                  onClick={() => setDiseaseModal({ isOpen: false, item: null, isCreate: false })}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveDisease} className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-gray-600 font-medium">疾病名称 <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={diseaseForm.name || ''}
                      onChange={(e) => setDiseaseForm({ ...diseaseForm, name: e.target.value })}
                      placeholder="如：胃溃疡"
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-600 font-medium">科室分类</label>
                    <select
                      value={diseaseForm.category || DEFAULT_DISEASE_CATEGORY}
                      onChange={(e) => setDiseaseForm({ ...diseaseForm, category: e.target.value })}
                      className="w-full px-3 py-1.5 border border-gray-200 rounded-md bg-white focus:outline-none focus:border-[#10b981]"
                    >
                      {categoryOptions.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-600 font-medium">疾病简介</label>
                  <textarea
                    rows={2}
                    value={diseaseForm.intro || ''}
                    onChange={(e) => setDiseaseForm({ ...diseaseForm, intro: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-600 font-medium">常见症状</label>
                  <textarea
                    rows={2}
                    value={diseaseForm.symptoms || ''}
                    onChange={(e) => setDiseaseForm({ ...diseaseForm, symptoms: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-600 font-medium">主要治疗方案</label>
                  <textarea
                    rows={2}
                    value={diseaseForm.treatments || ''}
                    onChange={(e) => setDiseaseForm({ ...diseaseForm, treatments: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end space-x-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setDiseaseModal({ isOpen: false, item: null, isCreate: false })}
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

  // DISEASE CATEGORIES PAGE
  return (
    <div className="p-6 max-w-[1600px] mx-auto text-xs space-y-6">
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-4">
        {renderHeaderTitle('疾病分类管理')}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-gray-500 font-medium">状态</span>
            <select
              value={catStatusFilter}
              onChange={(e) => setCatStatusFilter(e.target.value)}
              className="border border-gray-200 rounded-md px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#10b981]"
            >
              <option value="全部">全部状态</option>
              {DISEASE_CATEGORY_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        <div className="flex items-center space-x-3 flex-1 max-w-md">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="请输入分类名称"
            className="flex-1 px-3 py-1.5 border border-gray-200 rounded-md text-gray-700 focus:outline-none focus:border-[#10b981]"
          />
          <button
            onClick={() => onNotice(`找到 ${filteredCats.length} 个分类`)}
            className="p-2 bg-[#10b981] hover:bg-[#059669] text-white rounded-md transition-colors shrink-0"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => { setKeyword(''); setCatStatusFilter('全部'); onNotice('重置搜索'); }}
            className="p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-md transition-colors shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
        </div>
      </div>

      <DiseaseSummaryStrip variant="categories" summary={categorySummary} />

      <div className="bg-white rounded-xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
          <div className="text-gray-500">共 <span className="text-[#10b981] font-semibold">{filteredCats.length}</span> 个疾病分类</div>
          <button
            onClick={() => {
              setCatForm({ name: '', sortOrder: filteredCats.length + 1, status: '启用' });
              setCatModal({ isOpen: true, item: null, isCreate: true });
            }}
            className="px-4 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-md font-medium transition-colors flex items-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>新增分类</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-600 bg-gray-50/50">
                <th className="py-3.5 px-4 font-medium w-16">序号</th>
                <th className="py-3.5 px-4 font-medium">分类名称</th>
                <th className="py-3.5 px-4 font-medium text-center">疾病条目数</th>
                <th className="py-3.5 px-4 font-medium">更新人</th>
                <th className="py-3.5 px-4 font-medium">更新时间</th>
                <th className="py-3.5 px-4 font-medium text-center">状态</th>
                <th className="py-3.5 px-4 font-medium text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredCats.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-gray-500">{item.sortOrder}</td>
                  <td className="py-3.5 px-4 font-medium text-gray-800">{item.name}</td>
                  <td className="py-3.5 px-4 text-center font-mono text-gray-600">{item.diseaseCount}</td>
                  <td className="py-3.5 px-4 text-gray-700">{item.updater}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-500 whitespace-nowrap">{item.lastUpdateTime}</td>
                  <td className="py-3.5 px-4 text-center">
                    <button
                      onClick={() => handleToggleCatStatus(item)}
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
                          setCatForm({ name: item.name, sortOrder: item.sortOrder, status: item.status });
                          setCatModal({ isOpen: true, item, isCreate: false });
                        }}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        编辑
                      </button>
                      <button onClick={() => handleDeleteCat(item)} className="text-red-500 hover:underline font-medium">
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

      {/* Cat Modal */}
      {catModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-xl w-full max-w-sm overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-800">
                {catModal.isCreate ? '新增分类' : '编辑分类'}
              </h3>
              <button
                onClick={() => setCatModal({ isOpen: false, item: null, isCreate: false })}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCat} className="p-6 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-gray-600 font-medium">分类名称 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  placeholder="如：消化内科"
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-600 font-medium">序号 (数字越大越靠前)</label>
                <input
                  type="number"
                  value={catForm.sortOrder}
                  onChange={(e) => setCatForm({ ...catForm, sortOrder: Number(e.target.value) })}
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-medium">状态</span>
                <button
                  type="button"
                  onClick={() => setCatForm({ ...catForm, status: catForm.status === '启用' ? '禁用' : '启用' })}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    catForm.status === '启用' ? 'bg-[#10b981] text-white' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {catForm.status}
                </button>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setCatModal({ isOpen: false, item: null, isCreate: false })}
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
