const StatusBadge = ({ status }) => {
  const getStatusStyles = () => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'active':
      case 'success':
        return 'bg-accent/10 text-accent border-accent/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]';
      case 'pending':
      case 'processing':
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]';
      case 'failed':
      case 'cancelled':
      case 'danger':
        return 'bg-danger/10 text-danger border-danger/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]';
      default:
        return 'bg-white/5 text-textMuted border-white/10';
    }
  };

  return (
    <span className={`px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase rounded-full border ${getStatusStyles()} backdrop-blur-md`}>
      {status}
    </span>
  );
};

export default StatusBadge;
