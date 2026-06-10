import { createPortal } from "react-dom";

export function ModalButton({
  btnModalId,
  btnName,
}: {
  btnModalId: string;
  btnName: string | React.JSX.Element;
}) {
  const handleOpen = () => {
    const modalSelect = document.getElementById(btnModalId) as HTMLDialogElement | null;

    if (modalSelect) {
      modalSelect.showModal();
    }
  };

  return (
    <>
      <button type="button" className="btn btn-primary" onClick={() => handleOpen()}>
        {btnName || "Open modal"}
      </button>
    </>
  );
}

export function ModalBody({
  modalId,
  title,
  ModalContent,
  actionName,
  action,
}: {
  modalId: string;
  title: string;
  ModalContent: React.JSX.Element;
  actionName: string;
  action: {
    danger: boolean;
    method: () => void;
  };
}) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <dialog id={modalId} className="modal">
      <div className="modal-box">
        <header className="">
          <h3 className="text-xl font-bold">{title || "Modal Title"}</h3>
        </header>

        <div className="my-12">{ModalContent}</div>

        <div className="modal-action">
          {action && action.method ? (
            <button
              type="button"
              className={`btn ${action.danger ? "btn-error" : "btn-primary"}`}
              onClick={() => {
                action.method();

                const modal = document.getElementById(modalId) as HTMLDialogElement;
                if (modal) {
                  modal.close();
                }
              }}
            >
              {actionName || "Action"}
            </button>
          ) : null}

          <form method="dialog">
            <button className="btn btn-ghost">Close</button>
          </form>
        </div>
      </div>

      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>,
    document.body,
  );
}
