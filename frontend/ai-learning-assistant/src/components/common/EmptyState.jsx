import React from "react";
import { FileText, Plus } from "lucide-react";

const EmptyState = ({ onActionClick, title, description, buttonText }) => {
  return (
    <div className="text-center py-20">
      <div className="flex justify-center mb-6">
        <FileText className="w-10 h-10 text-slate-400" />
      </div>

      <h3 className="text-lg font-semibold mb-2">
        {title}
      </h3>

      <p className="text-slate-500 mb-6">
        {description}
      </p>

      {buttonText && (
        <button
          onClick={onActionClick}
          className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700"
        >
          <Plus size={16} />
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;