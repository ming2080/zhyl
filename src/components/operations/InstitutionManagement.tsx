import React, { useState, useMemo } from 'react';
import { Plus, X, Phone } from 'lucide-react';
import { SubPageId, InstitutionItem, InstitutionTagItem, InstitutionTagStatus } from '../../types';
import {
  DEFAULT_INSTITUTION_BUSINESS_HOURS,
  DEFAULT_INSTITUTION_COVER,
  DEFAULT_INSTITUTION_FEATURE_TAGS,
  INITIAL_INSTITUTIONS,
  INITIAL_INSTITUTION_TAGS,
  countLinkedInstitutions,
  normalizeInstitutionFeatureTag,
  summarizeInstitutions,
  summarizeInstitutionTags,
} from '../../data/institutionData';
import { InstitutionFilterBar } from './InstitutionFilterBar';
import { InstitutionFormModal } from './InstitutionFormModal';
import { InstitutionSummaryStrip } from './InstitutionSummaryStrip';

interface InstitutionManagementProps {
  subPageId: SubPageId;
  onNotice: (msg: string) => void;
  onConfirmDelete: (title: string, message: string, onConfirm: () => void) => void;
}

export const InstitutionManagement: React.FC<InstitutionManagementProps> = ({
  subPageId,
  onNotice,
  onConfirmDelete,
}) => {
  const [institutions, setInstitutions] = useState<InstitutionItem[]>(INITIAL_INSTITUTIONS);
  const [tags, setTags] = useState<InstitutionTagItem[]>(INITIAL_INSTITUTION_TAGS);

  // Filters
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [featureTagFilter, setFeatureTagFilter] = useState('全部');
  const [tagStatusFilter, setTagStatusFilter] = useState('全部');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');

  // Modals
  const [instModal, setInstModal] = useState<{
    isOpen: boolean;
    item: InstitutionItem | null;
    isCreate: boolean;
  }>({ isOpen: false, item: null, isCreate: false });

  const [instForm, setInstForm] = useState<Partial<InstitutionItem>>({
    name: '',
    phone: '',
    address: '',
    businessHours: DEFAULT_INSTITUTION_BUSINESS_HOURS,
    status: '已发布',
    coverImage: DEFAULT_INSTITUTION_COVER,
    featureTags: [...DEFAULT_INSTITUTION_FEATURE_TAGS],
  });

  const [tagModal, setTagModal] = useState<{
    isOpen: boolean;
    item: InstitutionTagItem | null;
    isCreate: boolean;
  }>({ isOpen: false, item: null, isCreate: false });

  const [tagForm, setTagForm] = useState<{ name: string; status: InstitutionTagStatus }>({
    name: '',
    status: '启用',
  });

  // 特色标签筛选选项：标签库启用项与机构已用标签合并去重，随增删改联动
  const featureTagOptions = useMemo(
    () =>
      Array.from(
        new Set([
          ...tags.filter((tag) => tag.status === '启用').map((tag) => tag.name),
          ...institutions.flatMap((item) => item.featureTags.map(normalizeInstitutionFeatureTag)),
        ]),
      ),
    [tags, institutions],
  );

  const filteredInsts = useMemo(() => {
    let list = [...institutions];
    if (statusFilter !== '全部') list = list.filter((i) => i.status === statusFilter);
    if (featureTagFilter !== '全部') {
      list = list.filter((i) =>
        i.featureTags.some((tag) => normalizeInstitutionFeatureTag(tag) === featureTagFilter),
      );
    }
    if (dateStart) list = list.filter((i) => i.lastUpdateTime.slice(0, 10) >= dateStart);
    if (dateEnd) list = list.filter((i) => i.lastUpdateTime.slice(0, 10) <= dateEnd);
    if (keyword) {
      const k = keyword.trim().toLowerCase();
      list = list.filter(
        (i) =>
          i.name.toLowerCase().includes(k) ||
          (i.address && i.address.toLowerCase().includes(k)) ||
          (i.phone && i.phone.toLowerCase().includes(k)),
      );
    }
    return list.sort((a, b) => b.lastUpdateTime.localeCompare(a.lastUpdateTime));
  }, [institutions, statusFilter, featureTagFilter, dateStart, dateEnd, keyword]);

  const filteredTags = useMemo(() => {
    let list = [...tags];
    if (tagStatusFilter !== '全部') list = list.filter((t) => t.status === tagStatusFilter);
    if (keyword) {
      const k = keyword.trim().toLowerCase();
      list = list.filter((t) => t.name.toLowerCase().includes(k));
    }
    return list.sort((a, b) => b.lastUpdateTime.localeCompare(a.lastUpdateTime));
  }, [tags, tagStatusFilter, keyword]);

  const institutionSummary = useMemo(() => summarizeInstitutions(institutions), [institutions]);
  const tagSummary = useMemo(() => summarizeInstitutionTags(tags, institutions), [tags, institutions]);

  const handleOpenInstModal = (item?: InstitutionItem) => {
    if (item) {
      setInstForm({ ...item });
      setInstModal({ isOpen: true, item, isCreate: false });
    } else {
      setInstForm({
        name: '',
        phone: '',
        address: '',
        businessHours: DEFAULT_INSTITUTION_BUSINESS_HOURS,
        status: '已发布',
        coverImage: DEFAULT_INSTITUTION_COVER,
        featureTags: [...DEFAULT_INSTITUTION_FEATURE_TAGS],
      });
      setInstModal({ isOpen: true, item: null, isCreate: true });
    }
  };

  const handleSaveInst = (e: React.FormEvent) => {
    e.preventDefault();
    const instName = (instForm.name || '').trim();
    if (!instName) {
      onNotice('请输入机构名称');
      return;
    }
    if (institutions.some((i) => i.name.trim() === instName && i.id !== instModal.item?.id)) {
      onNotice('已存在同名机构，请换一个名称');
      return;
    }
    const normalizedForm: Partial<InstitutionItem> = {
      ...instForm,
      name: instName,
      featureTags: Array.from(new Set((instForm.featureTags || []).map(normalizeInstitutionFeatureTag))),
    };
    if (instModal.isCreate) {
      const newItem: InstitutionItem = {
        id: 'INST_' + Date.now(),
        name: instName,
        featureTags: normalizedForm.featureTags || [...DEFAULT_INSTITUTION_FEATURE_TAGS],
        sharesCount: 0,
        collectsCount: 0,
        status: instForm.status || '已发布',
        updater: '管理员',
        lastUpdateTime: '2026-09-19 16:30:00',
        coverImage: instForm.coverImage,
        businessHours: instForm.businessHours,
        address: instForm.address,
        phone: instForm.phone,
      };
      setInstitutions([newItem, ...institutions]);
      onNotice('已新增养老机构');
    } else if (instModal.item) {
      setInstitutions(
        institutions.map((i) =>
          i.id === instModal.item!.id ? { ...i, ...normalizedForm, lastUpdateTime: '2026-09-19 16:30:00' } : i
        )
      );
      onNotice('机构数据已被修改');
    }
    setInstModal({ isOpen: false, item: null, isCreate: false });
  };

  const handleDeleteInst = (item: InstitutionItem) => {
    onConfirmDelete('删除机构', `确定要删除“${item.name}”吗？`, () => {
      setInstitutions(institutions.filter((i) => i.id !== item.id));
      onNotice('机构已删除');
    });
  };

  const handleSaveTag = (e: React.FormEvent) => {
    e.preventDefault();
    const tagName = tagForm.name.trim();
    if (!tagName) {
      onNotice('请输入标签名称');
      return;
    }
    if (tags.some((t) => t.name.trim() === tagName && t.id !== tagModal.item?.id)) {
      onNotice('已存在同名标签，请换一个名称');
      return;
    }
    if (tagModal.isCreate) {
      const newTag: InstitutionTagItem = {
        id: 'ITAG_' + Date.now(),
        name: tagName,
        institutionCount: 0,
        updater: '管理员',
        lastUpdateTime: '2026-09-19 16:00:00',
        status: tagForm.status,
      };
      setTags([newTag, ...tags]);
      onNotice('已新增机构标签');
    } else if (tagModal.item) {
      setTags(
        tags.map((t) =>
          t.id === tagModal.item!.id
            ? { ...t, name: tagName, status: tagForm.status, lastUpdateTime: '2026-09-19 16:00:00' }
            : t
        )
      );
      onNotice('标签设定已修改');
    }
    setTagModal({ isOpen: false, item: null, isCreate: false });
  };

  const handleToggleTagStatus = (tag: InstitutionTagItem) => {
    const next = tag.status === '启用' ? '禁用' : '启用';
    setTags(tags.map((t) => (t.id === tag.id ? { ...t, status: next } : t)));
    onNotice(`标签“${tag.name}”设为：${next}`);
  };

  const handleDeleteTag = (tag: InstitutionTagItem) => {
    onConfirmDelete('删除标签', `确定要删除标签“${tag.name}”吗？`, () => {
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

  if (subPageId === 'ops_institution_list') {
    return (
      <div className="p-6 max-w-[1600px] mx-auto text-xs space-y-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-4">
          {renderHeaderTitle('机构列表管理')}
          <InstitutionFilterBar
            variant="institutions"
            keyword={keyword}
            onKeywordChange={setKeyword}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            featureTagFilter={featureTagFilter}
            onFeatureTagFilterChange={setFeatureTagFilter}
            featureTagOptions={featureTagOptions}
            dateStart={dateStart}
            dateEnd={dateEnd}
            onDateStartChange={setDateStart}
            onDateEndChange={setDateEnd}
            onSearch={() => onNotice(`检索到 ${filteredInsts.length} 家养老机构`)}
            onReset={() => {
              setKeyword('');
              setStatusFilter('全部');
              setFeatureTagFilter('全部');
              setDateStart('');
              setDateEnd('');
              onNotice('已重置');
            }}
          />
        </div>

        <InstitutionSummaryStrip variant="institutions" summary={institutionSummary} />

        <div className="bg-white rounded-xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="p-4 flex items-center justify-between border-b border-gray-100">
            <div className="text-gray-500">共 <span className="text-[#10b981] font-semibold">{filteredInsts.length}</span> 家机构数据</div>
            <button
              onClick={() => handleOpenInstModal()}
              className="px-4 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-md font-medium transition-colors flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>新增机构</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-gray-600 bg-gray-50/50">
                  <th className="py-3.5 px-4 font-medium w-16">封面</th>
                  <th className="py-3.5 px-4 font-medium">机构名称</th>
                  <th className="py-3.5 px-4 font-medium">特色服务标签</th>
                  <th className="py-3.5 px-4 font-medium">营业时间 / 电话</th>
                  <th className="py-3.5 px-4 font-medium">地址</th>
                  <th className="py-3.5 px-4 font-medium text-center">分享/收藏</th>
                  <th className="py-3.5 px-4 font-medium">更新时间</th>
                  <th className="py-3.5 px-4 font-medium text-center">状态</th>
                  <th className="py-3.5 px-4 font-medium text-center">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredInsts.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-12 text-center text-gray-400">暂无符合条件的养老机构</td>
                  </tr>
                ) : (
                  filteredInsts.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <img
                        src={item.coverImage}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded-lg border border-gray-100"
                      />
                    </td>
                    <td className="py-3.5 px-4 font-medium text-gray-800">{item.name}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {item.featureTags.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[11px]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-gray-600 space-y-0.5">
                      <div>{item.businessHours}</div>
                      <div className="text-gray-400 font-mono flex items-center space-x-1">
                        <Phone className="w-3 h-3" />
                        <span>{item.phone}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-gray-600 max-w-xs truncate">{item.address}</td>
                    <td className="py-3.5 px-4 text-center font-mono text-gray-500">
                      {item.sharesCount} / {item.collectsCount}
                    </td>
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
                        <button onClick={() => handleOpenInstModal(item)} className="text-blue-600 hover:underline font-medium">
                          编辑
                        </button>
                        <button onClick={() => handleDeleteInst(item)} className="text-red-500 hover:underline font-medium">
                          删除
                        </button>
                      </div>
                    </td>
                  </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {instModal.isOpen && (
          <InstitutionFormModal
            isCreate={instModal.isCreate}
            form={instForm}
            availableFeatureTags={featureTagOptions}
            onFormChange={setInstForm}
            onClose={() => setInstModal({ isOpen: false, item: null, isCreate: false })}
            onSubmit={handleSaveInst}
          />
        )}
      </div>
    );
  }

  // INSTITUTION TAGS PAGE
  return (
    <div className="p-6 max-w-[1600px] mx-auto text-xs space-y-6">
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-4">
        {renderHeaderTitle('机构标签管理')}
        <InstitutionFilterBar
          variant="tags"
          keyword={keyword}
          onKeywordChange={setKeyword}
          statusFilter={tagStatusFilter}
          onStatusFilterChange={setTagStatusFilter}
          onSearch={() => onNotice(`检索到 ${filteredTags.length} 个机构标签`)}
          onReset={() => {
            setKeyword('');
            setTagStatusFilter('全部');
            onNotice('已重置');
          }}
        />
      </div>

      <InstitutionSummaryStrip variant="tags" summary={tagSummary} />

      <div className="bg-white rounded-xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="p-4 flex items-center justify-end border-b border-gray-100">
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
                <th className="py-3.5 px-4 font-medium text-center">关联机构数 / 本页实际</th>
                <th className="py-3.5 px-4 font-medium">更新人</th>
                <th className="py-3.5 px-4 font-medium">更新时间</th>
                <th className="py-3.5 px-4 font-medium text-center">状态</th>
                <th className="py-3.5 px-4 font-medium text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTags.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400">暂无符合条件的机构标签</td>
                </tr>
              ) : (
                filteredTags.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-gray-800">{item.name}</td>
                  <td className="py-3.5 px-4 text-center font-mono text-gray-600">{item.institutionCount} / {countLinkedInstitutions(institutions, item.name)}</td>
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
                ))
              )}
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
                {tagModal.isCreate ? '新增机构标签' : '编辑机构标签'}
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
                  placeholder="如：24小时监护"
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
