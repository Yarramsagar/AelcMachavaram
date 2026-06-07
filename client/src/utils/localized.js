export function localized(item, enKey, teKey, language, fallback = '') {
  if (!item) {
    return fallback;
  }
  return language === 'te' ? item[teKey] || item[enKey] || fallback : item[enKey] || fallback;
}

export function localizedBlock(block, language, fallback = '') {
  if (!block) {
    return fallback;
  }
  return language === 'te' ? block.te || block.en || fallback : block.en || fallback;
}
