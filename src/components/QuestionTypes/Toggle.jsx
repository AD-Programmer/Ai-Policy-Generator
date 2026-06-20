export default function Toggle({ label, hint, value, onChange }) {
  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-6">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-700">{label}</p>
          {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={value === true}
          onClick={() => {
            if (value === true) onChange(false);
            else if (value === false) onChange(true);
            else onChange(true);
          }}
          className={`relative inline-flex h-7 w-14 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
            value === true
              ? 'bg-indigo-600'
              : value === false
              ? 'bg-slate-200'
              : 'bg-slate-200'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
              value === true ? 'translate-x-7' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
      {value !== undefined && value !== null && (
        <div className="flex gap-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              value === true
                ? 'bg-indigo-100 text-indigo-800'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {value === true ? 'Yes' : 'No'}
          </span>
        </div>
      )}
    </div>
  );
}
