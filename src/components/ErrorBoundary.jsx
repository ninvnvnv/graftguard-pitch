import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    // 更新state使下一次渲染能够显示降级后的UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // 你也可以将错误日志上报给服务器
    console.error('应用组件错误:', error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  handleReload = () => {
    window.location.reload();
  };

  handleClearCache = () => {
    // 清除应用缓存（IndexedDB）
    if (window.indexedDB) {
      const databases = ['GraftGuardDB'];
      databases.forEach(dbName => {
        try {
          const request = indexedDB.deleteDatabase(dbName);
          request.onsuccess = () => {
            console.log(`数据库 ${dbName} 删除成功`);
          };
          request.onerror = (event) => {
            console.error(`删除数据库 ${dbName} 失败:`, event.target.error);
          };
        } catch (error) {
          console.error(`删除数据库 ${dbName} 出错:`, error);
        }
      });
    }

    // 清除localStorage和sessionStorage中的相关数据
    const prefix = 'graftguard_';
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith(prefix)) {
        localStorage.removeItem(key);
      }
    });

    Object.keys(sessionStorage).forEach(key => {
      if (key.startsWith(prefix)) {
        sessionStorage.removeItem(key);
      }
    });

    // 重新加载页面
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  render() {
    if (this.state.hasError) {
      // 错误UI显示
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="text-center">
              <div className="mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-600 mb-4">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-800 mb-2">
                  数据读取出现问题
                </h2>
              </div>

              <div className="text-left mb-6">
                <p className="text-sm text-gray-600 mb-3">
                  应用在读取数据时遇到了问题，这可能是临时性的数据同步问题。
                </p>
                <p className="text-sm text-gray-600">
                  请尝试刷新页面重试。如问题持续，可删除应用缓存后重新打开。
                </p>
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-xs text-blue-700">
                    注意：删除缓存将清除所有本地记录数据。请确保您已备份重要数据。
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={this.handleReload}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  刷新页面重试
                </button>

                <button
                  onClick={this.handleClearCache}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 border border-gray-300"
                >
                  删除缓存并重新打开
                </button>
              </div>

              {/* 开发模式下显示错误详情 */}
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mt-6 text-left">
                  <summary className="text-sm font-medium text-gray-700 cursor-pointer mb-2">
                    错误详情（仅开发模式显示）
                  </summary>
                  <div className="bg-gray-100 rounded-lg p-3 overflow-auto max-h-40">
                    <p className="text-xs font-mono text-red-600 mb-2">
                      {this.state.error.toString()}
                    </p>
                    <pre className="text-xs font-mono text-gray-700 whitespace-pre-wrap">
                      {this.state.errorInfo?.componentStack}
                    </pre>
                  </div>
                </details>
              )}
            </div>
          </div>
        </div>
      );
    }

    // 正常渲染子组件
    return this.props.children;
  }
}

export default ErrorBoundary;