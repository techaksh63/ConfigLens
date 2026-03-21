export default function DemoBanner({ onClose }: { onClose: () => void }) {
  return (
    <div style={{
      backgroundColor: 'var(--surface-2)',
      padding: '8px 16px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '16px',
      border: '1px solid var(--border)'
    }}>
      <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
        Demo mode — using sample Article content type config
      </div>
      <button onClick={onClose} style={{
        background: 'none',
        border: 'none',
        color: 'var(--text-hint)',
        cursor: 'pointer',
        display: 'flex',
        padding: '4px',
      }}>
        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>close</span>
      </button>
    </div>
  );
}
