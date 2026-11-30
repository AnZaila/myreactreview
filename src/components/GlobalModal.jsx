import styles from "@/assets/styles/GlobalModal.module.css";

const GlobalModal = ({ visible = false,
  closeOnClickModal = false,   // 默认点蒙层关闭
  title = '默认标题', onClose, children }) => {
  if (!visible) return null;
  const handleMaskClick = () => {
    if (!closeOnClickModal) return;
    onClose?.()
  };
  const stop = (e) => e.stopPropagation();

  return (
    <div className={styles.modal} onClick={handleMaskClick}>
      <div className={styles['modal-container']} onClick={stop}>
        <div className={styles['modal-header']}>
          <span>{title}</span>
          <span className={styles['close-btn']} onClick={onClose}>关闭</span>
        </div>
        <div className={styles['modal-content']}>{children}</div>
      </div>
    </div>
  );
};

export default GlobalModal;