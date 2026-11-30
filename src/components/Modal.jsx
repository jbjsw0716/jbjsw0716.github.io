import { useId, useLayoutEffect, useRef } from 'react'
import { Icon } from './Icon'

export function Modal({ title, label, children, onClose, compact = false }) {
  const dialog = useRef(null)
  const titleId = useId()

  useLayoutEffect(() => {
    const previous = document.activeElement
    const node = dialog.current
    node.showModal()
    return () => {
      node.close()
      if (previous?.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog ref={dialog} className={`site-modal${compact ? ' site-modal-compact' : ''}`} aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}>
      <div className="modal-frame">
        <header className="modal-header">
          <div>
            {label && <p className="modal-label">{label}</p>}
            <h2 id={titleId}>{title}</h2>
          </div>
          <button className="modal-close" type="button" aria-label="닫기" onClick={onClose}>
            <Icon name="close" size={22} />
          </button>
        </header>
        <div className="modal-body" tabIndex={compact ? undefined : 0}>{children}</div>
      </div>
    </dialog>
  )
}
