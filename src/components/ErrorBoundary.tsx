import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react';
import { SITE_STORAGE_KEY } from '../hooks/useSiteStore';
import { removeLocalStorage } from '../utils/safeHelpers';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message ?? 'Unexpected application error',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('RIHAL ErrorBoundary caught:', error, errorInfo);
  }

  private handleReload = (): void => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  private handleResetData = (): void => {
    removeLocalStorage(SITE_STORAGE_KEY);
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8F7F4] text-[#1C252E] flex items-center justify-center p-6"
      >
        <div className="max-w-lg w-full bg-white border border-[#E5E1D8] rounded-sm p-8 text-center space-y-5 shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#B38A4C]/15 flex items-center justify-center text-[#946F38]">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-[#0B1B2B]">
              حدث خطأ غير متوقع — نعتذر عن ذلك
            </h1>
            <p className="text-sm text-[#5A6570] leading-relaxed">
              Something went wrong while displaying the page. You can reload safely or restore the
              default site data.
            </p>
          </div>
          {this.state.errorMessage && (
            <p
              dir="ltr"
              className="text-xs font-mono text-[#8C2D19] bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm px-3 py-2 break-words"
            >
              {this.state.errorMessage}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 bg-[#0B1B2B] hover:bg-[#132A40] text-white text-sm font-semibold rounded-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>إعادة تحميل الصفحة</span>
            </button>
            <button
              type="button"
              onClick={this.handleResetData}
              className="px-5 py-2.5 bg-white border border-[#E5E1D8] hover:border-[#8C2D19] text-[#8C2D19] text-sm font-semibold rounded-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>استعادة البيانات الافتراضية</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
