import { useState, useEffect } from 'react';
import db from '../db/db.js';

const SETTING_KEY = 'onboarding_completed';

/**
 * 首次启动引导状态管理 Hook
 * @returns {{
 *   isCompleted: boolean | null,
 *   markCompleted: () => Promise<void>
 * }}
 */
export function useOnboarding() {
  // null 表示正在加载中，避免页面闪烁
  const [isCompleted, setIsCompleted] = useState(null);

  // 从数据库读取引导完成状态
  useEffect(() => {
    async function loadOnboardingStatus() {
      try {
        const setting = await db.settings.get(SETTING_KEY);
        // 如果没有记录，默认为 false（未完成）
        setIsCompleted(!!setting?.value);
      } catch (error) {
        console.error('读取引导状态失败:', error);
        // 出错时默认为 false
        setIsCompleted(false);
      }
    }

    loadOnboardingStatus();
  }, []);

  /**
   * 标记引导已完成
   */
  const markCompleted = async () => {
    try {
      // 保存到数据库
      await db.settings.put({
        key: SETTING_KEY,
        value: true,
        updated_at: new Date().toISOString(),
      });
      setIsCompleted(true);
    } catch (error) {
      console.error('保存引导状态失败:', error);
      // 即使保存失败，也更新本地状态
      setIsCompleted(true);
    }
  };

  return {
    isCompleted, // null: 加载中, false: 未完成, true: 已完成
    markCompleted,
  };
}