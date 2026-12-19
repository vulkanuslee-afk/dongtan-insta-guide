import { useState, useEffect } from 'react';

/**
 * localStorage와 자동 동기화되는 상태 훅
 * 브라우저를 닫았다 다시 열어도 체크리스트, 컨셉 선택, 글자 크기 설정이 유지됩니다.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // 시크릿 모드나 용량 제한 환경에서는 무시
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
