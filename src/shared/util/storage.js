export const loadData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

/** id-р шинэчлэх (partial update) */
export const updateById = (key, id, patch) => {
  const list = loadData(key).map(item => item.id === id ? { ...item, ...patch } : item);
  saveData(key, list);
  return list;
};

/** id-р устгах */
export const removeById = (key, id) => {
  const list = loadData(key).filter(item => item.id !== id);
  saveData(key, list);
  return list;
};
