import { useState, useEffect } from 'react';
import db from '../db/db.js';
import { FK506_RANGE } from '../constants/thresholds.js';

// 默认设置值
const DEFAULT_SETTINGS = {
  fk506_min: FK506_RANGE.MIN,      // 5.0
  fk506_max: FK506_RANGE.MAX,      // 15.0
  reminder_morning: '08:00',        // 早晨提醒时间
  reminder_evening: '20:00',        // 傍晚提醒时间
};


/**
 * 设置管理 Hook
 * @returns {{
 *   settings: Object,
 *   updateSetting: (key: string, value: any) => Promise<void>,
 *   isLoading: boolean
 * }}
 */
export function useSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  // 从数据库加载设置
  useEffect(() => {
    async function loadSettings() {
      try {
        // 从数据库读取所有设置
        const allSettings = await db.settings.toArray();

        // 转换为对象格式
        const settingsObj = { ...DEFAULT_SETTINGS };

        allSettings.forEach(setting => {
          if (setting.key in DEFAULT_SETTINGS) {
            // 根据值的类型进行转换
            let value = setting.value;

            // 如果是数值字符串，转换为数字
            if (setting.key === 'fk506_min' || setting.key === 'fk506_max') {
              const numValue = parseFloat(value);
              if (!isNaN(numValue)) {
                value = numValue;
              }
            }

            settingsObj[setting.key] = value;
          }
        });

        setSettings(settingsObj);
      } catch (error) {
        console.error('加载设置失败:', error);
        // 出错时使用默认设置
        setSettings(DEFAULT_SETTINGS);
      } finally {
        setIsLoading(false);
      }
    }

    loadSettings();
  }, []);

  /**
   * 更新单个设置
   * @param {string} key - 设置键名
   * @param {any} value - 设置值
   */
  const updateSetting = async (key, value) => {
    if (!(key in DEFAULT_SETTINGS)) {
      console.error('无效的设置键名:', key);
      return;
    }

    try {
      // 保存到数据库
      await db.settings.put({
        key,
        value,
        updated_at: new Date().toISOString(),
      });

      // 更新本地状态
      setSettings(prev => ({
        ...prev,
        [key]: value,
      }));
    } catch (error) {
      console.error('保存设置失败:', error);
      throw error;
    }
  };


  return {
    settings,
    updateSetting,
    isLoading,
  };
}