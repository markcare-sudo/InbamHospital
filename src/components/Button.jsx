const Button = ({ variant = "solid", className = "", children, ...props }) => {
    const base =
        "inline-flex items-center justify-center gap-2 rounded px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 disabled:opacity-50";
    const styles =
        variant === "outline"
            ? "bg-white ring-1 ring-green-300 text-green-700 hover:bg-green-50"
            : variant === "ghost"
                ? "bg-transparent text-green-700 hover:bg-green-50"
                : "bg-green-600 text-white hover:bg-green-700";
    return (
        <button {...props} className={`${base} ${styles} ${className}`}>
            {children}
        </button>
    );
};

export default Button;