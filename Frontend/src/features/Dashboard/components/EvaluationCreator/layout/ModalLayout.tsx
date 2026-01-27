import { MODAL_ANIMATION_CLASS } from "../constants";

interface ModalLayoutProps {
  isDark: boolean;
  header: React.ReactNode;
  content: React.ReactNode;
  onBackdropClick: () => void;
}

export const ModalLayout: React.FC<ModalLayoutProps> = ({
  isDark,
  header,
  content,
  onBackdropClick,
}) => {
  return (
    <>
      <div
        className={`fixed inset-0 z-60 backdrop-blur-md ${
          isDark ? "bg-black/70" : "bg-black/40"
        }`}
        onClick={onBackdropClick}
      />

      <div className="fixed inset-0 z-70 flex flex-col items-center justify-center p-4 pointer-events-none">
        <div className="bg-(--card-bg) rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-hidden pointer-events-auto flex flex-col border border-(--border-color)">
          {header}

          <div className="flex-1 overflow-y-auto p-6">{content}</div>
        </div>
      </div>
    </>
  );
};
