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
      {/* Backdrop com desfoque */}
      <div
        className="fixed inset-0 z-40 backdrop-blur-md bg-black/50 transition-all"
        onClick={onBackdropClick}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 pointer-events-none">
        <div
          className="rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-hidden pointer-events-auto animate-in fade-in zoom-in duration-200 flex flex-col"
          style={{ backgroundColor: "var(--modal-bg)" }}
        >
          {header}

          <div
            className="flex-1 overflow-y-auto p-6"
            style={{ backgroundColor: "var(--bg-primary)" }}
          >
            {content}
          </div>
        </div>
      </div>
    </>
  );
};
