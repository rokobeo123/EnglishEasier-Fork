import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFlashcardStore } from '../stores/flashcardStore';
import { useAuthStore } from '../stores/authStore';
import { generateId } from '../utils/helpers';
import { parseVocabularyInput } from '../utils/vocabularyParser';
import { SET_COLORS, SET_ICONS } from '../utils/constants';
import type { Flashcard, FlashcardSet } from '../types';
import { ArrowLeft, Save, Sparkles, RefreshCw } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';

export default function CreateSetPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { folders, addSet, addMultipleCards } = useFlashcardStore();
  const { t } = useI18n();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState(SET_COLORS[0]);
  const [icon, setIcon] = useState(SET_ICONS[0]);
  const [folderId, setFolderId] = useState<string>('');
  const [rawVocabulary, setRawVocabulary] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const parsedVocabulary = useMemo(() => parseVocabularyInput(rawVocabulary), [rawVocabulary]);
  const previewItems = parsedVocabulary.items.slice(0, 8);

  const randomizeAppearance = () => {
    setColor(SET_COLORS[Math.floor(Math.random() * SET_COLORS.length)]);
    setIcon(SET_ICONS[Math.floor(Math.random() * SET_ICONS.length)]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError(t('createSet.needName'));
      return;
    }

    if (parsedVocabulary.items.length === 0) {
      setError(t('createSet.needCards'));
      return;
    }

    setIsSubmitting(true);

    try {
      const setId = generateId();
      const now = new Date().toISOString();

      const newSet: FlashcardSet = {
        id: setId,
        user_id: user?.id || '',
        folder_id: folderId || undefined,
        name: name.trim(),
        description: description.trim() || undefined,
        color,
        icon,
        cards_count: parsedVocabulary.items.length,
        created_at: now,
        updated_at: now,
      };

      const newCards: Flashcard[] = parsedVocabulary.items.map((item) => ({
        id: generateId(),
        set_id: setId,
        english: item.english,
        vietnamese: item.vietnamese,
        mastery_level: 0,
        times_reviewed: 0,
        created_at: now,
      }));

      addSet(newSet);
      addMultipleCards(newCards);
      navigate('/flashcards');
    } catch (submitError) {
      console.error('Error creating set:', submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-white">{t('createSet.title')}</h1>
          <p className="text-white/70">{t('createSet.subtitle')}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl shadow-xl p-6 space-y-5">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-500" />
            {t('createSet.info')}
          </h2>

          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl transition-all"
              style={{ backgroundColor: color + '20' }}
            >
              {icon}
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-800">{name || t('createSet.previewName')}</p>
              <p className="text-gray-500 text-sm">
                {description || t('createSet.previewDescription')}
              </p>
            </div>
            <button
              type="button"
              onClick={randomizeAppearance}
              className="p-2 rounded-lg hover:bg-white text-gray-400 hover:text-purple-600 transition-colors"
              title={t('createSet.randomize')}
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('createSet.name')}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
              placeholder={t('createSet.namePlaceholder')}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('createSet.description')}
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all resize-none"
              placeholder={t('createSet.descriptionPlaceholder')}
              rows={2}
            />
          </div>

          {folders.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('createSet.folder')}</label>
              <select
                value={folderId}
                onChange={(e) => setFolderId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
              >
                <option value="">{t('createSet.noFolder')}</option>
                {folders.map((folder) => (
                  <option key={folder.id} value={folder.id}>
                    {folder.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('createSet.color')}</label>
            <div className="flex flex-wrap gap-2">
              {SET_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-lg transition-all ${
                    color === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('createSet.icon')}</label>
            <div className="flex flex-wrap gap-2">
              {SET_ICONS.map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIcon(i)}
                  className={`w-10 h-10 rounded-lg text-xl flex items-center justify-center transition-all ${
                    icon === i ? 'bg-purple-100 ring-2 ring-purple-500 scale-110' : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">{t('createSet.inputTitle')}</h2>
            <span className="text-sm text-gray-500">
              {t('createSet.parseSummary', {
                valid: parsedVocabulary.items.length,
                invalid: parsedVocabulary.invalidLineCount,
              })}
            </span>
          </div>
          <p className="text-sm text-gray-500">{t('createSet.inputHint')}</p>
          <textarea
            value={rawVocabulary}
            onChange={(e) => setRawVocabulary(e.target.value)}
            rows={10}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all font-mono text-sm"
            placeholder={t('createSet.inputPlaceholder')}
          />
        </div>

        {parsedVocabulary.items.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-800">{t('createSet.previewTitle')}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-gray-200">
                    <th className="py-2 pr-4 text-gray-500">{t('createSet.word')}</th>
                    <th className="py-2 text-gray-500">{t('createSet.meaning')}</th>
                  </tr>
                </thead>
                <tbody>
                  {previewItems.map((item, index) => (
                    <tr key={`${item.english}-${index}`} className="border-b border-gray-100">
                      <td className="py-2 pr-4 text-gray-800">{item.english}</td>
                      <td className="py-2 text-gray-700">{item.vietnamese}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {parsedVocabulary.items.length > previewItems.length && (
              <p className="text-xs text-gray-500">
                {t('createSet.firstRows', { count: previewItems.length })}
              </p>
            )}
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Save className="w-5 h-5" />
              {t('createSet.submit')}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
