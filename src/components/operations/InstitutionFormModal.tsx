import React from 'react';
import { X } from 'lucide-react';
import type { InstitutionItem, InstitutionStatus } from '../../types';
import { INSTITUTION_STATUS_OPTIONS, normalizeInstitutionFeatureTag } from '../../data/institutionData';

interface InstitutionFormModalProps {
  isCreate: boolean;
  form: Partial<InstitutionItem>;
  availableFeatureTags: string[];
  onFormChange: (form: Partial<InstitutionItem>) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

// 机构新增 / 编辑弹窗：状态与特色标签改为可编辑，特色标签选项来自标签库启用项
export const InstitutionFormModal: React.FC<InstitutionFormModalProps> = ({
  isCreate,
  form,
  availableFeatureTags,
  onFormChange,
  onClose,
  onSubmit,
}) => {
  const selectedTags = (form.featureTags || []).map(normalizeInstitutionFeatureTag);
  const toggleTag = (tag: string) => {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((item) => item !== tag)
      : [...selectedTags, tag];
    onFormChange({ ...form, featureTags: next });
  };
  const inputClass =
    'w-full px-3 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:border-[#10b981]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
      <div className="bg-white rounded-xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
        <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800">{isCreate ? '新增养老机构' : '编辑养老机构'}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-6 space-y-4 text-xs">
          <div className="space-y-1">
            <label className="text-gray-600 font-medium">
              机构名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={form.name || ''}
              onChange={(e) => onFormChange({ ...form, name: e.target.value })}
              placeholder="请输入机构名称"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-gray-600 font-medium">联系电话</label>
              <input
                type="text"
                value={form.phone || ''}
                onChange={(e) => onFormChange({ ...form, phone: e.target.value })}
                placeholder="010-88886666"
                className={inputClass}
              />
            </div>

            <div className="space-y-1">
              <label className="text-gray-600 font-medium">营业时间</label>
              <input
                type="text"
                value={form.businessHours || ''}
                onChange={(e) => onFormChange({ ...form, businessHours: e.target.value })}
                placeholder="08:00 - 20:00"
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-gray-600 font-medium">机构地址</label>
            <input
              type="text"
              value={form.address || ''}
              onChange={(e) => onFormChange({ ...form, address: e.target.value })}
              placeholder="请输入详细地址"
              className={inputClass}
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-600 font-medium">封面图片 URL</label>
            <input
              type="text"
              value={form.coverImage || ''}
              onChange={(e) => onFormChange({ ...form, coverImage: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-[120px_1fr] gap-4">
            <div className="space-y-1">
              <label className="text-gray-600 font-medium">状态</label>
              <select
                value={form.status || '已发布'}
                onChange={(e) => onFormChange({ ...form, status: e.target.value as InstitutionStatus })}
                className={`${inputClass} bg-white`}
              >
                {INSTITUTION_STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-gray-600 font-medium">特色服务标签</label>
              <div className="flex flex-wrap gap-2 pt-1">
                {availableFeatureTags.map((tag) => (
                  <label key={tag} className="flex items-center space-x-1 cursor-pointer text-gray-700">
                    <input
                      type="checkbox"
                      checked={selectedTags.includes(tag)}
                      onChange={() => toggleTag(tag)}
                      className="rounded accent-[#10b981] text-[#10b981]"
                    />
                    <span>{tag}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end space-x-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-md"
            >
              取消
            </button>
            <button type="submit" className="px-5 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-md font-medium">
              确定
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
